import { useState } from "react";
import { LoanRequestForm } from "@/components/LoanRequestForm";
import { ClipboardList, FileText } from "lucide-react";
import { mockBorrowPositions } from "@/data/mockData";

export default function BorrowPage() {
  const [activeTab, setActiveTab] = useState("create-request");

  const tabButtonClass = (tab: string) =>
    `py-2 px-1 border-b-2 font-medium transition-colors duration-200 ${
      activeTab === tab
        ? "border-blue text-blue"
        : "border-transparent text-gray-500 hover:text-gray-700"
    }`;

  return (
    <div className="fade-in">
      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button 
            className={tabButtonClass("positions")}
            onClick={() => setActiveTab("positions")}
            data-testid="button-tab-positions"
          >
            My Borrow Positions
          </button>
          <button 
            className={tabButtonClass("create-request")}
            onClick={() => setActiveTab("create-request")}
            data-testid="button-tab-create-request"
          >
            Create Loan Request
          </button>
        </nav>
      </div>
      
      {/* Tab Content */}
      {activeTab === "positions" && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <ClipboardList className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800" data-testid="text-borrow-positions-title">My Borrow Positions</h2>
              <p className="text-sm text-gray-600">Your active borrowing positions and loan history.</p>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-borrow-positions">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Collateral</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">LTV</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">APR</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {mockBorrowPositions.map((position) => (
                  <tr key={position.id} className="hover:bg-gray-50 transition-colors duration-150" data-testid={`row-borrow-position-${position.id}`}>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-xs">B</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{position.collateralToken}</p>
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
                          <p className="font-medium text-gray-800">{position.loanToken}</p>
                          <p className="text-xs text-gray-500">LOAN</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-800">{position.ltvRatio}%</p>
                      <p className="text-xs text-gray-500">LTV</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-800">${parseFloat(position.amount).toLocaleString()}</p>
                      <p className="text-xs text-gray-500">AMOUNT</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-800">{position.duration}d</p>
                      <p className="text-xs text-gray-500">DURATION</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-success">{position.apr}%</p>
                      <p className="text-xs text-gray-500">APR</p>
                    </td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-1 text-xs font-medium bg-success/10 text-success rounded-full">
                        Active
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-800">
                        {position.dueDate ? new Date(position.dueDate).toLocaleDateString() : 'N/A'}
                      </p>
                      <p className="text-xs text-gray-500">DUE DATE</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {activeTab === "create-request" && <LoanRequestForm />}
    </div>
  );
}
