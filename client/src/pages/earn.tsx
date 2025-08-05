import { useState } from "react";
import { StatsCard } from "@/components/StatsCard";
import { LoanOffersTable } from "@/components/LoanOffersTable";
import { DollarSign, BarChart3, FileText, PiggyBank } from "lucide-react";
import { mockPlatformStats, mockAcceptedOffers, type PlatformStats } from "@/data/mockData";

export default function EarnPage() {
  const [activeTab, setActiveTab] = useState("loan-offers");
  const stats = mockPlatformStats;
  const statsLoading = false;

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
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <FileText className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800" data-testid="text-accepted-offers-title">My Accepted Offers</h2>
              <p className="text-sm text-gray-600">Your accepted loan offers and current lending positions.</p>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-accepted-offers">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Collateral</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">LTV</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">APR</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {mockAcceptedOffers.map((offer) => (
                  <tr key={offer.id} className="hover:bg-gray-50 transition-colors duration-150" data-testid={`row-accepted-offer-${offer.id}`}>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-xs">B</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{offer.collateralToken}</p>
                          <p className="text-xs text-gray-500">COLLATERAL</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-xs">T</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{offer.loanToken}</p>
                          <p className="text-xs text-gray-500">LOAN</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-800">{offer.ltvRatio}%</p>
                      <p className="text-xs text-gray-500">LTV</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-800">${parseFloat(offer.amount).toLocaleString()}</p>
                      <p className="text-xs text-gray-500">AMOUNT</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-800">{offer.duration}d</p>
                      <p className="text-xs text-gray-500">DURATION</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-success">{offer.apr}%</p>
                      <p className="text-xs text-gray-500">APR</p>
                    </td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-1 text-xs font-medium bg-blue/10 text-blue rounded-full">
                        Filled
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
