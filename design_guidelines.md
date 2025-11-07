# Design Guidelines: E-Commerce Order Pipeline Dashboard

## Design Approach
**System Selected:** Modern dashboard design inspired by Linear, Vercel, and Stripe admin interfaces  
**Rationale:** Utility-focused application prioritizing data clarity, real-time monitoring efficiency, and professional enterprise aesthetics. Information density and functional hierarchy are paramount.

## Core Design Principles
1. **Data Clarity First:** Every UI element serves the purpose of displaying, monitoring, or controlling order pipeline data
2. **Real-time Focus:** Visual indicators clearly communicate live system status and event flows
3. **Hierarchical Information:** Critical metrics prominently displayed, detailed logs accessible but not overwhelming
4. **Professional Precision:** Clean, technical aesthetic appropriate for internal tooling and monitoring

---

## Typography

**Font Family:** Inter (via Google Fonts CDN)

**Hierarchy:**
- Dashboard Title/Headers: `text-2xl font-semibold`
- Section Headers: `text-lg font-medium`
- Card Titles/Labels: `text-sm font-medium uppercase tracking-wide`
- Body Text/Data: `text-base font-normal`
- Metrics/Numbers: `text-3xl font-bold tabular-nums`
- Timestamps/Metadata: `text-xs font-normal`
- Event Log Entries: `text-sm font-mono`

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 8, 12, 16**
- Component padding: `p-4` or `p-6`
- Section gaps: `gap-8`
- Card spacing: `space-y-4`
- Grid gaps: `gap-6`

**Dashboard Structure:**
- Sidebar Navigation: Fixed left, `w-64`, full height
- Main Content Area: `flex-1`, `p-8`, scrollable
- Top Bar: Optional metrics summary strip `h-16`

**Grid Layouts:**
- Service Status Cards: `grid grid-cols-1 md:grid-cols-3 gap-6`
- Order Cards: `grid grid-cols-1 lg:grid-cols-2 gap-6`
- Metrics Dashboard: `grid grid-cols-2 md:grid-cols-4 gap-4`

---

## Component Library

### Navigation
**Sidebar:**
- Logo/brand at top with `h-12` height
- Navigation links in vertical stack with `space-y-2`
- Active state with subtle background treatment
- Icons from Heroicons (outline style) with `h-5 w-5`

### Data Display Components

**Stat Cards:**
- Container: `rounded-lg border p-6`
- Layout: Label top, large number center, trend indicator bottom
- Number display: `text-3xl font-bold tabular-nums`
- Trend: Small arrow icon + percentage in `text-sm`

**Service Status Indicators:**
- Card format: `rounded-lg border p-4`
- Status badge: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium`
- Include: Service name, status badge, last check timestamp, response time metric

**Order Cards:**
- Container: `rounded-lg border p-6 space-y-4`
- Header: Order ID + timestamp row
- Status Pipeline: Horizontal progress indicator showing stages (submitted → inventory → payment → fulfilled)
- Details: Grid of key-value pairs `grid grid-cols-2 gap-3`
- Actions: Button group at bottom

**Event Log Viewer:**
- Container: `rounded-lg border overflow-hidden`
- Header: `px-4 py-3 border-b` with title and filters
- Log entries: `max-h-96 overflow-y-auto`
- Each entry: `px-4 py-3 border-b font-mono text-sm` with timestamp, service, event type, and message
- Alternating subtle background for readability

### Forms

**Order Creation Form:**
- Container: `max-w-2xl rounded-lg border p-8`
- Input fields: `rounded-md border px-3 py-2 text-sm focus:ring-2`
- Labels: `text-sm font-medium mb-2`
- Field spacing: `space-y-6`
- Submit button: Primary CTA style

### Interactive Elements

**Buttons:**
- Primary: `px-4 py-2 rounded-md text-sm font-medium`
- Secondary: `px-4 py-2 rounded-md border text-sm font-medium`
- Icon buttons: `p-2 rounded-md`

**Status Badges:**
- Pill shape: `rounded-full px-3 py-1 text-xs font-medium`
- Variants: Success, Warning, Error, Info, Pending

**Progress Indicators:**
- Horizontal stepper showing order pipeline stages
- Completed stages: Filled circle with checkmark
- Current stage: Outlined circle with pulse animation
- Pending stages: Outlined circle

---

## Page Layout Specifications

### Main Dashboard View
- **Top Metrics Bar:** 4-column grid of stat cards (total orders, pending, completed, failed)
- **Service Status Section:** 3-column grid showing health of Order Service, Inventory Service, Notification Service
- **Recent Orders:** 2-column grid or table of latest orders with quick status view
- **Live Event Feed:** Fixed sidebar on right (optional) or accordion section showing real-time event stream

### Order Detail Modal/Page
- Order header with ID and status
- Timeline visualization of order progression
- Event history table
- Related service call details
- Action buttons (retry, cancel, etc.)

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Stack all grids to single column
- Tablet (md:): 2-column grids for most components
- Desktop (lg:): Full multi-column layouts

**Sidebar:** Collapse to icon-only on mobile with hamburger menu

---

## Accessibility & Interaction

- All interactive elements have clear focus states with `focus:ring-2`
- Status indicators include both color and icon for color-blind users
- Keyboard navigation support for all actions
- ARIA labels on icon-only buttons
- Loading states for async operations with subtle spinner

---

## Animation Strategy

**Minimal, purposeful animations only:**
- Real-time updates: Subtle fade-in for new event log entries
- Status changes: Brief highlight pulse on state transition
- Loading states: Simple spinner, no elaborate skeletons
- No page transitions or decorative animations

---

## Images
**No hero images** - This is a functional dashboard. If product/brand imagery is needed, use in:
- Empty states (when no orders exist): Centered illustration with helpful text
- Logo in sidebar navigation