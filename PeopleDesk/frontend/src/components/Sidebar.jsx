
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardList,
  CalendarDays,
  ChartNoAxesCombined,
  FileSpreadsheet,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  const role = user?.role?.toLowerCase();

  const allMenuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/", roles: ["admin", "employee"] },
    { name: "Employees", icon: Users, path: "/employees", roles: ["admin"] },
    { name: "Attendance", icon: CalendarCheck, path: "/attendance", roles: ["admin", "employee"] },
    { name: "Tasks", icon: ClipboardList, path: "/tasks", roles: ["admin", "employee"] },
    { name: "Leaves", icon: CalendarDays, path: "/leaves", roles: ["admin", "employee"] },
    { name: "Analytics", icon: ChartNoAxesCombined, path: "/analytics", roles: ["admin"] },
    { name: "Reports", icon: FileSpreadsheet, path: "/reports", roles: ["admin"] },
    { name: "Settings", icon: Settings, path: "/settings", roles: ["admin"] },
  ];

  const menuItems = allMenuItems.filter((item) =>
    item.roles.includes(role)
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-green-900 text-white p-5">

      <h1 className="text-2xl font-bold mb-10">
        PeopleDesk
      </h1>

      <p className="text-xs text-green-300 mb-4">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-white text-green-900"
                    : "text-white hover:bg-green-800"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-12 space-y-3">

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-3 rounded-lg text-white hover:bg-green-800"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;
