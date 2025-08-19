import MetricCard from "../components/MetricCard";
import ChartCard from "../components/ChartCard";
import ActivityTable from "../components/ActivityTable";
import { FaUsers, FaBoxOpen, FaDollarSign } from "react-icons/fa";

export default function Dashboard() {
  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Metric Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <MetricCard
        title="Users"
        value="12,430"
        change={8}
        icon={FaUsers}
        color="from-indigo-500 to-indigo-700"
      />
      <MetricCard
        title="Orders"
        value="1,245"
        change={-3}
        icon={FaBoxOpen}
        color="from-green-500 to-green-700"
      />
      <MetricCard
        title="Revenue"
        value="$25,600"
        change={12}
        icon={FaDollarSign}
        color="from-purple-500 to-purple-700"
      />
    </div>

      {/* Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ChartCard />
        <ActivityTable />
      </div>
    </div>
  );
}
