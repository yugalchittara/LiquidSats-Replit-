// Mock data for frontend-only implementation
export interface LoanOffer {
  id: string;
  borrowerId: string;
  collateralToken: string;
  loanToken: string;
  ltvRatio: string;
  amount: string;
  duration: number;
  apr: string;
  status: string;
  collateralAmount?: string;
  createdAt?: Date;
}

export interface PlatformStats {
  id: string;
  totalUsdtLent: string;
  activeLoans: number;
  totalLoanRequests: number;
  weeklyGrowth: string;
  fillRate: string;
  updatedAt: Date;
}

export interface BorrowPosition {
  id: string;
  borrowerId: string;
  lenderId: string;
  loanOfferId?: string;
  collateralToken: string;
  loanToken: string;
  ltvRatio: string;
  amount: string;
  duration: number;
  apr: string;
  status: string;
  collateralAmount?: string;
  liquidationThreshold?: string;
  startDate?: Date;
  dueDate?: Date;
}

export const mockLoanOffers: LoanOffer[] = [
  {
    id: "LN001",
    borrowerId: "1A1ZP1EP...BV2KUD",
    collateralToken: "BTC",
    loanToken: "USDT",
    ltvRatio: "75.00",
    amount: "50000.00",
    duration: 30,
    apr: "8.50",
    status: "active",
    collateralAmount: "0.80000000",
    createdAt: new Date(),
  },
  {
    id: "LN002",
    borrowerId: "3J98T1WP...QX3BZ1",
    collateralToken: "BTC",
    loanToken: "USDT",
    ltvRatio: "70.00",
    amount: "25000.00",
    duration: 14,
    apr: "9.20",
    status: "pending",
    collateralAmount: "0.45000000",
    createdAt: new Date(),
  },
  {
    id: "LN003",
    borrowerId: "1BvBMSEY...89GXHK",
    collateralToken: "BTC",
    loanToken: "USDT",
    ltvRatio: "80.00",
    amount: "75000.00",
    duration: 60,
    apr: "7.80",
    status: "active",
    collateralAmount: "1.15000000",
    createdAt: new Date(),
  },
];

export const mockPlatformStats: PlatformStats = {
  id: "stats-1",
  totalUsdtLent: "2400000",
  activeLoans: 89,
  totalLoanRequests: 127,
  weeklyGrowth: "340000",
  fillRate: "86.00",
  updatedAt: new Date(),
};

export const mockBorrowPositions: BorrowPosition[] = [
  {
    id: "BP001",
    borrowerId: "current-user-wallet",
    lenderId: "lender-123",
    loanOfferId: "LN001",
    collateralToken: "BTC",
    loanToken: "USDT",
    ltvRatio: "75.00",
    amount: "30000.00",
    duration: 30,
    apr: "8.50",
    status: "active",
    collateralAmount: "0.60000000",
    liquidationThreshold: "85.00",
    startDate: new Date(),
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  },
];

export const mockAcceptedOffers: LoanOffer[] = [
  {
    id: "AO001",
    borrowerId: "1A1ZP1EP...BV2KUD",
    collateralToken: "BTC",
    loanToken: "USDT",
    ltvRatio: "72.00",
    amount: "15000.00",
    duration: 21,
    apr: "8.90",
    status: "filled",
    collateralAmount: "0.25000000",
    createdAt: new Date(),
  },
  {
    id: "AO002",
    borrowerId: "3J98T1WP...QX3BZ1",
    collateralToken: "BTC",
    loanToken: "USDT",
    ltvRatio: "68.00",
    amount: "40000.00",
    duration: 45,
    apr: "7.50",
    status: "filled",
    collateralAmount: "0.70000000",
    createdAt: new Date(),
  },
];