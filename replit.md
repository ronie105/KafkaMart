# E-Commerce Order Pipeline Dashboard

## Overview

This is a real-time monitoring dashboard for an event-driven e-commerce order processing system built with microservices architecture. The application provides live tracking of orders as they flow through various stages (submission, inventory check, payment, fulfillment) with comprehensive event logging and service health monitoring.

The system demonstrates event-driven architecture patterns using an in-memory event bus, with microservices communicating asynchronously through published events. WebSocket connections enable real-time updates to the dashboard as orders progress through the pipeline.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component System**: Shadcn/ui (New York style) built on Radix UI primitives with Tailwind CSS for styling. The design follows modern dashboard aesthetics inspired by Linear, Vercel, and Stripe admin interfaces, prioritizing data clarity and professional precision.

**State Management**: TanStack Query (React Query) for server state management with minimal client-side state. Real-time updates are handled through WebSocket connections rather than polling.

**Routing**: Wouter for lightweight client-side routing

**Key Design Principles**:
- Data clarity first - every UI element serves order pipeline monitoring
- Real-time focus with visual indicators for live system status
- Hierarchical information display with critical metrics prominent
- Professional, technical aesthetic appropriate for internal tooling

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**Microservices Pattern**: Event-driven architecture with three core services:
- **OrderService**: Handles order creation, validation, and orchestration
- **InventoryService**: Listens for order events, checks availability, publishes confirmation/failure events
- **NotificationService**: Monitors all order events and sends notifications

**Event Bus**: Custom EventEmitter-based message bus (`server/event-bus.ts`) that:
- Publishes events to multiple subscribers
- Stores all events in the database for audit trail
- Supports wildcard subscriptions for monitoring all events
- Enables asynchronous, decoupled service communication

**Real-time Communication**: Socket.IO WebSocket server for pushing live updates to connected clients. Initial data is sent on connection, with subsequent updates broadcast to all clients as events occur.

**Service Initialization**: All microservices initialize on server startup and immediately begin listening for relevant events on the event bus.

### Data Storage

**Database**: PostgreSQL accessed via Neon serverless driver

**ORM**: Drizzle ORM for type-safe database operations

**Schema Design**:
- `orders` table: Tracks order state with current stage and optional failed stage
- `events` table: Audit log of all system events with timestamp, service, event type, message, and severity level
- `inventory` table: Product inventory tracking with quantities

**Fallback Storage**: In-memory storage implementation (`MemStorage`) for development/testing, maintaining the same interface as database storage.

**Stage Progression**: Orders move through stages: submitted → inventory → payment → fulfilled. Failed stages are tracked separately to enable retry logic.

### External Dependencies

**Database**: PostgreSQL (via Neon serverless driver @neondatabase/serverless)

**Third-party UI Libraries**:
- Radix UI primitives for accessible component foundations
- Shadcn/ui component library (New York variant)
- Lucide React for icons
- Inter font from Google Fonts CDN

**Real-time Communication**: Socket.IO for WebSocket connections

**Build Tools**: 
- Vite for frontend bundling with React plugin
- esbuild for server-side bundling
- TypeScript for type checking across the stack

**Session Management**: connect-pg-simple for PostgreSQL-backed sessions (configured but not actively used in current implementation)

**Development Tools**: Replit-specific plugins for error overlay, cartographer, and dev banner in development mode