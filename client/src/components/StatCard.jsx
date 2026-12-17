
function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-800">
            {value}
          </h2>
        </div>

        <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
          <Icon size={25} />
        </div>
      </div>
    </div>
  );
}

export default StatCard;
