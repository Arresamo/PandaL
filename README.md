# 🐼 Panda Locker Management System

A clean, minimal locker management system built with modern web technologies.
**Customer bookings + Admin dashboard in one complete application.**

## ✨ Features

### 👤 Customer Interface
- **Easy Booking**: Select dates, location, and locker size
- **Real-time Updates**: Booking list refreshes automatically
- **Clean UI**: Modern design with shadcn/ui components
- **Responsive**: Works on desktop and mobile

### 🛠️ Admin Dashboard
- **Locker Management**: Visual grid of all lockers by size
- **Booking Management**: Handle pending bookings and assignments
- **Smart Assignment**: Auto-assign available lockers to bookings
- **Real-time Status**: See locker occupancy and user details
- **Location Switching**: Manage multiple locations

## 🚀 Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui (Button, Card, Calendar, Select, etc.)
- **Backend**: Supabase (PostgreSQL database)
- **Styling**: Tailwind CSS with clean, modern design
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 📊 Database Schema

### Locations
- Hamburg Hauptbahnhof
- Lübeck Zentrum

### Lockers (per location)
- 2 Small lockers
- 2 Medium lockers  
- 2 Large lockers

### Bookings
- Pending → Confirmed → Completed workflow
- Linked to locations and locker sizes

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+
- Supabase account

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd panda-locker
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Supabase
1. Create a new Supabase project
2. Copy your project URL and anon key
3. Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set up the database
Run this SQL in your Supabase SQL Editor:

```sql
-- Create locations table
CREATE TABLE locations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  city text NOT NULL,
  created_at timestamp DEFAULT now()
);

-- Create bookings table
CREATE TABLE bookings (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  start_date date NOT NULL,
  end_date date NOT NULL,
  location_id uuid REFERENCES locations(id),
  size text CHECK (size IN ('small', 'medium', 'large')),
  status text CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')) DEFAULT 'pending',
  user_email text,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

-- Create lockers table
CREATE TABLE lockers (
  id text PRIMARY KEY,
  location_id uuid REFERENCES locations(id),
  status text CHECK (status IN ('available', 'occupied')) DEFAULT 'available',
  occupied_by text,
  occupied_since timestamp,
  size text CHECK (size IN ('small', 'medium', 'large')),
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

-- Insert sample data
INSERT INTO locations (name, city) VALUES 
('Hauptbahnhof', 'Hamburg'),
('Zentrum', 'Lübeck');

-- Insert lockers for each location
INSERT INTO lockers (id, location_id, status, size) VALUES 
('small_01', (SELECT id FROM locations WHERE city = 'Hamburg'), 'available', 'small'),
('small_02', (SELECT id FROM locations WHERE city = 'Hamburg'), 'available', 'small'),
('medium_01', (SELECT id FROM locations WHERE city = 'Hamburg'), 'available', 'medium'),
('medium_02', (SELECT id FROM locations WHERE city = 'Hamburg'), 'available', 'medium'),
('large_01', (SELECT id FROM locations WHERE city = 'Hamburg'), 'available', 'large'),
('large_02', (SELECT id FROM locations WHERE city = 'Hamburg'), 'available', 'large');

-- Repeat for Lübeck...
```

### 5. Run the development server
```bash
npm run dev
```

Visit:
- **Customer Interface**: `http://localhost:3000`
- **Admin Dashboard**: `http://localhost:3000/admin`

## 🎯 Usage

### For Customers:
1. Select dates and location
2. Choose locker size
3. Create booking (status: pending)
4. Wait for admin confirmation

### For Admins:
1. Switch between locations
2. View pending bookings
3. Click "Auto-Assign" to assign available lockers
4. Toggle locker status by clicking locker buttons

## 🎨 Design Philosophy

- **Clean & Minimal**: Focus on functionality over flashy features
- **User-Friendly**: Intuitive interfaces for both customers and admins
- **Real-time**: Automatic updates and live status changes
- **Professional**: Modern, business-ready appearance
- **Responsive**: Works seamlessly on all devices

## 📝 Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── page.tsx           # Customer interface
│   └── admin/page.tsx     # Admin dashboard
├── components/
│   ├── booking-form.tsx   # Customer booking form
│   ├── bookings-list.tsx  # Customer bookings display
│   ├── admin/             # Admin components
│   │   ├── admin-dashboard.tsx
│   │   ├── locker-status-grid.tsx
│   │   ├── booking-management.tsx
│   │   └── location-selector.tsx
│   └── ui/                # shadcn/ui components
└── lib/
    └── supabase.ts        # Database connection & types
```

## 🚀 Deployment

This project can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Railway**
- Any Node.js hosting platform

Make sure to add your environment variables to your hosting platform!

---

Built with ❤️ using modern web technologies