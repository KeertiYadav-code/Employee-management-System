import {
  Users,
  UserCheck,
  UserX,
  CalendarClock
} from "lucide-react";

import StatCard from "../../components/StatCard";
import Analytics from "../../components/Analytics";

function Dashboard() {

  const stats = [
    {
      title: "Total Employees",
      value: "120",
      icon: <Users size={22} />,
      color: "bg-green-100 text-green-700"
    },
    {
      title: "Present Today",
      value: "105",
      icon: <UserCheck size={22} />,
      color: "bg-blue-100 text-blue-700"
    },
    {
      title: "Absent Today",
      value: "10",
      icon: <UserX size={22} />,
      color: "bg-red-100 text-red-700"
    },
    {
      title: "Pending Leaves",
      value: "5",
      icon: <CalendarClock size={22} />,
      color: "bg-yellow-100 text-yellow-700"
    }
  ];
  const employees = [
  {
    id: "EMP001",
    name: "Rahul Sharma",
    department: "Engineering",
    designation: "Frontend Developer",
    status: "Active"
  },
  {
    id: "EMP002",
    name: "Priya Singh",
    department: "Human Resources",
    designation: "HR Executive",
    status: "Active"
  },
  {
    id: "EMP003",
    name: "Aman Verma",
    department: "Marketing",
    designation: "Marketing Manager",
    status: "On Leave"
  },
  {
    id: "EMP004",
    name: "Sneha Gupta",
    department: "Finance",
    designation: "Accountant",
    status: "Active"
  }
];


  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Dashboard Overview
      </h1>

      <p className="text-gray-500 mb-8">
        Here's what's happening in your organization today.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            color={item.color}
          />
        ))}

      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mt-8">

  <div className="p-6 border-b border-gray-100">
    <h2 className="text-lg font-semibold text-gray-800">
      Recent Employees
    </h2>
    <p className="text-sm text-gray-500 mt-1">
      Overview of recently added employees
    </p>
  </div>

  <div className="overflow-x-auto">
    <table className="w-full text-left">

      <thead className="bg-gray-50 text-gray-500 text-sm">
        <tr>
          <th className="p-4">Employee ID</th>
          <th className="p-4">Name</th>
          <th className="p-4">Department</th>
          <th className="p-4">Designation</th>
          <th className="p-4">Status</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((employee) => (
          <tr key={employee.id} className="border-t border-gray-100">

            <td className="p-4 text-sm">{employee.id}</td>
            <td className="p-4 text-sm font-medium">{employee.name}</td>
            <td className="p-4 text-sm">{employee.department}</td>
            <td className="p-4 text-sm">{employee.designation}</td>

            <td className="p-4">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                employee.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}>
                {employee.status}
              </span>
            </td>

          </tr>
        ))}
      </tbody>

    </table>
  </div>

</div>
<Analytics />
    </div>
  );
}

export default Dashboard;