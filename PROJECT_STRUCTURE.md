
## 🏗️ Main Project Structure

```
panda-locker/
├── 📄 README.md                    # Project documentation
├── 📄 package.json                 # Dependencies and scripts
├── 📄 .env.local                   # Supabase credentials (not in git)
├── 📄 tsconfig.json               # TypeScript configuration
├── 📄 tailwind.config.ts          # Tailwind CSS setup
├── 📄 components.json             # shadcn/ui configuration
├── 📄 next.config.ts              # Next.js configuration
│
├── 📁 src/                        # All source code
│   ├── 📁 app/                    # Next.js App Router pages
│   │   ├── 📄 layout.tsx          # Root layout
│   │   ├── 📄 page.tsx            # Customer homepage (/)
│   │   ├── 📄 globals.css         # Global styles
│   │   └── 📁 admin/
│   │       └── 📄 page.tsx        # Admin dashboard (/admin)
│   │
│   ├── 📁 components/             # React components
│   │   ├── 📄 booking-form.tsx    # Customer booking form
│   │   ├── 📄 bookings-list.tsx   # Customer bookings display
│   │   ├── 📁 admin/              # Admin-only components
│   │   │   ├── 📄 admin-dashboard.tsx      # Main admin logic
│   │   │   ├── 📄 location-selector.tsx    # Location dropdown
│   │   │   ├── 📄 locker-stats.tsx         # Stats display
│   │   │   ├── 📄 locker-status-grid.tsx   # Locker grid
│   │   │   └── 📄 booking-management.tsx   # Booking admin
│   │   └── 📁 ui/                 # shadcn/ui components
│   │       ├── 📄 button.tsx      # Reusable button
│   │       ├── 📄 card.tsx        # Reusable card
│   │       ├── 📄 calendar.tsx    # Date picker
│   │       ├── 📄 select.tsx      # Dropdown component
│   │       └── ... (other UI)
│   │
│   └── 📁 lib/                    # Utilities and configuration
│       ├── 📄 supabase.ts         # Database client + types
│       └── 📄 utils.ts            # Helper functions
│
└── 📁 public/                     # Static assets
    └── 📄 favicon.ico             # Website icon
```

## 🎯 Key Files Explained

### **📄 Customer Side (3 main files)**

| File | Purpose | Technologies |
|------|---------|-------------|
| `src/app/page.tsx` | Main customer page | Next.js, React state |
| `src/components/booking-form.tsx` | Create new bookings | shadcn/ui, Supabase |
| `src/components/bookings-list.tsx` | View all bookings | Real-time updates |

### **📄 Admin Side (5 focused components)**

| File | Purpose | Key Features |
|------|---------|-------------|
| `src/app/admin/page.tsx` | Admin entry point | Clean layout |
| `src/components/admin/admin-dashboard.tsx` | Main admin logic | Orchestrates all admin features |
| `src/components/admin/location-selector.tsx` | Choose location | Simple dropdown |
| `src/components/admin/locker-stats.tsx` | Show statistics | Available/Occupied counts |
| `src/components/admin/locker-status-grid.tsx` | Visual locker grid | Click to toggle status |
| `src/components/admin/booking-management.tsx` | Manage bookings | Auto-assign to lockers |

### **📄 Configuration (2 essential files)**

| File | Purpose | What It Does |
|------|---------|-------------|
| `src/lib/supabase.ts` | Database setup | Client + TypeScript types |
| `package.json` | Dependencies | All the libraries we use |

## 📊 Database Schema (3 Tables)

```sql
LOCATIONS (cities)           BOOKINGS (customer orders)      LOCKERS (physical units)
├── id                      ├── id                          ├── id  
├── name                    ├── start_date                  ├── location_id
├── city                    ├── end_date                    ├── status
└── created_at              ├── location_id                 ├── occupied_by
                           ├── size                        ├── occupied_since
                           ├── status                      ├── size
                           ├── user_email                  ├── created_at
                           ├── created_at                  └── updated_at
                           └── updated_at
```

## 🚀 Technologies Used

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | Next.js 15 | React with App Router |
| **Language** | TypeScript | Type safety |
| **Styling** | Tailwind CSS | Utility-first CSS |
| **UI Components** | shadcn/ui | Pre-built components |
| **Database** | Supabase | PostgreSQL + APIs |
| **Date Handling** | date-fns | Date formatting |
| **Icons** | Lucide React | Clean icons |

