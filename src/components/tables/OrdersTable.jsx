import { recentOrders } from "../../data/dashboardData";

export default function OrdersTable() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-5 overflow-x-auto transition-colors duration-300">

      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-5">
        Recent Orders
      </h2>

      <table className="w-full text-gray-700 dark:text-gray-300">

        <thead className="border-b border-gray-300 dark:border-slate-700">

          <tr className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition">

            <th className="text-left py-2">Customer</th>

            <th className="text-left py-2">Product</th>

            <th className="text-left py-2">Amount</th>

            <th className="text-left py-2">Status</th>

          </tr>

        </thead>

        <tbody>

          {recentOrders.map((order) => (

            <tr key={order.id} className="border-b">

              <td className="py-3">{order.customer}</td>

              <td>{order.product}</td>

              <td>{order.amount}</td>

              <td>{order.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}