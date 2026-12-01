
import { useState } from "react";
import {
  CalendarCheck,
  Clock,
  Users,
  UserCheck,
  Search,
  Download,
  LogIn,
  LogOut,
} from "lucide-react";

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getCurrentTime = () =>
  new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

function Attendance() {
  const today = getToday();

  const [records, setRecords] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      department: "Engineering",
      date: today,
      checkIn: "",
      checkOut: "",
      status: "Absent",
    },
    {
      id: 2,
      name: "Priya Singh",
      department: "HR",
      date: today,
      checkIn: "09:05 AM",
      checkOut: "",
      status: "Present",
    },
    {
      id: 3,
      name: "Aman Verma",
      department: "Marketing",
      date: today,
      checkIn: "09:45 AM",
      checkOut: "",
      status: "Late",
    },
    {
      id: 4,
      name: "Sneha Gupta",
      department: "Engineering",
      date: today,
      checkIn: "09:15 AM",
      checkOut: "",
      status: "Present",
    },
  ]);

  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState(today);
  const [statusFilter, setStatusFilter] = useState("All");

  // Demo logged-in employee
  const currentEmployee = "Rahul Sharma";

  const myRecord = records.find(
    (record) =>
      record.name === currentEmployee &&
      record.date === today
  );

  // Check-in
  const handleCheckIn = () => {
    const now = new Date();
    const time = getCurrentTime();

    const minutes = now.getHours() * 60 + now.getMinutes();
    const lateLimit = 9 * 60 + 30;

    const status = minutes > lateLimit ? "Late" : "Present";

    setRecords((prev) => {
      const existing = prev.find(
        (record) =>
          record.name === currentEmployee &&
          record.date === today
      );

      if (existing) {
        return prev.map((record) =>
          record.id === existing.id
            ? { ...record, checkIn: time, status }
            : record
        );
      }

      return [
        ...prev,
        {
          id: Date.now(),
          name: currentEmployee,
          department: "Engineering",
          date: today,
          checkIn: time,
          checkOut: "",
          status,
        },
      ];
    });
  };

  // Check-out
  const handleCheckOut = () => {
    const time = getCurrentTime();

    setRecords((prev) =>
      prev.map((record) =>
        record.name === currentEmployee &&
        record.date === today
          ? { ...record, checkOut: time }
          : record
      )
    );
  };

  // Filter records
  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.name.toLowerCase().includes(search.toLowerCase()) ||
      record.department.toLowerCase().includes(search.toLowerCase());

    const matchesDate =
      !dateFilter || record.date === dateFilter;

    const matchesStatus =
      statusFilter === "All" ||
      record.status === statusFilter;

    return matchesSearch && matchesDate && matchesStatus;
  });

  // Attendance summary for selected date
  const dailyRecords = records.filter(
    (record) => record.date === (dateFilter || today)
  );

  const presentCount = dailyRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const lateCount = dailyRecords.filter(
    (record) => record.status === "Late"
  ).length;

  const absentCount = dailyRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const totalCount = dailyRecords.length;

  // Export CSV
  const handleExportCSV = () => {
    if (filteredRecords.length === 0) {
      alert("No attendance records to export.");
      return;
    }

    const headers = [
      "Employee",
      "Department",
      "Date",
      "Check In",
      "Check Out",
      "Status",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filteredRecords.map((record) => [
      record.name,
      record.department,
      record.date,
      record.checkIn,
      record.checkOut,
      record.status,
    ]);

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "PeopleDesk_Attendance.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Attendance
        </h1>
        <p className="text-gray-500 mt-2">
          Track employee attendance and working hours
        </p>
      </div>

      {/* Check In / Check Out */}
      <div className="bg-white border border-gray-100 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div>
            <p className="text-sm text-gray-500">
              My Attendance
            </p>
            <h2 className="text-xl font-bold text-gray-800 mt-1">
              {currentEmployee}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>

            {myRecord?.checkIn && (
              <p className="text-sm text-green-700 mt-2">
                Checked in at {myRecord.checkIn}
              </p>
            )}

            {myRecord?.checkOut && (
              <p className="text-sm text-gray-500 mt-1">
                Checked out at {myRecord.checkOut}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={handleCheckIn}
              disabled={Boolean(myRecord?.checkIn)}
              className="flex items-center gap-2 bg-green-800 text-white px-5 py-3 rounded-lg hover:bg-green-900 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <LogIn size={18} />
              Check In
            </button>

            <button
              onClick={handleCheckOut}
              disabled={!myRecord?.checkIn || Boolean(myRecord?.checkOut)}
              className="flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <LogOut size={18} />
              Check Out
            </button>

          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="bg-white p-5 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Records</p>
            <Users size={21} className="text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-3">
            {totalCount}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Present</p>
            <UserCheck size={21} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-green-700 mt-3">
            {presentCount}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Late</p>
            <Clock size={21} className="text-yellow-600" />
          </div>
          <h2 className="text-2xl font-bold text-yellow-600 mt-3">
            {lateCount}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Absent</p>
            <CalendarCheck size={21} className="text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-red-600 mt-3">
            {absentCount}
          </h2>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="bg-white p-5 rounded-xl border border-gray-100 space-y-4">

        <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4">
          <Search size={19} className="text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employee or department..."
            className="w-full py-3 outline-none text-sm"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">

          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Present">Present</option>
            <option value="Late">Late</option>
            <option value="Absent">Absent</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setDateFilter(today);
              setStatusFilter("All");
            }}
            className="text-sm text-red-600 px-3 py-2"
          >
            Clear Filters
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center justify-center gap-2 bg-green-800 text-white px-4 py-3 rounded-lg hover:bg-green-900 text-sm"
          >
            <Download size={17} />
            Export CSV
          </button>

        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">

        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            Attendance Records ({filteredRecords.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4">Employee</th>
                <th className="p-4">Department</th>
                <th className="p-4">Date</th>
                <th className="p-4">Check In</th>
                <th className="p-4">Check Out</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="p-4 font-medium text-gray-800">
                    {record.name}
                  </td>

                  <td className="p-4 text-gray-600">
                    {record.department}
                  </td>

                  <td className="p-4 text-gray-600">
                    {record.date}
                  </td>

                  <td className="p-4 text-gray-600">
                    {record.checkIn || "—"}
                  </td>

                  <td className="p-4 text-gray-600">
                    {record.checkOut || "—"}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        record.status === "Present"
                          ? "bg-green-100 text-green-700"
                          : record.status === "Late"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="p-10 text-center text-gray-500"
                  >
                    No attendance records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}

export default Attendance;
