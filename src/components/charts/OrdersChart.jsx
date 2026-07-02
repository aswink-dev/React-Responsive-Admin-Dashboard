import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

import analytics from "../../data/analytics";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function OrdersChart() {

  const data = {

    labels: analytics.months,

    datasets: [

      {

        data: analytics.orders,

      },

    ],

  };

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow transition-colors duration-300">

      <h2 className="font-bold text-gray-800 dark:text-white mb-4">

        Orders Distribution

      </h2>

      <Doughnut data={data} />

    </div>
  );
}