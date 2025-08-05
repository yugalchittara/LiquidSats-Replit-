import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const loanOffers = pgTable("loan_offers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  borrowerId: text("borrower_id").notNull(),
  collateralToken: text("collateral_token").notNull().default("BTC"),
  loanToken: text("loan_token").notNull().default("USDT"),
  ltvRatio: decimal("ltv_ratio", { precision: 5, scale: 2 }).notNull(),
  amount: decimal("amount", { precision: 18, scale: 2 }).notNull(),
  duration: integer("duration").notNull(), // in days
  apr: decimal("apr", { precision: 5, scale: 2 }).notNull(),
  status: text("status").notNull().default("active"), // active, pending, filled, cancelled
  collateralAmount: decimal("collateral_amount", { precision: 18, scale: 8 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const loanRequests = pgTable("loan_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  borrowerId: text("borrower_id").notNull(),
  collateralToken: text("collateral_token").notNull().default("BTC"),
  loanToken: text("loan_token").notNull().default("USDT"),
  ltvRatio: decimal("ltv_ratio", { precision: 5, scale: 2 }).notNull(),
  amount: decimal("amount", { precision: 18, scale: 2 }).notNull(),
  duration: integer("duration").notNull(),
  apr: decimal("apr", { precision: 5, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"),
  collateralAmount: decimal("collateral_amount", { precision: 18, scale: 8 }),
  liquidationThreshold: decimal("liquidation_threshold", { precision: 5, scale: 2 }).default("85.00"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const borrowPositions = pgTable("borrow_positions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  borrowerId: text("borrower_id").notNull(),
  lenderId: text("lender_id").notNull(),
  loanOfferId: varchar("loan_offer_id").references(() => loanOffers.id),
  collateralToken: text("collateral_token").notNull().default("BTC"),
  loanToken: text("loan_token").notNull().default("USDT"),
  ltvRatio: decimal("ltv_ratio", { precision: 5, scale: 2 }).notNull(),
  amount: decimal("amount", { precision: 18, scale: 2 }).notNull(),
  duration: integer("duration").notNull(),
  apr: decimal("apr", { precision: 5, scale: 2 }).notNull(),
  status: text("status").notNull().default("active"), // active, repaid, liquidated
  collateralAmount: decimal("collateral_amount", { precision: 18, scale: 8 }),
  liquidationThreshold: decimal("liquidation_threshold", { precision: 5, scale: 2 }),
  startDate: timestamp("start_date").defaultNow(),
  dueDate: timestamp("due_date"),
});

export const platformStats = pgTable("platform_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  totalUsdtLent: decimal("total_usdt_lent", { precision: 18, scale: 2 }).default("0"),
  activeLoans: integer("active_loans").default(0),
  totalLoanRequests: integer("total_loan_requests").default(0),
  weeklyGrowth: decimal("weekly_growth", { precision: 18, scale: 2 }).default("0"),
  fillRate: decimal("fill_rate", { precision: 5, scale: 2 }).default("0"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertLoanOfferSchema = createInsertSchema(loanOffers).omit({
  id: true,
  createdAt: true,
});

export const insertLoanRequestSchema = createInsertSchema(loanRequests).omit({
  id: true,
  createdAt: true,
});

export const insertBorrowPositionSchema = createInsertSchema(borrowPositions).omit({
  id: true,
  startDate: true,
});

export type LoanOffer = typeof loanOffers.$inferSelect;
export type InsertLoanOffer = z.infer<typeof insertLoanOfferSchema>;
export type LoanRequest = typeof loanRequests.$inferSelect;
export type InsertLoanRequest = z.infer<typeof insertLoanRequestSchema>;
export type BorrowPosition = typeof borrowPositions.$inferSelect;
export type InsertBorrowPosition = z.infer<typeof insertBorrowPositionSchema>;
export type PlatformStats = typeof platformStats.$inferSelect;
