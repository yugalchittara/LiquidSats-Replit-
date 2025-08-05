import { type LoanOffer, type InsertLoanOffer, type LoanRequest, type InsertLoanRequest, type BorrowPosition, type InsertBorrowPosition, type PlatformStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Loan Offers
  getLoanOffers(): Promise<LoanOffer[]>;
  getLoanOffer(id: string): Promise<LoanOffer | undefined>;
  createLoanOffer(offer: InsertLoanOffer): Promise<LoanOffer>;
  updateLoanOfferStatus(id: string, status: string): Promise<LoanOffer | undefined>;
  
  // Loan Requests
  getLoanRequests(): Promise<LoanRequest[]>;
  getLoanRequest(id: string): Promise<LoanRequest | undefined>;
  createLoanRequest(request: InsertLoanRequest): Promise<LoanRequest>;
  
  // Borrow Positions
  getBorrowPositions(borrowerId?: string): Promise<BorrowPosition[]>;
  createBorrowPosition(position: InsertBorrowPosition): Promise<BorrowPosition>;
  
  // Platform Stats
  getPlatformStats(): Promise<PlatformStats>;
  updatePlatformStats(stats: Partial<PlatformStats>): Promise<PlatformStats>;
}

export class MemStorage implements IStorage {
  private loanOffers: Map<string, LoanOffer>;
  private loanRequests: Map<string, LoanRequest>;
  private borrowPositions: Map<string, BorrowPosition>;
  private platformStats: PlatformStats;

  constructor() {
    this.loanOffers = new Map();
    this.loanRequests = new Map();
    this.borrowPositions = new Map();
    this.platformStats = {
      id: randomUUID(),
      totalUsdtLent: "2400000",
      activeLoans: 89,
      totalLoanRequests: 127,
      weeklyGrowth: "340000",
      fillRate: "86.00",
      updatedAt: new Date(),
    };
    
    // Initialize with some sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample loan offers
    const offer1: LoanOffer = {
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
    };

    const offer2: LoanOffer = {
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
    };

    this.loanOffers.set(offer1.id, offer1);
    this.loanOffers.set(offer2.id, offer2);
  }

  async getLoanOffers(): Promise<LoanOffer[]> {
    return Array.from(this.loanOffers.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getLoanOffer(id: string): Promise<LoanOffer | undefined> {
    return this.loanOffers.get(id);
  }

  async createLoanOffer(insertOffer: InsertLoanOffer): Promise<LoanOffer> {
    const id = randomUUID();
    const offer: LoanOffer = { 
      ...insertOffer, 
      id,
      createdAt: new Date(),
    };
    this.loanOffers.set(id, offer);
    
    // Update platform stats
    await this.updatePlatformStats({
      totalLoanRequests: this.platformStats.totalLoanRequests + 1,
    });
    
    return offer;
  }

  async updateLoanOfferStatus(id: string, status: string): Promise<LoanOffer | undefined> {
    const offer = this.loanOffers.get(id);
    if (offer) {
      offer.status = status;
      this.loanOffers.set(id, offer);
      
      if (status === "filled") {
        await this.updatePlatformStats({
          activeLoans: this.platformStats.activeLoans + 1,
          totalUsdtLent: (parseFloat(this.platformStats.totalUsdtLent || "0") + parseFloat(offer.amount)).toString(),
        });
      }
    }
    return offer;
  }

  async getLoanRequests(): Promise<LoanRequest[]> {
    return Array.from(this.loanRequests.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getLoanRequest(id: string): Promise<LoanRequest | undefined> {
    return this.loanRequests.get(id);
  }

  async createLoanRequest(insertRequest: InsertLoanRequest): Promise<LoanRequest> {
    const id = randomUUID();
    const request: LoanRequest = { 
      ...insertRequest, 
      id,
      createdAt: new Date(),
    };
    this.loanRequests.set(id, request);
    return request;
  }

  async getBorrowPositions(borrowerId?: string): Promise<BorrowPosition[]> {
    let positions = Array.from(this.borrowPositions.values());
    if (borrowerId) {
      positions = positions.filter(p => p.borrowerId === borrowerId);
    }
    return positions.sort((a, b) => 
      new Date(b.startDate!).getTime() - new Date(a.startDate!).getTime()
    );
  }

  async createBorrowPosition(insertPosition: InsertBorrowPosition): Promise<BorrowPosition> {
    const id = randomUUID();
    const position: BorrowPosition = { 
      ...insertPosition, 
      id,
      startDate: new Date(),
      dueDate: new Date(Date.now() + insertPosition.duration * 24 * 60 * 60 * 1000),
    };
    this.borrowPositions.set(id, position);
    return position;
  }

  async getPlatformStats(): Promise<PlatformStats> {
    return this.platformStats;
  }

  async updatePlatformStats(updates: Partial<PlatformStats>): Promise<PlatformStats> {
    this.platformStats = { 
      ...this.platformStats, 
      ...updates, 
      updatedAt: new Date() 
    };
    return this.platformStats;
  }
}

export const storage = new MemStorage();
