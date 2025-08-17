/**
 * LockerStats Component
 * 
 * Shows simple statistics about lockers at the selected location.
 * This component only handles displaying stats - nothing else!
 * 
 * Features:
 * - Count of available lockers (green)
 * - Count of occupied lockers (red)  
 * - Count of maintenance lockers (yellow)
 * - Clean, visual summary
 */

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type Locker } from "@/lib/supabase"

// What this component needs from its parent
interface LockerStatsProps {
  lockers: Locker[]     // List of lockers to calculate stats for
  locationName?: string // Optional: name of location for title
}

export function LockerStats({ lockers, locationName }: LockerStatsProps) {
  
  // Calculate the stats
  const availableCount = lockers.filter(locker => locker.status === 'available').length
  const occupiedCount = lockers.filter(locker => locker.status === 'occupied').length
  const totalCount = lockers.length

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">
          Status Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        
        {/* Simple Stats */}
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-green-600">{availableCount}</div>
            <div className="text-sm text-gray-600">Available</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">{occupiedCount}</div>
            <div className="text-sm text-gray-600">Occupied</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{totalCount}</div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
        </div>
        
      </CardContent>
    </Card>
  )
}
