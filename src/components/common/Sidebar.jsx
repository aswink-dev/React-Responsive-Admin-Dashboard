import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaBoxOpen,
  FaChartLine,
  FaCog,
  FaTimes,
} from "react-icons/fa";

import { useSidebar } from "../../context/SidebarContext";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: <FaTachometerAlt />,
  },
  {
    name: "Users",
    path: "/users",
    icon: <FaUsers />,
  },
  {
    name: "Products",
    path: "/products",
    icon: <FaBoxOpen />,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: <FaChartLine />,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <FaCog />,
  },
];

export default function Sidebar() {
  const { isSidebarOpen, closeSidebar } = useSidebar();

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static
          top-0 left-0
          z-40
          h-screen
          w-64
          bg-slate-900
          text-white
          transform
          transition-transform
          duration-300
          ${
            isSidebarOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 p-5">

          <h1 className="text-xl font-bold">
            Admin Panel
          </h1>

          <button
            onClick={closeSidebar}
            className="md:hidden text-xl"
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation */}

        <nav className="mt-4">

          {menuItems.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              onClick={closeSidebar}
              className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-4 transition-all duration-300
              ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-slate-800 dark:hover:bg-slate-700"
              }`
             }
            >
              <span className="text-lg">
                {item.icon}
              </span>

              <span>
                {item.name}
              </span>

            </NavLink>

          ))}

        </nav>
      </aside>
    </>
  );
}