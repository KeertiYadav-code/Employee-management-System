
import { useState } from "react";
import {
  Download,
  FileSpreadsheet,
  Users,
  CalendarCheck,
  ClipboardList,
  CalendarDays,
  Search,
  FileText,
} from "lucide-react";

const reportData = [
  {
    id: 1,
    title: "Employee Report",
    category: "Employees",
    description: "Employee details, departments and employment status.",
    date: "2026-11-18",
    records: 120,
    icon: Users,
  },
  {
    id: 2,
    title: "Attendance Report",
    category: "Attendance",
    description: "Employee attendance and daily check-in records.",
    date: "2026-11-18",
    records: 105,
    icon: CalendarCheck,
  },
  {
    id: 3,
    title: "Task Report",
    category: "Tasks",
    description: "Assigned tasks, priorities and completion status.",
    date: "2026-11-18",
    records: 50,
    icon: ClipboardList,
  },
  {
    id: 4,
    title: "Leave Report",
    category: "Leaves",
    description: "Leave applications and approval information.",
    date: "2026-11-18",
    records: 4,
    icon: CalendarDays,
  },
];

const sampleRows = {
  Employees: [
    ["Rahul Sharma", "IT", "Developer", "Active"],
    ["Priya Singh", "HR", "HR Executive", "Active"],
    ["Aman Verma", "Finance", "Accountant", "On Leave"],
    ["Sneha Gupta", "Marketing", "Marketing Executive", "Active"],
  ],
  Attendance: [
    ["Rahul Sharma", "IT", "2026-11-18", "Present"],
    ["Priya Singh", "HR", "2026-11-18", "Present"],
    ["Aman Verma", "Finance", "2026-11-18", "Absent"],
    ["Sneha Gupta", "Marketing", "2026-11-18", "Present"],
  ],
  Tasks: [
    ["Employee Onboarding", "Rahul Sharma", "High", "To Do"],
    ["Monthly Report", "Priya Singh", "Medium", "In Progress"],
    ["Update Records", "Aman Verma", "Low", "Completed"],
    ["Review Leave Requests", "Sneha Gupta", "High", "In Progress"],
  ],
  Leaves: [
    ["Rahul Sharma", "Sick Leave", "2026-11-19", "Pending"],
    ["Priya Singh", "Casual Leave", "2026-11-20", "Approved"],
    ["Aman Verma", "Paid Leave", "2026-11-15", "Rejected"],
    ["Sneha Gupta", "Sick Leave", "2026-11-21", "Pending"],
  ],
};

const reportHeaders = {
  Employees: ["Employee", "Department", "Designation", "Status"],
  Attendance: ["Employee", "Department", "Date", "Status"],
  Tasks: ["Task", "Assigned To", "Priority", "Status"],
  Leaves: ["Employee", "Leave Type", "Start Date", "Status"],
};

function Reports() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredReports = reportData.filter((report) => {
    const categoryMatch =
      selectedCategory === "All" ||
      report.category === selectedCategory;

    const searchMatch = report.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  const downloadCSV = (report) => {
    const headers = reportHeaders[report.category];
    const rows = sampleRows[report.category];

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${report.category.toLowerCase()}-report.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const handlePreview = (report) => {
    setSelectedReport(report);
    setStartDate("");
    setEndDate("");
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Reports Management
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Generate, preview and download workforce reports.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {reportData.map((report) => {
          const Icon = report.icon;

          return (
            <div
              key={report.id}
              className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  {report.category}
                </p>
                <Icon size={21} className="text-green-700" />
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mt-3">
                {report.records}
              </h2>

              <p className="text-xs text-gray-400 mt-1">
                Demo records
              </p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reports..."
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-green-700"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Employees">Employees</option>
            <option value="Attendance">Attendance</option>
            <option value="Tasks">Tasks</option>
            <option value="Leaves">Leaves</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
            className="text-sm text-green-800 hover:underline px-2"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Reports List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredReports.map((report) => {
          const Icon = report.icon;

          return (
            <div
              key={report.id}
              className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="bg-green-50 p-3 rounded-xl">
                  <Icon size={24} className="text-green-800" />
                </div>

                <div className="flex-1">
                  <h2 className="font-semibold text-gray-800">
                    {report.title}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {report.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-400">
                    <span>{report.records} demo records</span>
                    <span>Generated: {report.date}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-gray-100">
                <button
                  onClick={() => handlePreview(report)}
                  className="flex-1 min-w-28 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex justify-center items-center gap-2"
                >
                  <FileText size={16} />
                  Preview
                </button>

                <button
                  onClick={() => downloadCSV(report)}
                  className="flex-1 min-w-28 bg-green-800 hover:bg-green-900 text-white rounded-lg px-3 py-2 text-sm flex justify-center items-center gap-2"
                >
                  <Download size={16} />
                  Download CSV
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredReports.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-100 p-10 text-center text-gray-500">
          No reports found.
        </div>
      )}

      {/* Report Preview Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex justify-between items-center p-5 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {selectedReport.title}
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Preview of sample report data
                </p>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                className="text-gray-400 hover:text-gray-700 text-xl"
              >
                ×
              </button>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Start Date (Preview filter)
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    End Date (Preview filter)
                  </label>
                  <input
                    type="date"
                    min={startDate || undefined}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                  />
                </div>
              </div>

              <p className="text-xs text-gray-400 mb-3">
                Date fields are for the future database-backed report filter.
                The sample rows below are not filtered by these dates.
              </p>

              <div className="overflow-x-auto border border-gray-100 rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500">
                    <tr>
                      {reportHeaders[selectedReport.category].map(
                        (header) => (
                          <th key={header} className="p-3 whitespace-nowrap">
                            {header}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>

                  <tbody>
                    {sampleRows[selectedReport.category].map(
                      (row, index) => (
                        <tr
                          key={index}
                          className="border-t border-gray-100"
                        >
                          {row.map((value, cellIndex) => (
                            <td
                              key={cellIndex}
                              className="p-3 text-gray-600 whitespace-nowrap"
                            >
                              {value}
                            </td>
                          ))}
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end mt-5">
                <button
                  onClick={() => downloadCSV(selectedReport)}
                  className="bg-green-800 hover:bg-green-900 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm"
                >
                  <Download size={16} />
                  Download Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400 text-center">
        Reports currently use sample data. Live database reports will be
        implemented during backend integration.
      </p>
    </div>
  );
}

export default Reports;
