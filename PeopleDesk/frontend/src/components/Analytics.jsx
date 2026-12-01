import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function Analytics() {

  const attendanceData = [
    { day: "Mon", present: 95, absent: 5 },
    { day: "Tue", present: 90, absent: 10 },
    { day: "Wed", present: 98, absent: 2 },
    { day: "Thu", present: 85, absent: 15 },
    { day: "Fri", present: 92, absent: 8 },
  ];

  const departmentData = [
    { name: "Engineering", value: 40 },
    { name: "HR", value: 15 },
    { name: "Marketing", value: 25 },
    { name: "Finance", value: 20 },
  ];

  const COLORS = ["#15803d", "#22c55e", "#86efac", "#bbf7d0"];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

      {/* Attendance Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

        <h2 className="text-lg font-semibold text-gray-800 mb-6">
          Attendance Overview
        </h2>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={attendanceData}>

            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />

            <Bar dataKey="present" fill="#15803d" name="Present" />
            <Bar dataKey="absent" fill="#f87171" name="Absent" />

          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* Department Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

        <h2 className="text-lg font-semibold text-gray-800 mb-6">
          Department Distribution
        </h2>

        <ResponsiveContainer width="100%" height={280}>
          <PieChart>

            <Pie
              data={departmentData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {departmentData.map((item, index) => (
                <Cell
                  key={item.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />

          </PieChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Analytics;