function StatCard({ label, value, color = 'text-blue-600', icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 font-medium text-sm">{label}</p>
          <h2 className={`text-3xl font-bold mt-1 ${color}`}>{value}</h2>
        </div>
        {icon && <span className="text-3xl opacity-60">{icon}</span>}
      </div>
    </div>
  );
}

export default StatCard;
