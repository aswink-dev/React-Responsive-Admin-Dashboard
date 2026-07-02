import { FaSearch } from "react-icons/fa";

export default function SearchBar({
  value,
  onChange,
}) {
  return (
    <div className="flex items-center bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 shadow hover:shadow-lg transition">

      <FaSearch className="text-gray-500 dark:text-gray-400"/>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search..."
        className="ml-3 flex-1 bg-transparent outline-none text-gray-800 dark:text-white placeholder:text-gray-400"
      />

    </div>
  );
}