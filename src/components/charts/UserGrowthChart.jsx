import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

import analytics from "../../data/analytics";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function UserGrowthChart() {

  const data = {

    labels: analytics.months,

    datasets: [
      {
        label: "Users",

        data: analytics.users,
      },
    ],

  };

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow transition-colors duration-300">

      <h2 className="font-bold text-gray-800 dark:text-white mb-4">

        User Growth

      </h2>

      <Line data={data} />

    </div>
  );
}