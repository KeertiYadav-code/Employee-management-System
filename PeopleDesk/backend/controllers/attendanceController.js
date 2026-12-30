
const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");

// Get IST calendar day's UTC boundaries
const getISTDayRange = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const dateParts = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  const year = Number(dateParts.year);
  const month = Number(dateParts.month);
  const day = Number(dateParts.day);

  const start = new Date(
    Date.UTC(year, month - 1, day) - 330 * 60 * 1000
  );

  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);

  return { start, end };
};

// Find the logged-in employee's linked profile
const getLoggedInEmployee = async (userId) => {
  return Employee.findOne({
    user: userId,
    status: "Active",
  });
};

// Validate YYYY-MM-DD calendar dates
const isValidDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsed = new Date(`${date}T00:00:00Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
};

// 1. EMPLOYEE CHECK-IN
const checkIn = async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({
        success: false,
        message: "Only employees can check in",
      });
    }

    const employee = await getLoggedInEmployee(req.user._id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Active employee profile not found",
      });
    }

    const now = new Date();
    const { start, end } = getISTDayRange(now);

    const attendance = await Attendance.create({
      employee: employee._id,
      date: start,
      checkIn: now,
      status: "Present",
    });

    return res.status(201).json({
      success: true,
      message: "Check-in successful",
      attendance,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already checked in today",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to process check-in",
    });
  }
};

// 2. EMPLOYEE CHECK-OUT
const checkOut = async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({
        success: false,
        message: "Only employees can check out",
      });
    }

    const employee = await getLoggedInEmployee(req.user._id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Active employee profile not found",
      });
    }

    const now = new Date();
    const { start, end } = getISTDayRange(now);

    const attendance = await Attendance.findOneAndUpdate(
      {
        employee: employee._id,
        date: { $gte: start, $lt: end },
        checkOut: null,
      },
      {
        $set: { checkOut: now },
      },
      { new: true }
    );

    if (!attendance) {
      const existing = await Attendance.findOne({
        employee: employee._id,
        date: { $gte: start, $lt: end },
      });

      if (!existing) {
        return res.status(404).json({
          success: false,
          message: "Please check in first",
        });
      }

      return res.status(409).json({
        success: false,
        message: "You have already checked out",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Check-out successful",
      attendance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to process check-out",
    });
  }
};

// 3. GET ATTENDANCE RECORDS
const getAttendance = async (req, res) => {
  try {
    const { employeeId, status, date } = req.query;

    const filter = {};

    if (req.user.role === "employee") {
      const employee = await getLoggedInEmployee(req.user._id);

      if (!employee) {
        return res.status(404).json({
          success: false,
          message: "Active employee profile not found",
        });
      }

      // Employees can only access their own records
      filter.employee = employee._id;
    } else if (req.user.role === "admin") {
      if (employeeId) {
        if (!/^[0-9a-fA-F]{24}$/.test(employeeId)) {
          return res.status(400).json({
            success: false,
            message: "Invalid employee ID",
          });
        }

        filter.employee = employeeId;
      }
    } else {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to view attendance",
      });
    }

    if (status) {
      if (!["Present", "Absent", "Half Day"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid attendance status",
        });
      }

      filter.status = status;
    }

    if (date) {
      if (!isValidDate(date)) {
        return res.status(400).json({
          success: false,
          message: "Invalid date. Use YYYY-MM-DD format",
        });
      }

      // Parse requested calendar date as IST midnight
      const selectedDate = new Date(`${date}T00:00:00+05:30`);
      const { start, end } = getISTDayRange(selectedDate);

      filter.date = { $gte: start, $lt: end };
    }

    const records = await Attendance.find(filter)
      .populate("employee", "name email department designation")
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      totalRecords: records.length,
      records,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch attendance records",
    });
  }
};

module.exports = {
  checkIn,
  checkOut,
  getAttendance,
};
