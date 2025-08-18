/**
 * LockerStatusGrid Component
 * 
 * Displays lockers in a structured grid organized by size.
 * Each locker is clickable to toggle between available/occupied status.
 * 
 * Features:
 * - Organized by locker size (Small, Medium, Large)
 * - Color-coded status (green=available, blue=occupied)
 * - Click to toggle status
 * - Shows user email for occupied lockers
 * - Responsive grid layout
 * - Hover effects for better UX
 */

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type Locker } from "@/lib/supabase"

interface LockerStatusGridProps {
  lockers: Locker[]                           // List of lockers to display
  onLockerClick?: (locker: Locker) => void   // Callback when locker is clicked
}

// Individual Locker Button Component
function LockerButton({ 
  locker, 
  styling, 
  onLockerClick 
}: { 
  locker: Locker
  styling: string
  onLockerClick?: (locker: Locker) => void 
}) {
  return (
    <button
      onClick={() => onLockerClick?.(locker)}
      className={`
        ${styling}
        p-4 rounded-lg font-medium text-sm
        transition-all duration-200
        flex flex-col items-start justify-between
        hover:scale-105 hover:shadow-md
        min-h-[80px]
      `}
      title={`${locker.id} - ${locker.status} - Click to ${locker.status === 'available' ? 'occupy' : 'free'}`}
    >
      <div className="w-full">
        <div className="text-left">
          <div className="font-bold text-base">
            {locker.id.replace('_', ' ').toUpperCase()}
          </div>
          <div className="text-xs opacity-90 mt-1 capitalize">
            {locker.status}
          </div>
        </div>
        
        {locker.occupied_by && (
          <div className="text-xs opacity-80 mt-2 truncate w-full">
            {locker.occupied_by}
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-1 mt-2">
        <div className={`w-2 h-2 rounded-full ${
          locker.status === 'available' ? 'bg-white bg-opacity-60' : 'bg-white bg-opacity-40'
        }`}></div>
        <div className="text-xs opacity-90">
          {locker.status === 'available' ? 'Ready' : 'In Use'}
        </div>
      </div>
    </button>
  )
}

export function LockerStatusGrid({ lockers, onLockerClick }: LockerStatusGridProps) {
  
  // Get the styling for each locker status
  const getLockerStyling = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500 hover:bg-green-600 text-white'
      case 'occupied':
        return 'bg-orange-500 hover:bg-orange-600 text-white'
      default:
        return 'bg-gray-400 hover:bg-gray-500 text-white'
    }
  }

  // Sort lockers by size then by ID for consistent display
  const sortedLockers = [...lockers].sort((a, b) => {
    // First sort by size: small -> medium -> large
    const sizeOrder = { small: 1, medium: 2, large: 3 }
    const sizeCompare = sizeOrder[a.size] - sizeOrder[b.size]
    if (sizeCompare !== 0) return sizeCompare
    
    // Then sort by ID
    return a.id.localeCompare(b.id)
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">
          Lockers - Click to toggle status
        </CardTitle>
      </CardHeader>
      <CardContent>
        
        {/* Structured Grid by Size */}
        <div className="space-y-6">
          
          {/* Small Lockers Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
              Small Lockers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {sortedLockers.filter(l => l.size === 'small').map((locker) => {
                const styling = getLockerStyling(locker.status)
                return (
                  <LockerButton key={locker.id} locker={locker} styling={styling} onLockerClick={onLockerClick} />
                )
              })}
            </div>
          </div>

          {/* Medium Lockers Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
              Medium Lockers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {sortedLockers.filter(l => l.size === 'medium').map((locker) => {
                const styling = getLockerStyling(locker.status)
                return (
                  <LockerButton key={locker.id} locker={locker} styling={styling} onLockerClick={onLockerClick} />
                )
              })}
            </div>
          </div>

          {/* Large Lockers Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
              Large Lockers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {sortedLockers.filter(l => l.size === 'large').map((locker) => {
                const styling = getLockerStyling(locker.status)
                return (
                  <LockerButton key={locker.id} locker={locker} styling={styling} onLockerClick={onLockerClick} />
                )
              })}
            </div>
          </div>

        </div>

        {/* Enhanced Legend */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span className="text-gray-700 font-medium">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded"></div>
                <span className="text-gray-700 font-medium">Occupied</span>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              Click any locker to toggle status
            </div>
          </div>
        </div>
        
      </CardContent>
    </Card>
  )
}
