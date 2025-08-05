
import { BarChart3, TrendingUp, Users, Clock, Shield, DollarSign } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";

export default function ExplorePage() {
  // Mock data for the analytics
  const platformStats = [
    {
      title: "Total Loan Requests",
      value: "347",
      change: "+23 this week",
      icon: <BarChart3 className="w-5 h-5 text-blue-600" />,
      iconBgColor: "bg-blue-100",
      trend: "up" as const
    },
    {
      title: "Total USDT Borrowed",
      value: "$4.2M",
      change: "+$580K this week",
      icon: <DollarSign className="w-5 h-5 text-green-600" />,
      iconBgColor: "bg-green-100",
      trend: "up" as const
    },
    {
      title: "Total wBTC Locked",
      value: "127.8 wBTC",
      change: "$12.4M value",
      icon: <Shield className="w-5 h-5 text-orange-600" />,
      iconBgColor: "bg-orange-100",
      trend: "neutral" as const
    },
    {
      title: "Avg APR / APY",
      value: "8.3% / 7.9%",
      change: "Borrow / Earn",
      icon: <TrendingUp className="w-5 h-5 text-purple-600" />,
      iconBgColor: "bg-purple-100",
      trend: "neutral" as const
    }
  ];

  const platformMetrics = [
    { label: "Average Loan Size", value: "$62,500" },
    { label: "Default Rate", value: "2.3%", color: "text-green-600" },
    { label: "Avg Loan Duration", value: "45 days" },
    { label: "Total Users", value: "1,247" },
    { label: "Platform Fee", value: "0.5%" }
  ];

  const recentActivity = [
    { id: "LN001", borrower: "0x1234...5678", amount: "$50,000", ltv: "75%", status: "Active", time: "2 hours ago" },
    { id: "LN002", borrower: "0x9876...4321", amount: "$25,000", ltv: "70%", status: "Pending", time: "4 hours ago" },
    { id: "LN003", borrower: "0x5555...9999", amount: "$100,000", ltv: "80%", status: "Completed", time: "6 hours ago" },
    { id: "LN004", borrower: "0x1111...2222", amount: "$75,000", ltv: "72%", status: "Active", time: "8 hours ago" },
    { id: "LN005", borrower: "0x3333...4444", amount: "$60,000", ltv: "78%", status: "Expired", time: "12 hours ago" }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active": return "text-green-600 bg-green-50";
      case "pending": return "text-yellow-600 bg-yellow-50";
      case "completed": return "text-blue-600 bg-blue-50";
      case "expired": return "text-red-600 bg-red-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="fade-in space-y-8">
      {/* Header */}
      <div className="text-left">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Platform Analytics</h1>
        <p className="text-gray-600 max-w-3xl">
          Comprehensive overview of lending platform activity and performance metrics.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {platformStats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            subtitle={stat.change}
            icon={stat.icon}
            iconBgColor={stat.iconBgColor}
          />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loan Volume Over Time Chart */}
        <div className="card-enhanced p-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Loan Volume Over Time</h3>
          <div className="relative h-64 bg-gradient-to-t from-blue-50 to-transparent rounded-lg p-4">
            <div className="absolute inset-0 flex items-end justify-center">
              <div className="text-sm text-gray-600 bg-white px-3 py-1 rounded shadow-sm border">
                Apr: Volume: $2,100,000
              </div>
            </div>
            <svg className="w-full h-full" viewBox="0 0 400 200">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.1"/>
                </linearGradient>
              </defs>
              <path
                d="M 20 180 Q 80 160 120 140 T 200 120 T 280 80 T 380 40"
                stroke="#3B82F6"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M 20 180 Q 80 160 120 140 T 200 120 T 280 80 T 380 40 L 380 200 L 20 200 Z"
                fill="url(#gradient)"
              />
            </svg>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>
        </div>

        {/* LTV Distribution Chart */}
        <div className="card-enhanced p-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">LTV Distribution</h3>
          <div className="h-64 flex items-end justify-center space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-12 h-16 bg-green-400 rounded-t"></div>
              <span className="text-xs text-gray-600 mt-2">50-60%</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-24 bg-green-400 rounded-t"></div>
              <span className="text-xs text-gray-600 mt-2">60-70%</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-32 bg-green-400 rounded-t"></div>
              <span className="text-xs text-gray-600 mt-2">70-80%</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-28 bg-green-400 rounded-t"></div>
              <span className="text-xs text-gray-600 mt-2">80-85%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loan Status Distribution */}
        <div className="card-enhanced p-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Loan Status Distribution</h3>
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                {/* Completed 47% - Blue */}
                <circle cx="100" cy="100" r="80" fill="none" stroke="#E5E7EB" strokeWidth="20"/>
                <circle cx="100" cy="100" r="80" fill="none" stroke="#3B82F6" strokeWidth="20"
                  strokeDasharray={`${47 * 5.02} 502`} strokeLinecap="round"/>
                {/* Active 27% - Green */}
                <circle cx="100" cy="100" r="80" fill="none" stroke="#10B981" strokeWidth="20"
                  strokeDasharray={`${27 * 5.02} 502`} strokeDashoffset={`-${47 * 5.02}`} strokeLinecap="round"/>
                {/* Pending 19% - Yellow */}
                <circle cx="100" cy="100" r="80" fill="none" stroke="#F59E0B" strokeWidth="20"
                  strokeDasharray={`${19 * 5.02} 502`} strokeDashoffset={`-${(47 + 27) * 5.02}`} strokeLinecap="round"/>
                {/* Expired 7% - Red */}
                <circle cx="100" cy="100" r="80" fill="none" stroke="#EF4444" strokeWidth="20"
                  strokeDasharray={`${7 * 5.02} 502`} strokeDashoffset={`-${(47 + 27 + 19) * 5.02}`} strokeLinecap="round"/>
              </svg>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Completed 47%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Active 27%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Pending 19%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Expired 7%</span>
            </div>
          </div>
        </div>

        {/* Platform Metrics */}
        <div className="card-enhanced p-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Platform Metrics</h3>
          <div className="space-y-4">
            {platformMetrics.map((metric, index) => (
              <div key={index} className="flex justify-between items-center py-2">
                <span className="text-gray-600">{metric.label}</span>
                <span className={`font-semibold ${metric.color || 'text-gray-800'}`}>
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Platform Activity */}
      <div className="card-enhanced p-8">
        <h3 className="text-display text-xl mb-6">Recent Platform Activity</h3>
        <div className="overflow-hidden rounded-xl border border-gray-200/60">
          <table className="table-modern">
            <thead className="table-header-modern">
              <tr>
                <th className="table-header-cell">Loan ID</th>
                <th className="table-header-cell">Borrower</th>
                <th className="table-header-cell">Amount</th>
                <th className="table-header-cell">LTV</th>
                <th className="table-header-cell">Status</th>
                <th className="table-header-cell">Time</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {recentActivity.map((activity) => (
                <tr key={activity.id} className="table-row-modern">
                  <td className="table-cell-modern">
                    <span className="text-display text-numeric">{activity.id}</span>
                  </td>
                  <td className="table-cell-modern">
                    <span className="text-numeric text-sm font-medium text-gray-700">{activity.borrower}</span>
                  </td>
                  <td className="table-cell-modern">
                    <span className="text-display text-numeric">{activity.amount}</span>
                  </td>
                  <td className="table-cell-modern">
                    <span className="text-display">{activity.ltv}</span>
                  </td>
                  <td className="table-cell-modern">
                    <span className={`status-badge ${getStatusColor(activity.status)}`}>
                      {activity.status}
                    </span>
                  </td>
                  <td className="table-cell-modern">
                    <span className="text-body text-sm">{activity.time}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
