import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { StatsCard } from "@/components/StatsCard";
import { LoanOffersTable } from "@/components/LoanOffersTable";
import { DollarSign, BarChart3, FileText, PiggyBank } from "lucide-react";
import type { PlatformStats } from "@shared/schema";

export default function EarnPage() {
  const [activeTab, setActiveTab] = useState("loan-offers");

  const { data: stats, isLoading: statsLoading } = useQuery<PlatformStats>({
    queryKey: ["/api/stats"],
  });

  const tabButtonClass = (tab: string) =>
    `py-2 px-1 border-b-2 font-medium transition-colors duration-200 ${
      activeTab === tab
        ? "border-blue text-blue"
        : "border-transparent text-gray-500 hover:text-gray-700"
    }`;

  return (
    <div className="fade-in">
      {/* Hero Section with Stats */}
      <div className="bg-gradient-to-r from-primary-orange/10 to-primary-orange/5 rounded-2xl p-8 mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-primary-orange rounded-full flex items-center justify-center">
            <PiggyBank className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800" data-testid="text-earn-title">Earn on your USDT</h1>
            <p className="text-gray-600">Lend USDT to borrowers and earn attractive returns, secured by Bitcoin as collateral.</p>
          </div>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <StatsCard
            title="Total USDT Lent"
            value={stats ? `$${(parseFloat(stats.totalUsdtLent || "0") / 1000000).toFixed(1)}M` : "$0"}
            subtitle={stats ? `+$${(parseFloat(stats.weeklyGrowth || "0") / 1000).toFixed(0)}k this week` : undefined}
            icon={<DollarSign className="w-5 h-5 text-yellow-600" />}
            iconBgColor="bg-yellow-100"
            isLoading={statsLoading}
          />
          
          <StatsCard
            title="Active Loans"
            value={stats?.activeLoans?.toString() || "0"}
            subtitle={stats ? `${stats.fillRate}% filled` : undefined}
            icon={<BarChart3 className="w-5 h-5 text-blue-600" />}
            iconBgColor="bg-blue-100"
            isLoading={statsLoading}
          />
          
          <StatsCard
            title="Total Loan Requests"
            value={stats?.totalLoanRequests?.toString() || "0"}
            subtitle="+12 this week"
            icon={<FileText className="w-5 h-5 text-gray-600" />}
            iconBgColor="bg-gray-100"
            isLoading={statsLoading}
          />
        </div>
      </div>
      
      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button 
            className={tabButtonClass("loan-offers")}
            onClick={() => setActiveTab("loan-offers")}
            data-testid="button-tab-loan-offers"
          >
            Loan Offers (Public)
          </button>
          <button 
            className={tabButtonClass("accepted-offers")}
            onClick={() => setActiveTab("accepted-offers")}
            data-testid="button-tab-accepted-offers"
          >
            My Accepted Offers
          </button>
        </nav>
      </div>
      
      {/* Tab Content */}
      {activeTab === "loan-offers" && <LoanOffersTable />}
      
      {activeTab === "accepted-offers" && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2" data-testid="text-no-accepted-offers">No Accepted Offers</h3>
            <p className="text-gray-600">You haven't accepted any loan offers yet. Browse available offers to start earning.</p>
          </div>
        </div>
      )}
    </div>
  );
}
