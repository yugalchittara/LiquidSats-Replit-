# Overview

LiquidSats is a Bitcoin-backed DeFi lending platform that enables users to earn returns by lending USDT secured by Bitcoin collateral. The platform facilitates peer-to-peer lending with transparent LTV (Loan-to-Value) ratios, competitive APR rates, and automated liquidation mechanisms. The application provides both earning opportunities for lenders and borrowing capabilities for users who want to leverage their Bitcoin holdings.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client is built with React 18 using TypeScript and Vite as the build tool. The application follows a modern component-based architecture with:

- **UI Framework**: Radix UI primitives with shadcn/ui components for consistent, accessible design
- **Styling**: Tailwind CSS with custom color variables for the LiquidSats brand theme
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
The server is built with Express.js and follows a RESTful API design:

- **Runtime**: Node.js with TypeScript and ES modules
- **API Layer**: Express.js with middleware for logging, JSON parsing, and error handling
- **Data Layer**: Currently using in-memory storage with an interface-based design for easy database migration
- **Development**: Hot module replacement with Vite integration for seamless development experience

## Database Design
The schema is defined using Drizzle ORM with PostgreSQL dialect, featuring three main entities:

- **Loan Offers**: Borrower-created requests for USDT loans with Bitcoin collateral
- **Loan Requests**: Alternative structure for loan solicitation 
- **Borrow Positions**: Active lending agreements between borrowers and lenders
- **Platform Stats**: Aggregated metrics for dashboard display

Key relationships include loan offers connecting to borrow positions when accepted by lenders.

## Authentication & Security
The application currently uses placeholder user identification but is architected to support:

- Wallet-based authentication for Web3 integration
- Session management with connect-pg-simple for PostgreSQL session storage
- Input validation using Zod schemas shared between client and server

## Data Flow
The application implements a typical client-server pattern:

1. React components use TanStack Query for data fetching
2. API routes handle business logic and data operations
3. Storage layer abstracts database operations with a clean interface
4. Real-time updates achieved through query invalidation after mutations

## Development Workflow
The project uses a monorepo structure with shared TypeScript types and schemas:

- `/client` - React frontend application
- `/server` - Express.js backend API
- `/shared` - Common types, schemas, and utilities
- Hot reloading enabled for both frontend and backend during development

# External Dependencies

## Core Technologies
- **React 18**: Frontend framework with modern hooks and concurrent features
- **TypeScript**: Type safety across the entire application stack
- **Vite**: Fast build tool and development server
- **Express.js**: Web framework for the Node.js backend

## Database & ORM
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL
- **Neon Database**: Serverless PostgreSQL provider (configured for production)
- **PostgreSQL**: Primary database for production deployments

## UI & Styling
- **Radix UI**: Unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel component for UI interactions

## Form & Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Schema validation library for type-safe data validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

## State Management
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **Wouter**: Lightweight routing library for single-page application navigation

## Development Tools
- **Replit Integration**: Custom plugins for Replit development environment
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing tool for Tailwind CSS compilation

## Planned Integrations
The architecture supports future integration of:
- Web3 wallet connections for user authentication
- Bitcoin and USDT blockchain interactions
- Real-time price feeds for liquidation monitoring
- Advanced DeFi protocols for yield optimization