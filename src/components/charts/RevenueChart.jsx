import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

import analytics from "../../data/analytics";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function RevenueChart() {

  const data = {
    labels: analytics.months,

    datasets: [
      {
        label: "Revenue",

        data: analytics.revenue,
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow transition-colors duration-300">

      <h2 className="font-bold text-gray-800 dark:text-white mb-4">

        Monthly Revenue

      </h2>

      <Bar data={data} />

    </div>
  );
}