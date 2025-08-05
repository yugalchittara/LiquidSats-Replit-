import { useState } from "react";
import { LoanRequestForm } from "@/components/LoanRequestForm";
import { ClipboardList } from "lucide-react";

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
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <ClipboardList className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2" data-testid="text-no-positions">No Active Positions</h3>
            <p className="text-gray-600">You don't have any active borrowing positions. Create a new loan request to get started.</p>
          </div>
        </div>
      )}
      
      {activeTab === "create-request" && <LoanRequestForm />}
    </div>
  );
}
