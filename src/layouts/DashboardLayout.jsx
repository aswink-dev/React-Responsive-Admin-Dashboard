import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-slate-900 transition-colors duration-300">

      <Sidebar />

      <div className="min-w-0 flex-1">

        <Navbar />

        <div className="p-4 sm:p-6">

          <Outlet />

        </div>

      </div>

    </div>
  );
}
