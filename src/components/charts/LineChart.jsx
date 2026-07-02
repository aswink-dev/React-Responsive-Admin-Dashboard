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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function LineChart() {

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [5, 12, 18, 14, 20, 25],
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow transition-colors duration-300">

      <h2 className="font-bold text-gray-800 dark:text-white mb-4">
        Sales
      </h2>

      <Line data={data} />

    </div>
  );
}