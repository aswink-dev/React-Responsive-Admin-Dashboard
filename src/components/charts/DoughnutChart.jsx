import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function DoughnutChart() {

  const data = {
    labels: [
      "Electronics",
      "Fashion",
      "Sports",
    ],

    datasets: [
      {
        data: [45, 30, 25],
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow transition-colors duration-300">

      <h2 className="font-bold text-gray-800 dark:text-white mb-4">
        Categories
      </h2>

      <Doughnut data={data} />

    </div>
  );
}