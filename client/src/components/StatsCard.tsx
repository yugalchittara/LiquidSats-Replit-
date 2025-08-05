import { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: ReactNode;
  iconBgColor: string;
}

export function StatsCard({ title, value, subtitle, icon, iconBgColor }: StatsCardProps) {
  return (
    <div className="card-enhanced p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-caption mb-2">{title}</p>
          <p className="text-display text-2xl font-bold text-gray-900 mb-1">{value}</p>
          <p className="text-body text-sm">{subtitle}</p>
        </div>
        <div className={`w-12 h-12 ${iconBgColor} rounded-xl flex items-center justify-center ml-4`}>
          {icon}
        </div>
      </div>
    </div>
  );
}