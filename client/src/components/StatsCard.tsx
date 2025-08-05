import { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  icon: React.ReactNode;
}

export function StatsCard({ title, value, change, icon }: StatsCardProps) {
  return (
    <div className="card-enhanced p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-caption text-sm mb-1">{title}</p>
          <p className="text-display text-2xl font-bold">{value}</p>
          {change && (
            <p className="text-body text-sm mt-1">{change}</p>
          )}
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
          <div className="w-6 h-6 text-blue-600">
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}