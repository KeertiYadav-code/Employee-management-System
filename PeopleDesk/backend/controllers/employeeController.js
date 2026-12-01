
const Employee = require("../models/Employee");

// 1. ADD EMPLOYEE
const addEmployee = async (req, res) => {
  try {
    const {
      name,
      email,
      department,
      designation,
      phone,
      joiningDate,
      status,
    } = req.body;

    if (!name || !email || !department || !designation) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const existingEmployee = await Employee.findOne({
      email: email.toLowerCase(),
    });

    if (existingEmployee) {
      return res.status(409).json({
        success: false,
        message: "Employee already exists with this email",
      });
    }

    const employee = await Employee.create({
      name,
      email,
      department,
      designation,
      phone,
      joiningDate,
      status,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Employee added successfully",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 2. GET ALL EMPLOYEES WITH SEARCH, FILTER AND PAGINATION
const getEmployees = async (req, res) => {
  try {
    const {
      search = "",
      department,
      status,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { designation: { $regex: search, $options: "i" } },
      ];
    }

    if (department) {
      filter.department = department;
    }

    if (status) {
      filter.status = status;
    }

    const pageNumber = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 10));

    const totalEmployees = await Employee.countDocuments(filter);

    const employees = await Employee.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageLimit)
      .limit(pageLimit);

    res.status(200).json({
      success: true,
      totalEmployees,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalEmployees / pageLimit),
      employees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 3. GET SINGLE EMPLOYEE
const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      employee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 4. UPDATE EMPLOYEE
const updateEmployee = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "email",
      "department",
      "designation",
      "phone",
      "joiningDate",
      "status",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (updates.email) {
      updates.email = updates.email.toLowerCase();

      const existingEmployee = await Employee.findOne({
        email: updates.email,
        _id: { $ne: req.params.id },
      });

      if (existingEmployee) {
        return res.status(409).json({
          success: false,
          message: "Another employee already uses this email",
        });
      }
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 5. DELETE EMPLOYEE
const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
