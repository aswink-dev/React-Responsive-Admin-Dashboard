import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function BarChart() {

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue",
        data: [12, 19, 10, 15, 22, 30],
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow transition-colors duration-300">
      <h2 className="font-bold text-gray-800 dark:text-white mb-4">
        Revenue
      </h2>

      <Bar data={data} />
    </div>
  );
}