import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { TokenIcon } from "./TokenIcon";
import { StatusBadge } from "./StatusBadge";
import { Info, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { LoanOffer } from "@shared/schema";

export function LoanOffersTable() {
  const { toast } = useToast();
  
  const { data: offers, isLoading } = useQuery<LoanOffer[]>({
    queryKey: ["/api/loan-offers"],
  });

  const acceptOfferMutation = useMutation({
    mutationFn: async (offerId: string) => {
      const response = await fetch(`/api/loan-offers/${offerId}/accept`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lenderId: "current-user-id" }), // This would come from wallet connection
      });
      if (!response.ok) throw new Error("Failed to accept offer");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/loan-offers"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Success",
        description: "Loan offer accepted successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to accept loan offer. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4 w-48"></div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-gray-100 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-yellow-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800" data-testid="text-available-offers-title">Available Loan Offers</h2>
          <p className="text-sm text-gray-600">Browse available loan requests from borrowers and earn attractive returns by providing USDT liquidity secured by Bitcoin collateral.</p>
        </div>
      </div>
      
      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-orange/20 focus:border-primary-orange" data-testid="select-duration">
          <option>Duration</option>
          <option>7 days</option>
          <option>14 days</option>
          <option>30 days</option>
        </select>
        <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-orange/20 focus:border-primary-orange" data-testid="select-ltv">
          <option>LTV</option>
          <option>50-60%</option>
          <option>60-70%</option>
          <option>70-80%</option>
        </select>
        <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-orange/20 focus:border-primary-orange" data-testid="select-status">
          <option>Status</option>
          <option>Active</option>
          <option>Pending</option>
        </select>
        <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-orange/20 focus:border-primary-orange" data-testid="select-sort">
          <option>Sort by</option>
          <option>APR (High to Low)</option>
          <option>Amount (High to Low)</option>
          <option>Duration (Short to Long)</option>
        </select>
      </div>
      
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" data-testid="table-loan-offers">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Collateral</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">LTV</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">APR</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {offers?.map((offer) => (
              <tr key={offer.id} className="hover:bg-gray-50 transition-colors duration-150 table-row-hover" data-testid={`row-loan-offer-${offer.id}`}>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <TokenIcon token={offer.collateralToken} />
                    <div>
                      <p className="font-medium text-gray-800" data-testid={`text-collateral-token-${offer.id}`}>{offer.collateralToken}</p>
                      <p className="text-xs text-gray-500">COLLATERAL</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <TokenIcon token={offer.loanToken} />
                    <div>
                      <p className="font-medium text-gray-800" data-testid={`text-loan-token-${offer.id}`}>{offer.loanToken}</p>
                      <p className="text-xs text-gray-500">LOAN</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-1">
                    <span className="font-medium text-gray-800" data-testid={`text-ltv-${offer.id}`}>{offer.ltvRatio}%</span>
                    <Info className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500">LTV</p>
                </td>
                <td className="px-4 py-4">
                  <p className="font-medium text-gray-800" data-testid={`text-amount-${offer.id}`}>${parseFloat(offer.amount).toLocaleString()}</p>
                  <p className="text-xs text-gray-500">AMOUNT</p>
                </td>
                <td className="px-4 py-4">
                  <p className="font-medium text-gray-800" data-testid={`text-duration-${offer.id}`}>{offer.duration}d</p>
                  <p className="text-xs text-gray-500">DURATION</p>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-1">
                    <span className="font-medium text-success" data-testid={`text-apr-${offer.id}`}>{offer.apr}%</span>
                    <Info className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500">APR</p>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={offer.status} />
                </td>
                <td className="px-4 py-4">
                  <Button
                    onClick={() => acceptOfferMutation.mutate(offer.id)}
                    disabled={acceptOfferMutation.isPending || offer.status !== "active"}
                    className="bg-primary-orange hover:bg-primary-orange-dark text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 btn-hover"
                    data-testid={`button-accept-${offer.id}`}
                  >
                    {acceptOfferMutation.isPending ? "Accepting..." : "Accept"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Loan Details Footer */}
      {offers && offers.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">ID: <span className="font-mono" data-testid="text-loan-id">{offers[0].id}</span></span>
              <span className="text-gray-600">BORROWER: <span className="font-mono" data-testid="text-borrower-id">{offers[0].borrowerId}</span></span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-orange-500" />
              <span className="text-gray-600" data-testid="text-activity-count">+4</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
