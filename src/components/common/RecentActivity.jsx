import { recentActivity } from "../../data/dashboardData";

export default function RecentActivity() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-5 transition-colors duration-300">

      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-5">
        Recent Activity
      </h2>

      <ul className="space-y-3">

        {recentActivity.map((activity, index) => (
         <li
          key={index}
          className="border-b border-gray-200 dark:border-slate-700 pb-3 text-gray-700 dark:text-gray-300"
        >
          {activity}
         </li>
        ))}

      </ul>

    </div>
  );
}