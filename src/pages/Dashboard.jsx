import { useEffect } from "react";

import AnimatedStatCard from "../components/cards/AnimatedStatCard";

import BarChart from "../components/charts/BarChart";
import LineChart from "../components/charts/LineChart";
import DoughnutChart from "../components/charts/DoughnutChart";

import RecentActivity from "../components/common/RecentActivity";
import OrdersTable from "../components/tables/OrdersTable";

export default function Dashboard() {

  useEffect(() => {
    document.title = "Dashboard | Admin Panel";
  }, []);

  return (
    <div className="space-y-8">

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

        <AnimatedStatCard
          title="Revenue"
          value={52450}
          prefix="$"
          color="bg-gradient-to-r from-blue-500 to-blue-700"
        />

        <AnimatedStatCard
          title="Users"
          value={2148}
          color="bg-gradient-to-r from-green-500 to-green-700"
        />

        <AnimatedStatCard
          title="Orders"
          value={1230}
          color="bg-gradient-to-r from-orange-500 to-red-500"
        />

        <AnimatedStatCard
          title="Products"
          value={326}
          color="bg-gradient-to-r from-purple-500 to-pink-600"
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <BarChart />

        <LineChart />

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <DoughnutChart />

        <RecentActivity />

      </div>

      <OrdersTable />

    </div>
  );
}