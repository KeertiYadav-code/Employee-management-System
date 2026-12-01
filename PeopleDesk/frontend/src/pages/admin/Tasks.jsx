
import { useState, useEffect } from "react";
import {
  Plus, Search, X, Pencil, Trash2, CalendarDays,
  Clock, CheckCircle2, ClipboardList, LayoutGrid,
  List, Download, AlertCircle
} from "lucide-react";
import API from "../../services/api";

const emptyForm = {
  title: "",
  description: "",
  assignedTo: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

const columns = ["Pending", "In Progress", "Completed"];

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [view, setView] = useState("board");

  // Get logged-in user role
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const role = storedUser.role || "admin";
  const isAdmin = role === "admin";

  // Convert backend task into frontend format
  const formatTask = (task) => ({
    id: task._id,
    title: task.title,
    description: task.description || "",
    assignedTo: task.assignedTo?.name || "Employee",
    assignedToId: task.assignedTo?._id || task.assignedTo,
    priority: task.priority,
    status: task.status,
    dueDate: task.dueDate?.substring(0, 10) || "",
  });

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setApiError("");

      const response = await API.get("/tasks");

      setTasks((response.data.tasks || []).map(formatTask));
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        "Unable to fetch tasks. Please login first."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const searchMatch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.assignedTo.toLowerCase().includes(search.toLowerCase());

    const priorityMatch =
      priorityFilter === "All" || task.priority === priorityFilter;

    const statusMatch =
      statusFilter === "All" || task.status === statusFilter;

    return searchMatch && priorityMatch && statusMatch;
  });

  const todoCount = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const openAddForm = () => {
    setEditId(null);
    setFormData(emptyForm);
    setFormError("");
    setShowForm(true);
  };

  const openEditForm = (task) => {
    setEditId(task.id);

    setFormData({
      title: task.title,
      description: task.description,
      assignedTo: task.assignedToId,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate,
    });

    setFormError("");
    setShowForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // CREATE / UPDATE TASK
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.assignedTo.trim() ||
      !formData.dueDate
    ) {
      setFormError("Please fill all required fields.");
      return;
    }

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        assignedTo: formData.assignedTo,
        priority: formData.priority,
        status: formData.status,
        dueDate: formData.dueDate,
      };

      if (editId) {
        await API.put(`/tasks/${editId}`, payload);
      } else {
        await API.post("/tasks", payload);
      }

      setShowForm(false);
      setEditId(null);
      setFormData(emptyForm);
      setFormError("");

      await fetchTasks();
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Unable to save task."
      );
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete task.");
    }
  };

  // UPDATE TASK STATUS
  const updateTaskStatus = async (id, newStatus) => {
    try {
      await API.put(`/tasks/${id}`, {
        status: newStatus,
      });

      await fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update task.");
    }
  };

  // EXPORT CSV
  const exportCSV = () => {
    const headers = [
      "Title", "Description", "Assigned To",
      "Priority", "Status", "Due Date"
    ];

    const rows = filteredTasks.map((task) => [
      task.title,
      task.description,
      task.assignedTo,
      task.priority,
      task.status,
      task.dueDate,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "peopledesk-tasks.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const getPriorityStyle = (priority) => {
    if (priority === "High") return "bg-red-50 text-red-600";
    if (priority === "Medium") return "bg-yellow-50 text-yellow-700";
    return "bg-green-50 text-green-700";
  };

  const getStatusStyle = (status) => {
    if (status === "Completed") return "bg-green-50 text-green-700";
    if (status === "In Progress") return "bg-blue-50 text-blue-700";
    return "bg-gray-100 text-gray-600";
  };

  const TaskCard = ({ task }) => (
    <div
      draggable={isAdmin}
      onDragStart={(e) => {
        e.dataTransfer.setData("taskId", task.id);
      }}
      className="bg-white border border-gray-200 rounded-xl p-4 mb-3 shadow-sm hover:shadow-md transition"
    >
      <div className="flex justify-between items-start gap-2">
        <h3 className="font-semibold text-gray-800 text-sm">
          {task.title}
        </h3>

        {isAdmin && (
          <div className="flex gap-2 shrink-0">
            <button onClick={() => openEditForm(task)}>
              <Pencil size={15} className="text-gray-400 hover:text-green-700" />
            </button>

            <button onClick={() => deleteTask(task.id)}>
              <Trash2 size={15} className="text-gray-400 hover:text-red-600" />
            </button>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500 mt-2 leading-5">
        {task.description || "No description provided."}
      </p>

      <div className="flex flex-wrap gap-2 mt-3">
        <span className={`text-xs px-2 py-1 rounded-md font-medium ${getPriorityStyle(task.priority)}`}>
          {task.priority} Priority
        </span>

        <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-600">
          {task.assignedTo}
        </span>
      </div>

      <div className="flex justify-between items-center gap-2 mt-4 pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-500 flex items-center gap-1">
          <CalendarDays size={13} />
          {task.dueDate}
        </span>

        <select
          value={task.status}
          onChange={(e) => updateTaskStatus(task.id, e.target.value)}
          className="text-xs border border-gray-200 rounded-md p-1.5 outline-none"
        >
          {columns.map((column) => (
            <option key={column} value={column}>
              {column === "Pending" ? "To Do" : column}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading tasks...</div>;
  }

  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Task Management</h1>
          <p className="text-sm text-gray-500 mt-1">
            Assign tasks and track your team's progress.
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={openAddForm}
            className="bg-green-800 hover:bg-green-900 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium"
          >
            <Plus size={18} />
            Create Task
          </button>
        )}
      </div>

      {apiError && (
        <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
          {apiError}
          <button onClick={fetchTasks} className="ml-3 underline">
            Retry
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Total Tasks", count: tasks.length, Icon: ClipboardList },
          { label: "To Do", count: todoCount, Icon: Clock },
          { label: "In Progress", count: progressCount, Icon: AlertCircle },
          { label: "Completed", count: completedCount, Icon: CheckCircle2 },
        ].map(({ label, count, Icon }) => (
          <div key={label} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-500">{label}</p>
              <Icon className="text-green-700" size={20} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mt-3">{count}</h2>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search task or employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none"
            />
          </div>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
          >
            <option value="All">All Statuses</option>
            {columns.map((column) => (
              <option key={column} value={column}>
                {column === "Pending" ? "To Do" : column}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setSearch("");
              setPriorityFilter("All");
              setStatusFilter("All");
            }}
            className="text-sm text-green-800 hover:underline px-2"
          >
            Clear
          </button>

          <button
            onClick={exportCSV}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm flex items-center justify-center gap-2"
          >
            <Download size={16} /> Export
          </button>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={() => setView("board")} className={`p-2 rounded-lg ${view === "board" ? "bg-green-100 text-green-800" : "text-gray-500"}`}>
            <LayoutGrid size={19} />
          </button>

          <button onClick={() => setView("list")} className={`p-2 rounded-lg ${view === "list" ? "bg-green-100 text-green-800" : "text-gray-500"}`}>
            <List size={19} />
          </button>
        </div>
      </div>

      {view === "board" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {columns.map((column) => {
            const columnTasks = filteredTasks.filter(
              (task) => task.status === column
            );

            return (
              <div
                key={column}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  if (!isAdmin) return;
                  const id = e.dataTransfer.getData("taskId");
                  if (id) updateTaskStatus(id, column);
                }}
                className="bg-gray-100 rounded-xl p-4 min-h-80"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-semibold text-gray-700">
                    {column === "Pending" ? "To Do" : column}
                  </h2>
                  <span className="bg-white text-gray-600 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {columnTasks.length}
                  </span>
                </div>

                {columnTasks.length > 0 ? (
                  columnTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))
                ) : (
                  <div className="text-center text-sm text-gray-400 py-10 border-2 border-dashed border-gray-300 rounded-lg">
                    No tasks here
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {view === "list" && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Task</th>
                <th className="p-4">Assigned To</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Due Date</th>
                <th className="p-4">Status</th>
                {isAdmin && <th className="p-4">Actions</th>}
              </tr>
            </thead>

            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.id} className="border-t border-gray-100">
                  <td className="p-4 font-medium text-gray-800">{task.title}</td>
                  <td className="p-4 text-gray-600">{task.assignedTo}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-md text-xs ${getPriorityStyle(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600">{task.dueDate}</td>
                  <td className="p-4">
                    <select
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                      className={`text-xs rounded-md px-2 py-1 border-0 ${getStatusStyle(task.status)}`}
                    >
                      {columns.map((column) => (
                        <option key={column} value={column}>
                          {column === "Pending" ? "To Do" : column}
                        </option>
                      ))}
                    </select>
                  </td>
                  {isAdmin && (
                    <td className="p-4">
                      <div className="flex gap-3">
                        <button onClick={() => openEditForm(task)}>
                          <Pencil size={16} className="text-gray-500 hover:text-green-700" />
                        </button>
                        <button onClick={() => deleteTask(task.id)}>
                          <Trash2 size={16} className="text-gray-500 hover:text-red-600" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTasks.length === 0 && (
            <p className="text-center text-gray-500 py-10">No tasks found.</p>
          )}
        </div>
      )}

      {showForm && isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="flex justify-between items-center p-5 border-b">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {editId ? "Edit Task" : "Create New Task"}
                </h2>
                <p className="text-xs text-gray-500 mt-1">Enter the task details below.</p>
              </div>

              <button onClick={() => setShowForm(false)}>
                <X size={21} className="text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Task Title *</label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full border rounded-lg px-3 py-2.5 text-sm"
                  placeholder="Enter task title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full border rounded-lg px-3 py-2.5 text-sm resize-none"
                  placeholder="Describe the task..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Employee User ID *
                </label>
                <input
                  name="assignedTo"
                  value={formData.assignedTo}
                  onChange={handleInputChange}
                  className="w-full border rounded-lg px-3 py-2.5 text-sm"
                  placeholder="Paste employee User ID"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Use the employee account ID from the login response, not the Employee profile ID.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select name="priority" value={formData.priority} onChange={handleInputChange} className="w-full border rounded-lg px-3 py-2.5 text-sm">
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange} className="w-full border rounded-lg px-3 py-2.5 text-sm">
                    {columns.map((column) => (
                      <option key={column} value={column}>
                        {column === "Pending" ? "To Do" : column}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleInputChange}
                  className="w-full border rounded-lg px-3 py-2.5 text-sm"
                />
              </div>

              {formError && <p className="text-sm text-red-600">{formError}</p>}

              <div className="flex justify-end gap-3 pt-3">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 rounded-lg border text-sm">
                  Cancel
                </button>

                <button type="submit" className="px-5 py-2.5 rounded-lg bg-green-800 hover:bg-green-900 text-white text-sm font-medium">
                  {editId ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tasks;
