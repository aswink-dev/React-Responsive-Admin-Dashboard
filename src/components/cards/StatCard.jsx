export default function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div
      className={`${color} rounded-xl shadow-lg p-6 text-white hover:scale-105 transition-transform duration-300`}
    >
      <h3 className="text-lg opacity-90">
        {title}
      </h3>

      <h1 className="text-3xl font-bold mt-3">
        {value}
      </h1>
    </div>
  );
}