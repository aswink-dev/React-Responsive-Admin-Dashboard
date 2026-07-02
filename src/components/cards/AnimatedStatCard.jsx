import CountUpModule from "react-countup";

const CountUp = CountUpModule.default ?? CountUpModule;

export default function AnimatedStatCard({
  title,
  value,
  color,
  prefix = "",
  suffix = "",
}) {
  return (
    <div
      className={`${color} rounded-2xl p-6 text-white shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300`}
    >
      <p className="text-sm opacity-80">{title}</p>

      <h2 className="text-4xl font-bold mt-4">
        {prefix}
        <CountUp
          end={value}
          duration={2.5}
          separator=","
        />
        {suffix}
      </h2>
    </div>
  );
}
