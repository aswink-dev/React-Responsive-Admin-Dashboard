export default function UsersTable({ users }) {
  return (
    <>
      <div className="grid gap-4 sm:hidden">
        {users.map((user) => (
          <div
            key={user.id}
            className="rounded-xl bg-white p-4 shadow transition-colors duration-300 dark:bg-slate-800"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate font-semibold text-gray-900 dark:text-white">
                  {user.name}
                </h2>
                <p className="mt-1 break-all text-sm text-gray-500 dark:text-gray-400">
                  {user.email}
                </p>
              </div>

              <span
                className={`shrink-0 rounded-full px-3 py-1 text-sm text-white
                ${
                  user.status === "Active"
                    ? "bg-green-500"
                    : user.status === "Pending"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              >
                {user.status}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm dark:border-slate-700">
              <span className="text-gray-500 dark:text-gray-400">Role</span>
              <span className="font-medium text-gray-800 dark:text-gray-200">
                {user.role}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-xl bg-white shadow transition-colors duration-300 dark:bg-slate-800 sm:block">

      <table className="w-full text-gray-700 dark:text-gray-300">

        <thead className="bg-gray-100 dark:bg-slate-700">

          <tr className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition">

            <th className="p-4 text-left">Name</th>

            <th className="p-4 text-left">Email</th>

            <th className="p-4 text-left">Role</th>

            <th className="p-4 text-left">Status</th>

          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr
              key={user.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4">{user.name}</td>

              <td className="p-4">{user.email}</td>

              <td className="p-4">{user.role}</td>

              <td className="p-4">

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm
                  ${
                    user.status === "Active"
                      ? "bg-green-500"
                      : user.status === "Pending"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                >
                  {user.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      </div>
    </>
  );
}
