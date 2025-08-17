// Supabase Database Connection
// This file sets up our connection to the Supabase PostgreSQL database

import { createClient } from '@supabase/supabase-js'

// Get credentials from environment variables (.env.local file)
// These are your Supabase project URL and public API key
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Create and export the Supabase client
// This is what we use throughout the app to talk to the database
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// TypeScript Types for Database Tables
// These define the structure of our data for type safety

export interface Location {
  id: string                    // Unique identifier (UUID)
  name: string                 // Location name (e.g., "Downtown Mall")
  city: string                 // City name (e.g., "New York")
  created_at: string           // When this location was added
}

export interface Booking {
  id: string                   // Unique identifier (UUID)
  start_date: string           // Booking start date (YYYY-MM-DD)
  end_date: string             // Booking end date (YYYY-MM-DD)
  location_id: string          // Which location (references locations.id)
  size: 'small' | 'medium' | 'large'  // Locker size
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'  // Booking status
  user_email?: string          // Optional: user's email
  created_at: string           // When booking was created
  updated_at: string           // When booking was last modified
  location?: Location          // For joined queries (includes location details)
}

// Admin Dashboard - Locker Management
export interface Locker {
  id: string                   // Locker identifier (e.g., "locker_001")
  location_id: string          // Which location (references locations.id)
  status: 'available' | 'occupied' | 'maintenance'  // Current locker status
  occupied_by?: string         // Email of current user (if occupied)
  occupied_since?: string      // When it was occupied (ISO timestamp)
  size: 'small' | 'medium' | 'large'  // Physical locker size
  created_at: string           // When locker was added to system
  updated_at: string           // When locker was last modified
  location?: Location          // For joined queries (includes location details)
}

