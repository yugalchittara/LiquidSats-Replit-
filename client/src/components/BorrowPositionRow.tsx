
import React from "react";

interface BorrowPosition {
  id: string;
  collateralToken: string;
  loanToken: string;
  ltvRatio: string;
  amount: string;
  duration: string;
  apr: string;
  dueDate?: string;
}

interface BorrowPositionRowProps {
  position: BorrowPosition;
}

export function BorrowPositionRow({ position }: BorrowPositionRowProps) {
  return (
    <tr className="hover:bg-gray-50 transition-colors duration-150" data-testid={`row-borrow-position-${position.id}`}>
      <td className="px-4 py-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xs">B</span>
          </div>
          <div>
            <p className="font-medium text-gray-800">{position.collateralToken}</p>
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
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <p className="font-medium text-gray-800">{position.ltvRatio}%</p>
      </td>
      <td className="px-4 py-4">
        <p className="font-medium text-gray-800">${parseFloat(position.amount).toLocaleString()}</p>
      </td>
      <td className="px-4 py-4">
        <p className="font-medium text-gray-800">{position.duration}d</p>
      </td>
      <td className="px-4 py-4">
        <p className="font-medium text-success">{position.apr}%</p>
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
      </td>
    </tr>
  );
}
