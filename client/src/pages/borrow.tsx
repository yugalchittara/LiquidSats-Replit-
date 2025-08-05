import { useState } from "react";
import { LoanRequestForm } from "@/components/LoanRequestForm";
import { ClipboardList, FileText } from "lucide-react";
import { mockBorrowPositions } from "@/data/mockData";
import { BorrowPositionRow } from "@/components/BorrowPositionRow";
import { TableHeader } from "@/components/TableHeader";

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
              <TableHeader 
                columns={[
                  "Collateral", 
                  "Loan", 
                  "LTV", 
                  "Amount", 
                  "Duration", 
                  "APR", 
                  "Status", 
                  "Due Date"
                ]} 
              />
              <tbody className="bg-white divide-y divide-gray-100">
                {mockBorrowPositions.map((position) => (
                  <BorrowPositionRow
                    key={position.id}
                    position={position}
                  />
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
