
import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Users,
} from "lucide-react";

import API from "../../services/api";

function Employees() {
  // Employee data from MongoDB
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // UI states
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const initialFormData = {
    name: "",
    email: "",
    department: "",
    designation: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(initialFormData);

  // Fetch employees from backend
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setApiError("");

      const response = await API.get("/employees");

      setEmployees(
        response.data.employees || response.data.data || []
      );
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        "Unable to fetch employees. Please login again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load employees when page opens
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Search, filter and sort
  const filteredEmployees = employees
    .filter((employee) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        employee.name?.toLowerCase().includes(searchText) ||
        employee.email?.toLowerCase().includes(searchText) ||
        employee.department?.toLowerCase().includes(searchText) ||
        employee.designation?.toLowerCase().includes(searchText);

      const matchesDepartment =
        departmentFilter === "All" ||
        employee.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All" ||
        employee.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    })
    .sort((a, b) => {
      return sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    });

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredEmployees.length / itemsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;

  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Employee statistics
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  // Open add form
  const handleAddClick = () => {
    setEditId(null);
    setFormData(initialFormData);
    setFormError("");
    setShowForm(true);
  };

  // Open edit form
  const handleEditEmployee = (employee) => {
    setEditId(employee._id);

    setFormData({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
      status: employee.status,
    });

    setFormError("");
    setShowForm(true);
  };

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFormError("");
  };

  // Add or update employee through API
  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanData = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      department: formData.department.trim(),
      designation: formData.designation.trim(),
    };

    if (
      !cleanData.name ||
      !cleanData.email ||
      !cleanData.department ||
      !cleanData.designation
    ) {
      setFormError("Please fill in all fields.");
      return;
    }

    try {
      setSaving(true);
      setFormError("");

      if (editId) {
        await API.put(`/employees/${editId}`, cleanData);
      } else {
        await API.post("/employees", cleanData);
      }

      await fetchEmployees();

      setShowForm(false);
      setEditId(null);
      setFormData(initialFormData);
      setCurrentPage(1);
    } catch (error) {
      setFormError(
        error.response?.data?.message ||
        "Unable to save employee. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete employee through API
  const handleDeleteEmployee = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/employees/${id}`);
      await fetchEmployees();
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete employee."
      );
    }
  };

  // Close form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditId(null);
    setFormData(initialFormData);
    setFormError("");
  };

  // Clear filters
  const handleClearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setStatusFilter("All");
    setSortOrder("asc");
    setCurrentPage(1);
  };

  // Export CSV
  const handleExportCSV = () => {
    if (filteredEmployees.length === 0) {
      alert("No employees available to export.");
      return;
    }

    const headers = [
      "Employee ID",
      "Name",
      "Email",
      "Department",
      "Designation",
      "Status",
    ];

    const escapeCSV = (value) => {
      let text = String(value ?? "");

      if (/^[=+\-@]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = filteredEmployees.map((employee) => [
      employee._id,
      employee.name,
      employee.email,
      employee.department,
      employee.designation,
      employee.status,
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "PeopleDesk_Employees.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Employees
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your organization's employees
          </p>
        </div>

        <button
          onClick={handleAddClick}
          className="flex items-center justify-center gap-2 bg-green-800 text-white px-4 py-3 rounded-lg hover:bg-green-900"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* Employee Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="bg-white p-5 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-gray-500 text-sm">Total Employees</p>
            <Users className="text-green-700" size={21} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-3">
            {totalEmployees}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100">
          <p className="text-gray-500 text-sm">Active Employees</p>
          <h2 className="text-2xl font-bold text-green-700 mt-3">
            {activeEmployees}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100">
          <p className="text-gray-500 text-sm">On Leave</p>
          <h2 className="text-2xl font-bold text-yellow-600 mt-3">
            0
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100">
          <p className="text-gray-500 text-sm">Inactive Employees</p>
          <h2 className="text-2xl font-bold text-red-600 mt-3">
            {inactiveEmployees}
          </h2>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="bg-white p-5 rounded-xl border border-gray-100 space-y-4">

        <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4">
          <Search size={20} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search by name, email, department or designation..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full py-3 outline-none text-sm"
          />
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3">

          <select
            value={departmentFilter}
            onChange={(e) => {
              setDepartmentFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none"
          >
            <option value="All">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="HR">HR</option>
            <option value="Marketing">Marketing</option>
            <option value="Finance">Finance</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button
            onClick={() => {
              setSortOrder((prev) =>
                prev === "asc" ? "desc" : "asc"
              );
            }}
            className="flex items-center justify-center gap-2 border border-gray-200 rounded-lg px-3 py-3 text-sm text-gray-600 hover:bg-gray-50"
          >
            <ArrowUpDown size={16} />
            Name: {sortOrder === "asc" ? "A-Z" : "Z-A"}
          </button>

          <button
            onClick={handleClearFilters}
            className="text-sm text-red-600 hover:text-red-800 px-3 py-2"
          >
            Clear Filters
          </button>

        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">

        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-semibold text-gray-800">
              All Employees ({filteredEmployees.length})
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Showing {filteredEmployees.length === 0 ? 0 : startIndex + 1}
              {" - "}
              {Math.min(startIndex + itemsPerPage, filteredEmployees.length)}
              {" of "}
              {filteredEmployees.length} employees
            </p>
          </div>

          <button
            onClick={handleExportCSV}
            className="flex items-center justify-center gap-2 border border-green-700 text-green-800 px-4 py-2 rounded-lg hover:bg-green-50 text-sm"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4">Employee</th>
                <th className="p-4">Department</th>
                <th className="p-4">Designation</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan="5" className="p-10 text-center text-gray-500">
                    Loading employees...
                  </td>
                </tr>
              )}

              {!loading && apiError && (
                <tr>
                  <td colSpan="5" className="p-5 text-center text-red-600">
                    {apiError}
                  </td>
                </tr>
              )}

              {!loading && !apiError && paginatedEmployees.map((employee) => (

                <tr
                  key={employee._id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >

                  <td className="p-4">
                    <p className="font-medium text-gray-800">
                      {employee.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {employee.email}
                    </p>
                  </td>

                  <td className="p-4 text-gray-600">
                    {employee.department}
                  </td>

                  <td className="p-4 text-gray-600">
                    {employee.designation}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        employee.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">

                      <button
                        onClick={() => handleEditEmployee(employee)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDeleteEmployee(employee._id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {!loading && !apiError && paginatedEmployees.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-10 text-center text-gray-500">
                    No employees found. Try changing your search or filters.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Rows per page:</span>

            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-200 rounded-lg px-2 py-1 outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.max(1, prev - 1))
              }
              disabled={safePage === 1}
              className="p-2 border border-gray-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-sm text-gray-600">
              Page {safePage} of {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.min(totalPages, prev + 1)
                )
              }
              disabled={safePage === totalPages}
              className="p-2 border border-gray-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronRight size={18} />
            </button>

          </div>
        </div>

      </div>

      {/* Add / Edit Employee Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                {editId ? "Edit Employee" : "Add New Employee"}
              </h2>

              <button
                type="button"
                onClick={handleCloseForm}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Department
                </label>

                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none"
                >
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="HR">HR</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Designation
                </label>

                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="Enter designation"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {formError && (
                <p className="text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 bg-green-800 text-white rounded-lg hover:bg-green-900 disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editId
                    ? "Update Employee"
                    : "Save Employee"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Employees;
