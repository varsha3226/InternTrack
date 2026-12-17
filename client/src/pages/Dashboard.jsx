
import { useEffect, useState } from 'react';
import {
  BriefcaseBusiness,
  Send,
  Users,
  CheckCircle,
  XCircle,
} from 'lucide-react';

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts';

import StatCard from '../components/StatCard';
import { getDashboardStats } from '../services/api';

const CHART_COLORS = [
  '#3B82F6',
  '#F59E0B',
  '#10B981',
  '#EF4444',
];

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    interview: 0,
    selected: 0,
    rejected: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getDashboardStats();
        setStats(response.data.data);
      } catch (err) {
        setError('Unable to load dashboard statistics.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-gray-600">
        Loading dashboard...
      </div>
    );
  }

  const chartData = [
    { name: 'Applied', value: stats.applied },
    { name: 'Interview', value: stats.interview },
    { name: 'Selected', value: stats.selected },
    { name: 'Rejected', value: stats.rejected },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
          Welcome to your InternTrack dashboard.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">
          {error}
        </p>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Applications"
          value={stats.total}
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Applied"
          value={stats.applied}
          icon={Send}
        />

        <StatCard
          title="Interviews"
          value={stats.interview}
          icon={Users}
        />

        <StatCard
          title="Selected"
          value={stats.selected}
          icon={CheckCircle}
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
          icon={XCircle}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Pie Chart */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-800">
            Application Status Distribution
          </h2>

          <p className="mb-4 text-sm text-gray-500">
            Breakdown of your internship applications.
          </p>

          {stats.total === 0 ? (
            <div className="flex h-72 items-center justify-center text-gray-500">
              No application data available yet.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={CHART_COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Bar Chart */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-lg font-bold text-gray-800">
            Application Overview
          </h2>

          <p className="mb-4 text-sm text-gray-500">
            Compare applications across different statuses.
          </p>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                dataKey="value"
                name="Applications"
                fill="#3B82F6"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
