# ILAAGRI ENTERPRISES - Commodity Trading ERP System

## Overview
A comprehensive commodity trading management system for ILAAGRI ENTERPRISES PRIVATE LIMITED. The system manages the complete trading lifecycle from purchase orders through deals, vehicle tracking, GRN management, to payments and receipts.

## Purpose
- Manage commodity trading operations without intermediate warehousing
- Track vehicle-based transactions from supplier godown to buyer godown
- Handle multiple deal types (Direct Deal, Bill Discounter) with PO integration
- Generate comprehensive reports in multiple formats (PDF, Excel, XML, JSON)
- Provide role-based dashboards for Marketing, Accounts, Finance, HR, and Management

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI, Wouter (routing)
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Reports**: jsPDF (PDF), xlsx (Excel)
- **State Management**: TanStack Query (React Query)

## Key Features

### Master Data Management
- Suppliers: Name, location, GST, contact details
- Buyers (Ultimate Buyers): Name, location, contact details
- Locations: Delivery and party locations with state information
- Commodities: Trading items with unit specifications
- Vehicles: Vehicle registration, driver details

### Purchase Order (PO) Management
- Record POs with buyer, commodity, rates, quantities
- Track left quantity (remaining unfulfilled)
- Unit conversion support (kgs, quintals, metric tons)
- Search and filter POs by various criteria
- Link POs to deals for automatic data population

### Deal Management
- Two deal types: Direct Deal and Bill Discounter
- Conditional workflow based on PO availability (Yes/No)
- Automatic transaction creation (Purchase + Sale)
- Bag quantity field before rate columns
- Unit conversion logic for all quantity fields
- Deal number auto-generation
- Status tracking (pending, accepted, rejected, completed)

### GRN (Goods Receipt Note) Management
- Record vehicle arrival confirmation from buyer
- Track: Vehicle number, quantity, date, party name
- Quality deductions tracking
- Mandi Cess payment status and amount
- Link to deal and vehicle

### Rejection Tracking
- Separate page for rejected vs accepted deals
- Marketing team notifications
- Rejection/acceptance remarks
- Status change audit trail
- PDF and Excel export for rejection records

### Transactions
- Purchase Transactions: Supplier-side details
- Sale Transactions: Buyer-side details
- Debit Notes: Purchase adjustments
- Credit Notes: Sales adjustments
- Payments: Outgoing to suppliers
- Receipts: Incoming from buyers

### Reporting & Analytics
- **Invoice Search**: Enter invoice/deal number for complete details
- **Vehicle-wise Reports**: Full cycle view for any vehicle
- **Party-wise Reports**:
  - Sales by party
  - Turnover by party
  - Commodity-wise quantity purchased and sold
- **Export Options**: PDF, Excel, XML, JSON
- **Dashboard KPIs**: Active deals, pending payments/receipts, vehicles in transit

### PDF & Excel Generation
- Separate confirmation prompts for PDF and Excel on deal submission
- Individual "Generate PDF" and "Generate Excel" buttons
- Clear deal summaries with all transaction details
- Professional formatting for business use

## Color Theme
- Primary (Green): #22c55e - Growth and commodity trading
- Accent (Gold/Orange): #f59e0b - Trading and prosperity
- Neutral grays for structure and hierarchy
- Status colors: Green (success), Red (rejected), Amber (pending), Blue (partial)

## User Roles
- Marketing: Create deals, manage POs
- Accounts: Record payments and receipts
- Finance: View reports, monitor cash flow
- HR: Employee and department management
- Management: High-level KPIs and oversight

## Current State
Building Phase 1: Complete data schema and all frontend components with exceptional visual design.

## Architecture Notes
- Schema-first development approach
- Horizontal batching: Complete layers across all features
- PostgreSQL for persistence with comprehensive relations
- React Query for data fetching and caching
- Modular, reusable components following design guidelines
