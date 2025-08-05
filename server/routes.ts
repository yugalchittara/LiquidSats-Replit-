import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLoanOfferSchema, insertLoanRequestSchema, insertBorrowPositionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get platform statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getPlatformStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch platform stats" });
    }
  });

  // Get all loan offers
  app.get("/api/loan-offers", async (req, res) => {
    try {
      const offers = await storage.getLoanOffers();
      res.json(offers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch loan offers" });
    }
  });

  // Get specific loan offer
  app.get("/api/loan-offers/:id", async (req, res) => {
    try {
      const offer = await storage.getLoanOffer(req.params.id);
      if (!offer) {
        return res.status(404).json({ message: "Loan offer not found" });
      }
      res.json(offer);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch loan offer" });
    }
  });

  // Accept a loan offer
  app.post("/api/loan-offers/:id/accept", async (req, res) => {
    try {
      const { lenderId } = req.body;
      if (!lenderId) {
        return res.status(400).json({ message: "Lender ID is required" });
      }

      const offer = await storage.getLoanOffer(req.params.id);
      if (!offer) {
        return res.status(404).json({ message: "Loan offer not found" });
      }

      if (offer.status !== "active") {
        return res.status(400).json({ message: "Loan offer is not active" });
      }

      // Update offer status to filled
      await storage.updateLoanOfferStatus(req.params.id, "filled");

      // Create borrow position
      const position = await storage.createBorrowPosition({
        borrowerId: offer.borrowerId,
        lenderId,
        loanOfferId: offer.id,
        collateralToken: offer.collateralToken,
        loanToken: offer.loanToken,
        ltvRatio: offer.ltvRatio,
        amount: offer.amount,
        duration: offer.duration,
        apr: offer.apr,
        status: "active",
        collateralAmount: offer.collateralAmount,
        liquidationThreshold: "85.00",
        dueDate: new Date(Date.now() + offer.duration * 24 * 60 * 60 * 1000),
      });

      res.json({ message: "Loan offer accepted successfully", position });
    } catch (error) {
      res.status(500).json({ message: "Failed to accept loan offer" });
    }
  });

  // Get all loan requests
  app.get("/api/loan-requests", async (req, res) => {
    try {
      const requests = await storage.getLoanRequests();
      res.json(requests);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch loan requests" });
    }
  });

  // Create new loan request
  app.post("/api/loan-requests", async (req, res) => {
    try {
      const validatedData = insertLoanRequestSchema.parse(req.body);
      const request = await storage.createLoanRequest(validatedData);
      res.status(201).json(request);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid request data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create loan request" });
    }
  });

  // Get borrow positions
  app.get("/api/borrow-positions", async (req, res) => {
    try {
      const { borrowerId } = req.query;
      const positions = await storage.getBorrowPositions(borrowerId as string);
      res.json(positions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch borrow positions" });
    }
  });

  // Calculate loan details
  app.post("/api/calculate-loan", async (req, res) => {
    try {
      const { amount, ltvRatio, btcPrice = 65000 } = req.body;
      
      if (!amount || !ltvRatio) {
        return res.status(400).json({ message: "Amount and LTV ratio are required" });
      }

      const ltvDecimal = parseFloat(ltvRatio) / 100;
      const collateralValueNeeded = parseFloat(amount) / ltvDecimal;
      const btcCollateralNeeded = collateralValueNeeded / btcPrice;
      const maxBorrowable = parseFloat(amount);
      const liquidationThreshold = 85; // Fixed at 85% for this platform

      res.json({
        maxBorrowable,
        liquidationThreshold,
        btcCollateralNeeded: btcCollateralNeeded.toFixed(8),
        collateralValueNeeded: collateralValueNeeded.toFixed(2),
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to calculate loan details" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
