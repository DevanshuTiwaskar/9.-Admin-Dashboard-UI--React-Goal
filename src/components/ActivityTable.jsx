const activities = [
  { id: 1, user: "John Doe", action: "Created a new order", date: "2025-08-10" },
  { id: 2, user: "Jane Smith", action: "Updated profile settings", date: "2025-08-12" },
  { id: 3, user: "Mark Wilson", action: "Added a new product", date: "2025-08-14" },
  { id: 4, user: "Emily Davis", action: "Generated monthly report", date: "2025-08-16" },
];

export default function ActivityTable() {
  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h3 className="text-gray-800 font-semibold text-lg mb-4">Recent Activity</h3>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-gray-700">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-3">User</th>
              <th className="p-3">Action</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((a) => (
              <tr
                key={a.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3 font-medium">{a.user}</td>
                <td className="p-3">{a.action}</td>
                <td className="p-3 text-sm text-gray-500">{a.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="space-y-3 md:hidden">
        {activities.map((a) => (
          <div
            key={a.id}
            className="p-4 border rounded-lg shadow-sm bg-gray-50"
          >
            <div className="font-semibold text-gray-800">{a.user}</div>
            <div className="text-gray-600">{a.action}</div>
            <div className="text-sm text-gray-500 mt-1">{a.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
