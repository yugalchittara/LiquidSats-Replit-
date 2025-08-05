
import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { mockLoanOffers, type LoanOffer } from "@/data/mockData";
import { LoanOfferRow } from "./LoanOfferRow";
import { TableHeader } from "./TableHeader";

export function LoanOffersTable() {
  const { toast } = useToast();
  const [offers, setOffers] = useState<LoanOffer[]>(mockLoanOffers);
  const [isAccepting, setIsAccepting] = useState<string | null>(null);

  const handleAcceptOffer = async (offerId: string) => {
    setIsAccepting(offerId);
    
    // Simulate API call delay
    setTimeout(() => {
      setOffers(prev => 
        prev.map(offer => 
          offer.id === offerId 
            ? { ...offer, status: "filled" }
            : offer
        )
      );
      
      setIsAccepting(null);
      toast({
        title: "Success",
        description: "Loan offer accepted successfully!",
      });
    }, 1000);
  };

  return (
    <div className="card-enhanced p-8">
      <div className="flex items-start space-x-4 mb-8">
        <div className="w-10 h-10 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-yellow-600" />
        </div>
        <div className="flex-1">
          <h2 className="text-display text-xl mb-2" data-testid="text-available-offers-title">Available Loan Offers</h2>
          <p className="text-body text-sm max-w-2xl">
            Browse available loan requests from borrowers and earn attractive returns by providing USDT liquidity secured by Bitcoin collateral.
          </p>
        </div>
      </div>
      
      {/* Enhanced Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <select className="filter-select" data-testid="select-duration">
          <option>Duration</option>
          <option>7 days</option>
          <option>14 days</option>
          <option>30 days</option>
        </select>
        <select className="filter-select" data-testid="select-ltv">
          <option>LTV Range</option>
          <option>50-60%</option>
          <option>60-70%</option>
          <option>70-80%</option>
        </select>
        <select className="filter-select" data-testid="select-status">
          <option>All Status</option>
          <option>Active</option>
          <option>Pending</option>
        </select>
        <select className="filter-select" data-testid="select-sort">
          <option>Sort by APR</option>
          <option>APR (High to Low)</option>
          <option>Amount (High to Low)</option>
          <option>Duration (Short to Long)</option>
        </select>
      </div>
      
      {/* Enhanced Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200/60">
        <table className="table-modern" data-testid="table-loan-offers">
          <TableHeader 
            columns={[
              "Collateral", 
              "Loan Asset", 
              "LTV Ratio", 
              "Amount", 
              "Duration", 
              "APR", 
              "Status", 
              "Action"
            ]} 
          />
          <tbody className="bg-white">
            {offers?.map((offer) => (
              <LoanOfferRow
                key={offer.id}
                offer={offer}
                isAccepting={isAccepting === offer.id}
                onAcceptOffer={handleAcceptOffer}
              />
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Enhanced Footer */}
      {offers && offers.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-caption">Loan ID:</span>
                <span className="text-numeric font-medium text-gray-900" data-testid="text-loan-id">{offers[0].id}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-caption">Borrower:</span>
                <span className="text-numeric font-medium text-gray-900" data-testid="text-borrower-id">{offers[0].borrowerId}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-orange-600" />
              </div>
              <span className="text-display font-semibold text-gray-900" data-testid="text-activity-count">+4 Active</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
