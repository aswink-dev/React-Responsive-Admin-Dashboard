import { FaEnvelope, FaUserCircle, FaUserShield } from "react-icons/fa";

function getSavedProfile() {
  const savedSettings = localStorage.getItem("settings");

  if (!savedSettings) {
    return null;
  }

  try {
    return JSON.parse(savedSettings)?.profile ?? null;
  } catch {
    return null;
  }
}

export default function Profile() {
  const profile = getSavedProfile() ?? {
    name: "Aswin K",
    email: "aswin@example.com",
  };

  return (
    <div className="space-y-6 text-gray-800 dark:text-white">
      <h1 className="text-3xl font-bold">Profile</h1>

      <div className="rounded-xl bg-white p-6 shadow dark:bg-slate-800">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-5xl text-blue-600 dark:bg-blue-500/20 dark:text-blue-300">
            <FaUserCircle />
          </div>

          <div className="min-w-0">
            <h2 className="text-2xl font-semibold">{profile.name}</h2>
            <p className="mt-1 break-all text-gray-500 dark:text-gray-400">
              {profile.email}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow dark:bg-slate-800">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-green-100 p-3 text-green-600 dark:bg-green-500/20 dark:text-green-300">
              <FaUserShield />
            </span>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
              <p className="font-semibold">Administrator</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-5 shadow dark:bg-slate-800">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300">
              <FaEnvelope />
            </span>

            <div className="min-w-0">
              <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
              <p className="break-all font-semibold">{profile.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
