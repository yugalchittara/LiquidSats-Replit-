
import React from "react";
import { TokenIcon } from "./TokenIcon";
import { StatusBadge } from "./StatusBadge";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type LoanOffer } from "@/data/mockData";

interface LoanOfferRowProps {
  offer: LoanOffer;
  isAccepting: boolean;
  onAcceptOffer: (offerId: string) => void;
}

export function LoanOfferRow({ offer, isAccepting, onAcceptOffer }: LoanOfferRowProps) {
  return (
    <tr className="table-row-modern" data-testid={`row-loan-offer-${offer.id}`}>
      <td className="table-cell-modern">
        <div className="flex items-center space-x-3">
          <TokenIcon token={offer.collateralToken} />
          <span className="text-display font-medium" data-testid={`text-collateral-token-${offer.id}`}>
            {offer.collateralToken}
          </span>
        </div>
      </td>
      <td className="table-cell-modern">
        <div className="flex items-center space-x-3">
          <TokenIcon token={offer.loanToken} />
          <span className="text-display font-medium" data-testid={`text-loan-token-${offer.id}`}>
            {offer.loanToken}
          </span>
        </div>
      </td>
      <td className="table-cell-modern">
        <div className="flex items-center space-x-2">
          <span className="text-display" data-testid={`text-ltv-${offer.id}`}>{offer.ltvRatio}%</span>
          <Info className="w-4 h-4 text-gray-400" />
        </div>
      </td>
      <td className="table-cell-modern">
        <span className="text-display text-numeric" data-testid={`text-amount-${offer.id}`}>
          ${parseFloat(offer.amount).toLocaleString()}
        </span>
      </td>
      <td className="table-cell-modern">
        <span className="text-display" data-testid={`text-duration-${offer.id}`}>{offer.duration} days</span>
      </td>
      <td className="table-cell-modern">
        <div className="flex items-center space-x-2">
          <span className="text-display font-semibold text-success" data-testid={`text-apr-${offer.id}`}>
            {offer.apr}%
          </span>
          <Info className="w-4 h-4 text-gray-400" />
        </div>
      </td>
      <td className="table-cell-modern">
        <StatusBadge status={offer.status} />
      </td>
      <td className="table-cell-modern">
        <Button
          onClick={() => onAcceptOffer(offer.id)}
          disabled={isAccepting || offer.status !== "active"}
          className="btn-primary"
          data-testid={`button-accept-${offer.id}`}
        >
          {isAccepting ? "Accepting..." : "Accept Offer"}
        </Button>
      </td>
    </tr>
  );
}
