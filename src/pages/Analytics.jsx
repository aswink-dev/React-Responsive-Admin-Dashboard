import AnalyticsCard from "../components/cards/AnalyticsCard";

import RevenueChart from "../components/charts/RevenueChart";
import UserGrowthChart from "../components/charts/UserGrowthChart";
import OrdersChart from "../components/charts/OrdersChart";

export default function Analytics() {

  return (

    <div className="space-y-6">

      <h1 className="text-3xl font-bold">

        Analytics

      </h1>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-5">

        <AnalyticsCard
          title="Revenue"
          value="$300K"
          color="bg-blue-600"
        />

        <AnalyticsCard
          title="Users"
          value="8,420"
          color="bg-green-600"
        />

        <AnalyticsCard
          title="Orders"
          value="1,532"
          color="bg-orange-500"
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <RevenueChart />

        <UserGrowthChart />

      </div>

      <OrdersChart />

    </div>

  );

}