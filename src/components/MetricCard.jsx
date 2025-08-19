import { FaArrowUp, FaArrowDown } from "react-icons/fa";

export default function MetricCard({ title, value, change, icon: Icon, color }) {
  return (
    <div
      className={`p-6 rounded-xl shadow-md hover:shadow-xl transition bg-gradient-to-br ${color} text-white flex flex-col justify-between`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium opacity-90">{title}</h3>
        {Icon && <Icon className="text-2xl opacity-90" />}
      </div>

      {/* Value */}
      <p className="text-3xl font-bold mt-3">{value}</p>

      {/* Change */}
      <div className="flex items-center mt-2 text-sm">
        {change > 0 ? (
          <FaArrowUp className="mr-1 text-green-300" />
        ) : (
          <FaArrowDown className="mr-1 text-red-300" />
        )}
        <span className={change > 0 ? "text-green-200" : "text-red-200"}>
          {change > 0 ? `+${change}%` : `-${Math.abs(change)}%`}
        </span>
      </div>
    </div>
  );
}
