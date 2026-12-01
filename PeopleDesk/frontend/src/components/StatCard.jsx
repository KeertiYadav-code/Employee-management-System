function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between">
        <p className="text-gray-500 text-sm">{title}</p>

        <div className={`p-3 rounded-lg ${color}`}>
          {icon}
        </div>
      </div>

      <h2 className="text-3xl font-bold text-gray-800 mt-4">
        {value}
      </h2>
    </div>
  );
}

export default StatCard;