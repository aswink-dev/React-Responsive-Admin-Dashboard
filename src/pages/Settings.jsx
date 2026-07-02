import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

function getSavedSettings() {
  const savedSettings = localStorage.getItem("settings");

  if (!savedSettings) {
    return null;
  }

  try {
    return JSON.parse(savedSettings);
  } catch {
    return null;
  }
}

export default function Settings() {
  const { darkMode, toggleTheme } = useTheme();
  const savedSettings = getSavedSettings();

  const [profile, setProfile] = useState(
    savedSettings?.profile ?? {
      name: "Aswin K",
      email: "aswin@example.com",
    }
  );

  const [notifications, setNotifications] = useState(
    savedSettings?.notifications ?? true
  );
  const [savedMessage, setSavedMessage] = useState("");

  function handleSaveChanges() {
    localStorage.setItem(
      "settings",
      JSON.stringify({
        profile,
        notifications,
        darkMode,
      })
    );

    setSavedMessage("Changes saved successfully.");
  }

  return (
    <div className="space-y-8 text-gray-800 dark:text-white">

      <h1 className="text-3xl font-bold">
        Settings
      </h1>

      {/* Profile Card */}

      <div className="rounded-xl bg-white p-6 shadow dark:bg-slate-800">

        <h2 className="text-xl font-semibold mb-5">
          Profile Information
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div>

            <label className="block mb-2 font-medium">
              Name
            </label>

            <input
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
              value={profile.name}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  name: e.target.value,
                })
              }
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
              value={profile.email}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  email: e.target.value,
                })
              }
            />

          </div>

        </div>

      </div>

      {/* Password */}

      <div className="rounded-xl bg-white p-6 shadow dark:bg-slate-800">

        <h2 className="text-xl font-semibold mb-5">
          Change Password
        </h2>

        <div className="space-y-4">

          <input
            type="password"
            placeholder="Current Password"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          />

          <input
            type="password"
            placeholder="New Password"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          />

        </div>

      </div>

      {/* Preferences */}

      <div className="rounded-xl bg-white p-6 shadow dark:bg-slate-800">

        <h2 className="text-xl font-semibold mb-5">
          Preferences
        </h2>

        <div className="space-y-5">

          <div className="flex justify-between items-center">

            <span>Email Notifications</span>

            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />

          </div>

          <div className="flex justify-between items-center">

            <span>Dark Mode</span>

            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleTheme}
            />

          </div>

        </div>

      </div>

      {/* Save Button */}

      <button
        onClick={handleSaveChanges}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
      >
        Save Changes
      </button>

      {savedMessage && (
        <p className="text-sm font-medium text-green-600 dark:text-green-400">
          {savedMessage}
        </p>
      )}

    </div>
  );
}
