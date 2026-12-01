
import {
  Users,
  CalendarCheck,
  ClipboardList,
  CalendarDays,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const attendanceData = [
  { month: "Jun", present: 88, absent: 12 },
  { month: "Jul", present: 91, absent: 9 },
  { month: "Aug", present: 86, absent: 14 },
  { month: "Sep", present: 93, absent: 7 },
  { month: "Oct", present: 90, absent: 10 },
  { month: "Nov", present: 95, absent: 5 },
];

const departmentData = [
  { department: "IT", employees: 35 },
  { department: "HR", employees: 20 },
  { department: "Finance", employees: 25 },
  { department: "Marketing", employees: 18 },
  { department: "Sales", employees: 22 },
];

const taskData = [
  { name: "To Do", value: 12 },
  { name: "In Progress", value: 8 },
  { name: "Completed", value: 30 },
];

const leaveData = [
  { month: "Jun", approved: 8, rejected: 2, pending: 3 },
  { month: "Jul", approved: 10, rejected: 3, pending: 2 },
  { month: "Aug", approved: 7, rejected: 2, pending: 4 },
  { month: "Sep", approved: 12, rejected: 1, pending: 3 },
  { month: "Oct", approved: 9, rejected: 3, pending: 2 },
  { month: "Nov", approved: 11, rejected: 2, pending: 4 },
];

const taskColors = ["#F59E0B", "#3B82F6", "#16A34A"];

function Analytics() {
  const totalEmployees = departmentData.reduce(
    (total, item) => total + item.employees,
    0
  );

  const totalTasks = taskData.reduce(
    (total, item) => total + item.value,
    0
  );

  const completedTasks =
    taskData.find((item) => item.name === "Completed")?.value || 0;

  const completionRate = Math.round(
    (completedTasks / totalTasks) * 100
  );

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Analytics & Reports
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Monitor workforce performance and organizational insights.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Employees</p>
            <Users size={21} className="text-green-700" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-3">
            {totalEmployees}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Across all departments
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Average Attendance</p>
            <CalendarCheck size={21} className="text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-3">
            90.5%
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Average across displayed months
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Tasks</p>
            <ClipboardList size={21} className="text-purple-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-3">
            {totalTasks}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Across all task statuses
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Task Completion</p>
            <CalendarDays size={21} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-3">
            {completionRate}%
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Completed tasks out of total
          </p>
        </div>
      </div>

      {/* Attendance and Department Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-800">
              Attendance Trends
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Monthly present and absent percentages
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={attendanceData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 12 }}
                  unit="%"
                />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="present"
                  name="Present"
                  stroke="#15803D"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="absent"
                  name="Absent"
                  stroke="#EF4444"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-800">
              Department Distribution
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Employee count by department
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={departmentData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  dataKey="department"
                  tick={{ fontSize: 11 }}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="employees"
                  name="Employees"
                  fill="#15803D"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Task and Leave Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-800">
              Task Performance
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Distribution of tasks by status
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taskData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={95}
                  innerRadius={55}
                  paddingAngle={3}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {taskData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={taskColors[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-800">
              Leave Applications
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Monthly leave application breakdown
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={leaveData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="approved"
                  name="Approved"
                  stackId="leave"
                  fill="#16A34A"
                />
                <Bar
                  dataKey="rejected"
                  name="Rejected"
                  stackId="leave"
                  fill="#EF4444"
                />
                <Bar
                  dataKey="pending"
                  name="Pending"
                  stackId="leave"
                  fill="#F59E0B"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-400 text-center">
        Demo analytics data. Live database-driven analytics will be
        connected during backend integration.
      </p>
    </div>
  );
}

export default Analytics;
