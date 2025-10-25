# Design Guidelines for ILAAGRI ENTERPRISES ERP System

## Design Approach: Design System Foundation

**Selected System**: Material Design 3 (Material You)
**Justification**: Material Design 3 excels at information-dense enterprise applications with extensive form handling, data tables, and multi-state workflows. Its robust component library, clear hierarchy patterns, and emphasis on usability make it ideal for complex ERP systems requiring consistent interaction patterns across dozens of screens.

**Design Principles**:
- Clarity over decoration - every element serves a functional purpose
- Consistent interaction patterns across all modules
- Information hierarchy through typography and spacing, not color
- Mobile-first responsive behavior for field staff access

---

## Core Design Elements

### A. Typography

**Font Family**: 
- Primary: Roboto (via Google Fonts CDN)
- Monospace: Roboto Mono (for numerical data, invoice numbers, vehicle numbers)

**Hierarchy**:
- Page Headers: text-3xl font-medium (32px)
- Section Headers: text-xl font-medium (24px)
- Card/Module Titles: text-lg font-medium (20px)
- Body Text: text-base font-normal (16px)
- Table Headers: text-sm font-semibold uppercase tracking-wide (14px)
- Table Data/Form Labels: text-sm font-normal (14px)
- Helper Text/Metadata: text-xs (12px)
- Numerical Data: Roboto Mono for consistency in tables and reports

---

### B. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Tight spacing (cards, table cells): p-4, gap-2
- Standard component spacing: p-6, gap-4
- Section separation: py-8, my-12
- Page margins: px-6 md:px-8 lg:px-12

**Grid Structure**:
- Dashboard: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 for KPI cards
- Master Lists: Full-width data tables with responsive scroll
- Form Layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for multi-field forms
- Detail Views: Two-column split (main content 2/3, sidebar 1/3)

**Container Max-widths**:
- Dashboard/List views: max-w-full (use available space)
- Forms: max-w-6xl mx-auto
- Report views: max-w-7xl

---

### C. Component Library

**Navigation**:
- Top Navigation Bar: Fixed header with company logo, global search, user profile, notifications
- Sidebar Navigation: Collapsible left sidebar (collapsed on mobile) with module categories (Masters, Deals, Transactions, Reports, Settings)
- Breadcrumbs: Show current location path on all screens

**Dashboard Components**:
- KPI Cards: Elevated cards with large numerical display, trend indicator, subtle icon
- Quick Action Buttons: Prominent FAB (Floating Action Button) for "New Deal" entry
- Data Visualization: Simple bar charts for monthly volumes, line charts for trends, pie charts for deal type distribution

**Data Tables**:
- Sticky headers with sort indicators
- Row hover states for clarity
- Inline action buttons (Edit, View, Delete) aligned right
- Expandable rows for nested details
- Pagination with page size selector (10/25/50/100 rows)
- Search/filter bar above table with collapsible advanced filters
- Status badges in dedicated columns

**Forms**:
- Grouped fields with clear section headers
- Input fields: Full-width on mobile, appropriate widths on desktop
- Dropdowns with search/autocomplete for master data
- Date pickers with calendar interface
- Unit selector toggles next to quantity fields
- Conditional field visibility based on selections (Deal Type, PO Yes/No)
- Inline validation messages
- Action buttons aligned right (Cancel, Save Draft, Submit)

**Cards**:
- Deal Summary Cards: Elevated with vehicle number prominent, status badge, key metrics
- Transaction Cards: List items with left border indicator for transaction type
- Master Data Cards: Simple elevated cards with edit/delete actions

**Modals & Overlays**:
- Confirmation Dialogs: For delete actions, PDF/Excel generation prompts
- Detail Drawers: Slide-in from right for quick views without navigation
- Full-screen Modals: For GRN entry, rejection tracking workflows

**Status Indicators**:
- Chips/Badges: Pill-shaped with filled backgrounds
  - Pending: Amber
  - Completed: Green
  - Rejected: Red
  - Partial: Blue
- Use consistently across all modules

**Buttons**:
- Primary Actions: Filled buttons with elevation
- Secondary Actions: Outlined buttons
- Tertiary Actions: Text buttons
- Icon Buttons: For table actions, toolbar items

---

### D. Module-Specific Patterns

**Deal Entry Wizard**:
- Stepper component showing progress (Deal Type → PO Selection → Details → Review)
- Clear visual distinction between conditional paths (Direct Deal vs Bill Discounter)
- PO search with preview card showing key PO details before selection
- Summary review screen before final submission

**Master Data Management**:
- List view with search, filters, and "Add New" button
- Inline editing in tables where appropriate
- Edit modal/drawer for complex records
- Bulk action toolbar for multi-select operations

**GRN Management**:
- Dedicated form with vehicle number search
- Quality deduction input with calculation preview
- Mandi Cess checkbox with conditional amount field
- Attachment upload for GRN document image/PDF

**Rejection Tracking**:
- Separate tab view: All Deals | Accepted | Rejected
- Rejection reason prominent in list view
- Marketing team notification badges
- Status change audit trail visible

**Reports & Analytics**:
- Filter panel on left (collapsible)
- Results area: Summary cards at top, detailed table below
- Export toolbar: Individual buttons for PDF, Excel (separate confirmation for each)
- Invoice search: Large search box with autocomplete, results in dedicated detail page

**Party-wise Reports**:
- Party selector dropdown with search
- Tab navigation: Sales | Turnover | Commodity Analysis
- Data tables with subtotals and grand totals
- Chart visualizations alongside tables

---

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px - Stack all columns, collapsible sidebar, simplified tables
- Tablet: 768px - 1024px - Two-column layouts, partial sidebar
- Desktop: > 1024px - Full multi-column layouts, persistent sidebar

**Mobile Optimizations**:
- Bottom navigation bar for primary modules
- Swipeable tabs for sub-sections
- Card-based layouts instead of tables
- Simplified forms with one field per row
- Touch-friendly button sizes (min 44px height)

---

## Color Strategy

Design should use neutral grays for structure with accent colors for status and actions. Specific color values will be defined separately, but structure uses:
- Neutral backgrounds and surfaces for content areas
- Status indicators use semantic meanings (success, warning, error, info)
- Primary actions use brand accent
- Data visualization uses distinct, accessible palette

---

## Accessibility & Interactions

- All form inputs have visible labels and proper ARIA attributes
- Keyboard navigation throughout (Tab order, Enter to submit)
- Focus indicators on all interactive elements
- Sufficient contrast ratios for text and status indicators
- Screen reader friendly table markup with proper headers
- Toast notifications for success/error messages (non-blocking)
- Loading states with skeleton screens for data tables

---

## Key UX Patterns

- Auto-save drafts for deal entry (prevent data loss)
- Confirmation before destructive actions
- Undo option for recent deletions
- Optimistic UI updates with rollback on error
- Inline help tooltips for complex fields
- Recently accessed items quick links
- Favorite/pin functionality for frequently used suppliers/buyers