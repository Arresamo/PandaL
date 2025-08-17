/**
 * LockerGrid Component
 * 
 * Displays all lockers in a nice grid layout.
 * This component handles the layout and passes individual lockers to LockerCard.
 * 
 * Features:
 * - Responsive grid (1 column on mobile, 2-3 on desktop)
 * - Uses LockerCard for each individual locker
 * - Loading and empty states
 * - Clean separation of concerns
 */

"use client"

import { LockerCard } from "./locker-card"
import { type Locker } from "@/lib/supabase"

// What this component needs from its parent
interface LockerGridProps {
  lockers: Locker[]                               // List of lockers to display
  isLoading: boolean                             // Whether we're still loading data
  onStatusChange: (lockerId: string, newStatus: string) => void  // Function to update locker status
}

export function LockerGrid({ lockers, isLoading, onStatusChange }: LockerGridProps) {
  
  // Show loading state
  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">
          Loading lockers...
        </div>
      </div>
    )
  }
  
  // Show empty state if no lockers
  if (lockers.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 space-y-2">
          <p>No lockers found at this location.</p>
          <p className="text-sm">Try selecting a different location.</p>
        </div>
      </div>
    )
  }
  
  // Show the grid of lockers
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {lockers.map((locker) => (
        <LockerCard
          key={locker.id}
          locker={locker}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  )
}
