interface StatsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  iconBgColor: string;
  isLoading?: boolean;
}

export function StatsCard({ title, value, subtitle, icon, iconBgColor, isLoading }: StatsCardProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
            <div className="h-8 bg-gray-200 rounded animate-pulse mb-1"></div>
            <div className="h-3 bg-gray-200 rounded animate-pulse w-24"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100" data-testid={`card-stats-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center space-x-3 mb-2">
        <div className={`w-10 h-10 ${iconBgColor} rounded-full flex items-center justify-center`}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-500" data-testid={`text-stats-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>{title}</p>
          <p className="text-2xl font-bold text-gray-800" data-testid={`text-stats-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>{value}</p>
          {subtitle && (
            <p className="text-sm text-success" data-testid={`text-stats-subtitle-${title.toLowerCase().replace(/\s+/g, '-')}`}>{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
