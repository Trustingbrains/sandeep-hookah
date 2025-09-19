import React, { useState } from "react";

const Settings: React.FC = () => {
  const [adminName, setAdminName] = useState("Admin User");
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("");
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Settings saved successfully ✅");
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Settings</h2>

      {/* Profile Settings */}
      <form
        onSubmit={handleSave}
        className="bg-white shadow rounded-xl p-6 space-y-4"
      >
        <h3 className="text-lg font-semibold border-b pb-2">
          Profile Settings
        </h3>

        <div>
          <label className="block text-sm font-medium">Admin Name</label>
          <input
            type="text"
            value={adminName}
            onChange={(e) => setAdminName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Change Password</label>
          <input
            type="password"
            value={password}
            placeholder="New Password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
          />
        </div>

        {/* Preferences */}
        <h3 className="text-lg font-semibold border-b pb-2 pt-4">
          Preferences
        </h3>

        <div>
          <label className="block text-sm font-medium">Theme</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
          >
            <option value="light">Light Mode</option>
            <option value="dark">Dark Mode</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
            className="h-4 w-4"
          />
          <label className="text-sm">Enable Notifications</label>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Settings;
