
import { useState } from "react";
import {
  User,
  Building2,
  Bell,
  SlidersHorizontal,
  Save,
  RotateCcw,
} from "lucide-react";

function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@peopledesk.com",
    designation: "HR Administrator",
  });

  const [company, setCompany] = useState({
    name: "PeopleDesk Solutions",
    email: "contact@peopledesk.com",
    phone: "+91 9876543210",
    address: "Lucknow, Uttar Pradesh, India",
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    leaveRequests: true,
    taskUpdates: false,
    attendanceAlerts: true,
  });

  const [preferences, setPreferences] = useState({
    dateFormat: "DD/MM/YYYY",
    dashboardView: "Overview",
  });

  const [message, setMessage] = useState("");

  const updateProfile = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
    setMessage("");
  };

  const updateCompany = (e) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
    setMessage("");
  };

  const updatePreferences = (e) => {
    setPreferences({
      ...preferences,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  const toggleNotification = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    setMessage("Settings saved successfully!");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  const notificationItems = [
    {
      key: "emailAlerts",
      title: "Email Notifications",
      description: "Receive important updates through email.",
    },
    {
      key: "leaveRequests",
      title: "Leave Request Alerts",
      description: "Get notified when employees apply for leave.",
    },
    {
      key: "taskUpdates",
      title: "Task Updates",
      description: "Receive notifications about task assignments and updates.",
    },
    {
      key: "attendanceAlerts",
      title: "Attendance Alerts",
      description: "Get alerts about employee attendance activities.",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account, company and application preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">

        {/* Profile Settings */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-800">
              <User size={21} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-800">Profile Settings</h2>
              <p className="text-sm text-gray-500">
                Manage your personal information.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name</label>
              <input
                className={inputClass}
                name="name"
                value={profile.name}
                onChange={updateProfile}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Email Address</label>
              <input
                className={inputClass}
                type="email"
                name="email"
                value={profile.email}
                onChange={updateProfile}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Designation</label>
              <input
                className={inputClass}
                name="designation"
                value={profile.designation}
                onChange={updateProfile}
                required
              />
            </div>
          </div>
        </section>

        {/* Company Settings */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-800">
              <Building2 size={21} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-800">Company Settings</h2>
              <p className="text-sm text-gray-500">
                Update your organization details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Company Name</label>
              <input
                className={inputClass}
                name="name"
                value={company.name}
                onChange={updateCompany}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Company Email</label>
              <input
                className={inputClass}
                type="email"
                name="email"
                value={company.email}
                onChange={updateCompany}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                className={inputClass}
                name="phone"
                value={company.phone}
                onChange={updateCompany}
              />
            </div>

            <div>
              <label className={labelClass}>Company Address</label>
              <input
                className={inputClass}
                name="address"
                value={company.address}
                onChange={updateCompany}
              />
            </div>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-800">
              <Bell size={21} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-800">
                Notification Settings
              </h2>
              <p className="text-sm text-gray-500">
                Choose which notifications you want to receive.
              </p>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {notificationItems.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleNotification(item.key)}
                  aria-pressed={notifications[item.key]}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    notifications[item.key]
                      ? "bg-green-700"
                      : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications[item.key]
                        ? "left-6"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Preferences */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-800">
              <SlidersHorizontal size={21} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-800">Preferences</h2>
              <p className="text-sm text-gray-500">
                Customize your application preferences.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Date Format</label>
              <select
                className={inputClass}
                name="dateFormat"
                value={preferences.dateFormat}
                onChange={updatePreferences}
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Default Dashboard View</label>
              <select
                className={inputClass}
                name="dashboardView"
                value={preferences.dashboardView}
                onChange={updatePreferences}
              >
                <option value="Overview">Overview</option>
                <option value="Attendance">Attendance</option>
                <option value="Tasks">Tasks</option>
              </select>
            </div>
          </div>
        </section>

        {/* Save Button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            {message && (
              <p className="text-sm font-medium text-green-700">
                {message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-green-800 px-6 py-3 text-sm font-medium text-white transition hover:bg-green-900"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
