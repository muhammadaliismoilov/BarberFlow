# Design Guidelines: Barber Shop Management System (Sartaroshxona)

## Design Approach: Material Design System (Productivity-Focused)

**Rationale:** This is a utility-focused business management application requiring efficiency, data clarity, and consistent interaction patterns. Material Design provides excellent support for data-dense interfaces, form-heavy workflows, and dashboard layouts.

**Key Design Principles:**
- Clarity over decoration - prioritize readability and scannability
- Consistent interaction patterns across all CRUD operations
- Visual hierarchy through elevation and spacing, not color
- Instant feedback for all user actions (saves, deletes, updates)

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Background: 220 13% 97% (soft cool white)
- Surface: 0 0% 100% (pure white cards)
- Primary: 210 100% 45% (professional blue for actions)
- Success: 142 71% 45% (for completed/positive stats)
- Warning: 38 92% 50% (for pending/attention needed)
- Danger: 0 84% 60% (for deletions/critical actions)
- Text Primary: 220 13% 15%
- Text Secondary: 220 9% 46%

**Dark Mode:**
- Background: 220 13% 13%
- Surface: 220 13% 18% (elevated cards)
- Primary: 210 100% 55% (slightly brighter for contrast)
- Success: 142 71% 55%
- Warning: 38 92% 60%
- Danger: 0 84% 70%
- Text Primary: 220 13% 95%
- Text Secondary: 220 9% 65%

### B. Typography

**Fonts:** Inter (primary) from Google Fonts
- Headings: 600-700 weight, tight letter-spacing (-0.02em)
- Body: 400-500 weight, relaxed line-height (1.6)
- Numbers/Stats: 600 weight for emphasis, tabular-nums for alignment

**Scale:**
- Dashboard stat numbers: text-4xl (36px)
- Page titles: text-2xl (24px)
- Section headers: text-lg (18px)
- Body/forms: text-base (16px)
- Labels/meta: text-sm (14px)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-6 (24px) for cards
- Section gaps: gap-6 or gap-8 for grids
- Form field spacing: space-y-4
- Page padding: p-6 on mobile, p-8 on desktop

**Grid System:**
- Dashboard stats: 4-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Customer/service tables: Full-width with horizontal scroll
- Forms: Single column max-w-2xl for optimal completion

### D. Component Library

**Dashboard Statistics Cards:**
- Elevated cards (shadow-md) with colored left border (border-l-4)
- Icon in colored circle (bg-opacity-10) top-left
- Large number display with label below
- Subtle hover elevation increase (hover:shadow-lg)

**Navigation Tabs:**
- Horizontal tab bar, full-width on mobile, contained on desktop
- Active tab: border-b-2 with primary color, font-semibold
- Inactive: text-secondary with hover state
- Icon + text for each tab on desktop, icons only on mobile

**Data Tables:**
- Alternating row colors (striped pattern)
- Sticky header on scroll
- Action buttons in rightmost column (icon buttons)
- Row hover state for clarity
- Mobile: Convert to stacked cards

**Forms:**
- Floating labels or top-aligned labels
- Clear validation states (green border for success, red for error)
- Helper text below inputs in smaller, secondary color text
- Action buttons right-aligned (Cancel + Primary action)

**Modals:**
- Centered overlay with backdrop blur
- Max-width: max-w-lg for forms, max-w-2xl for detailed views
- Header with title and close button
- Footer with actions (Cancel left, Primary right)

**Action Buttons:**
- Primary: filled with primary color
- Secondary: outline variant
- Danger: filled with danger color (for deletions)
- Icon buttons: ghost variant for table actions

### E. Feature-Specific Layouts

**Dashboard (Home):**
- Top: 4 stat cards (Kunlik daromad, O'tkazib qarz, Jami mijozlar, Yakunlangan)
- Below: Recent appointments/queue preview
- Side panel (desktop): Quick actions or today's schedule

**Mijozlar (Customer Management):**
- Search bar and "Add Customer" button in header
- Customer table/list with: Name, Phone, Total visits, Last visit, Actions
- Click row to view detailed history
- Add/Edit: Modal with form (Name, Phone, Address, Notes)

**Navbat (Queue Management):**
- Active queue list showing: Customer name, Service, Barber, Time
- Status indicators: Waiting (yellow), In Progress (blue), Completed (green)
- Quick action: "Add to Queue" button
- Real-time updates (consider polling or WebSocket)

**Xizmatlar (Services):**
- Grid of service cards (2-3 columns)
- Each card: Service name, Price, Duration
- Edit/Delete actions on hover
- Add service: Modal form

**Hisobot (Reports):**
- Date range selector at top
- Key metrics in stat cards
- Charts: Line chart for daily revenue, bar chart for service popularity
- Downloadable reports section

### F. Accessibility & UX

- All interactive elements min 44x44px touch target
- Clear focus indicators (ring-2 ring-primary)
- Loading states for all async actions (spinners, skeleton screens)
- Toast notifications for success/error feedback (top-right corner)
- Confirm dialogs for destructive actions
- Uzbek language throughout with consistent terminology

### G. Responsive Behavior

**Mobile (< 768px):**
- Navigation tabs convert to bottom nav bar or hamburger menu
- Stat cards stack vertically
- Tables convert to cards
- Forms full-width with increased padding

**Tablet (768px - 1024px):**
- 2-column stat grid
- Side-by-side layouts where appropriate

**Desktop (> 1024px):**
- 4-column stat grid
- Full table layouts
- Optional sidebar for quick actions

---

**No Images Required:** This is a data-driven management interface - no hero images or marketing photography needed. Use icons from Heroicons or Material Icons for visual clarity.