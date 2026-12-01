
import { useState } from "react";
import {
  Plus,
  Search,
  X,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Pencil,
  Trash2,
} from "lucide-react";

const initialLeaves = [
  {
    id: 1,
    employee: "Rahul Sharma",
    leaveType: "Sick Leave",
    startDate: "2026-11-19",
    endDate: "2026-11-20",
    reason: "Not feeling well.",
    status: "Pending",
  },
  {
    id: 2,
    employee: "Priya Singh",
    leaveType: "Casual Leave",
    startDate: "2026-11-20",
    endDate: "2026-11-20",
    reason: "Personal work.",
    status: "Approved",
  },
  {
    id: 3,
    employee: "Aman Verma",
    leaveType: "Paid Leave",
    startDate: "2026-11-15",
    endDate: "2026-11-16",
    reason: "Family function.",
    status: "Rejected",
  },
  {
    id: 4,
    employee: "Sneha Gupta",
    leaveType: "Sick Leave",
    startDate: "2026-11-21",
    endDate: "2026-11-22",
    reason: "Medical rest.",
    status: "Pending",
  },
];

const emptyForm = {
  employee: "",
  leaveType: "Casual Leave",
  startDate: "",
  endDate: "",
  reason: "",
};

function Leaves() {
  const [leaves, setLeaves] = useState(initialLeaves);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const pendingCount = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const approvedCount = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const rejectedCount = leaves.filter(
    (leave) => leave.status === "Rejected"
  ).length;

  const filteredLeaves = leaves.filter((leave) => {
    const searchMatch =
      leave.employee.toLowerCase().includes(search.toLowerCase()) ||
      leave.reason.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All" || leave.status === statusFilter;

    const typeMatch =
      typeFilter === "All" || leave.leaveType === typeFilter;

    return searchMatch && statusMatch && typeMatch;
  });

  const openAddForm = () => {
    setEditId(null);
    setFormData(emptyForm);
    setFormError("");
    setShowForm(true);
  };

  const openEditForm = (leave) => {
    if (leave.status !== "Pending") {
      alert("Only pending applications can be edited.");
      return;
    }

    setEditId(leave.id);
    setFormData({
      employee: leave.employee,
      leaveType: leave.leaveType,
      startDate: leave.startDate,
      endDate: leave.endDate,
      reason: leave.reason,
    });
    setFormError("");
    setShowForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.employee ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.reason.trim()
    ) {
      setFormError("Please fill all required fields.");
      return;
    }

    if (formData.endDate < formData.startDate) {
      setFormError("End date cannot be before start date.");
      return;
    }

    if (editId) {
      setLeaves((prev) =>
        prev.map((leave) =>
          leave.id === editId
            ? { ...leave, ...formData }
            : leave
        )
      );
    } else {
      setLeaves((prev) => [
        {
          id: Date.now(),
          ...formData,
          status: "Pending",
        },
        ...prev,
      ]);
    }

    setShowForm(false);
    setEditId(null);
    setFormData(emptyForm);
    setFormError("");
  };

  const updateStatus = (id, status) => {
    setLeaves((prev) =>
      prev.map((leave) =>
        leave.id === id ? { ...leave, status } : leave
      )
    );
  };

  const deleteLeave = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this leave application?"
    );

    if (confirmed) {
      setLeaves((prev) =>
        prev.filter((leave) => leave.id !== id)
      );
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Approved") {
      return "bg-green-50 text-green-700";
    }
    if (status === "Rejected") {
      return "bg-red-50 text-red-600";
    }
    return "bg-yellow-50 text-yellow-700";
  };

  const exportCSV = () => {
    const headers = [
      "Employee",
      "Leave Type",
      "Start Date",
      "End Date",
      "Reason",
      "Status",
    ];

    const rows = filteredLeaves.map((leave) => [
      leave.employee,
      leave.leaveType,
      leave.startDate,
      leave.endDate,
      leave.reason,
      leave.status,
    ]);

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
    link.download = "peopledesk-leave-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Leave Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage employee leave applications and requests.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="bg-green-800 hover:bg-green-900 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium"
        >
          <Plus size={18} />
          Apply for Leave
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Total Applications</p>
            <CalendarDays size={20} className="text-green-700" />
          </div>
          <h2 className="text-2xl font-bold mt-3 text-gray-800">
            {leaves.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Pending</p>
            <Clock size={20} className="text-yellow-600" />
          </div>
          <h2 className="text-2xl font-bold mt-3 text-gray-800">
            {pendingCount}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Approved</p>
            <CheckCircle2 size={20} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mt-3 text-gray-800">
            {approvedCount}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Rejected</p>
            <XCircle size={20} className="text-red-600" />
          </div>
          <h2 className="text-2xl font-bold mt-3 text-gray-800">
            {rejectedCount}
          </h2>
        </div>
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
              placeholder="Search employee or reason..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-green-700"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none"
          >
            <option value="All">All Leave Types</option>
            <option value="Casual Leave">Casual Leave</option>
            <option value="Sick Leave">Sick Leave</option>
            <option value="Paid Leave">Paid Leave</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setStatusFilter("All");
              setTypeFilter("All");
            }}
            className="text-sm text-green-800 hover:underline px-2"
          >
            Clear
          </button>

          <button
            onClick={exportCSV}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm flex items-center justify-center gap-2 hover:bg-gray-50"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Leave Applications Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="p-4">Employee</th>
              <th className="p-4">Leave Type</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Reason</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeaves.map((leave) => (
              <tr key={leave.id} className="border-t border-gray-100">
                <td className="p-4 font-medium text-gray-800">
                  {leave.employee}
                </td>

                <td className="p-4 text-gray-600">
                  {leave.leaveType}
                </td>

                <td className="p-4 text-gray-600 whitespace-nowrap">
                  {leave.startDate}
                  <span className="mx-1">to</span>
                  {leave.endDate}
                </td>

                <td className="p-4 text-gray-600 max-w-48">
                  {leave.reason}
                </td>

                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-medium ${getStatusStyle(
                      leave.status
                    )}`}
                  >
                    {leave.status}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex items-center gap-2">
                    {leave.status === "Pending" ? (
                      <>
                        <button
                          onClick={() =>
                            updateStatus(leave.id, "Approved")
                          }
                          title="Approve"
                          className="text-green-700 hover:bg-green-50 p-1.5 rounded"
                        >
                          <CheckCircle2 size={18} />
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(leave.id, "Rejected")
                          }
                          title="Reject"
                          className="text-red-600 hover:bg-red-50 p-1.5 rounded"
                        >
                          <XCircle size={18} />
                        </button>

                        <button
                          onClick={() => openEditForm(leave)}
                          title="Edit"
                          className="text-gray-500 hover:text-green-700 p-1.5"
                        >
                          <Pencil size={16} />
                        </button>
                      </>
                    ) : (
                      <span className="text-xs text-gray-400">
                        Reviewed
                      </span>
                    )}

                    <button
                      onClick={() => deleteLeave(leave.id)}
                      title="Delete"
                      className="text-gray-400 hover:text-red-600 p-1.5"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredLeaves.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No leave applications found.
          </p>
        )}
      </div>

      {/* Add / Edit Leave Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex justify-between items-center p-5 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {editId ? "Edit Leave Application" : "New Leave Application"}
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Enter the employee leave details.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Employee *
                </label>
                <select
                  name="employee"
                  value={formData.employee}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-green-700"
                >
                  <option value="">Select employee</option>
                  <option value="Rahul Sharma">Rahul Sharma</option>
                  <option value="Priya Singh">Priya Singh</option>
                  <option value="Aman Verma">Aman Verma</option>
                  <option value="Sneha Gupta">Sneha Gupta</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Leave Type *
                </label>
                <select
                  name="leaveType"
                  value={formData.leaveType}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-green-700"
                >
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Paid Leave">Paid Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-green-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date *
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    min={formData.startDate || undefined}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-green-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reason *
                </label>
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Enter reason for leave..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-green-700 resize-none"
                />
              </div>

              {formError && (
                <p className="text-sm text-red-600">{formError}</p>
              )}

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-green-800 hover:bg-green-900 text-white text-sm font-medium"
                >
                  {editId ? "Save Changes" : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Leaves;
