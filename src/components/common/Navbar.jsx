import {
  FaBars,
  FaBell,
  FaMoon,
  FaSun,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { useSidebar } from "../../context/SidebarContext";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { toggleSidebar } = useSidebar();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-800 shadow transition-colors duration-300">

      {/* Left */}

      <div className="flex items-center gap-4">

        <button
          className="md:hidden text-2xl text-gray-700 dark:text-white"
          onClick={toggleSidebar}
        >
          <FaBars />
        </button>

        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Admin Dashboard
        </h1>

      </div>

      {/* Right */}

      <div className="flex items-center gap-5">

        <div className="hidden lg:flex items-center px-3 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-gray-100 dark:bg-slate-700">

          <FaSearch className="text-gray-500 dark:text-gray-300" />

          <input
            type="text"
            placeholder="Search..."
            className="ml-3 bg-transparent outline-none text-gray-800 dark:text-white placeholder:text-gray-400"
          />

        </div>

        <button
          onClick={toggleTheme}
          className="text-xl text-gray-700 dark:text-yellow-400 hover:scale-110 transition"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <button className="relative text-xl text-gray-700 dark:text-white">

          <FaBell />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>

        </button>

        <button
          onClick={() => navigate("/profile")}
          className="bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-300 text-white px-6 py-3 rounded-xl"
          aria-label="Open profile"
        >

          <FaUserCircle />

        </button>

      </div>

    </header>
  );
}
