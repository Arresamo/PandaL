/**
 * LockerCard Component
 * 
 * Displays a single locker with its status and action buttons.
 * This is a small, focused component that only handles ONE locker.
 * 
 * Features:
 * - Shows locker ID, size, and current status
 * - Color-coded based on status (green/red/yellow)
 * - Action buttons to change status
 * - Clean, easy to understand
 */

"use client"

import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { type Locker } from "@/lib/supabase"

// What this component needs from its parent
interface LockerCardProps {
  locker: Locker                                    // The locker data to display
  onStatusChange: (lockerId: string, newStatus: string) => void  // Function to call when status changes
}

export function LockerCard({ locker, onStatusChange }: LockerCardProps) {
  
  // Helper function: Get the right styling for this status
  const getStatusStyling = () => {
    switch (locker.status) {
      case 'available': 
        return {
          card: 'bg-white border-green-200 border-2',
          indicator: 'bg-green-500',
          text: 'text-green-700'
        }
      case 'occupied': 
        return {
          card: 'bg-white border-blue-200 border-2',
          indicator: 'bg-blue-500', 
          text: 'text-blue-700'
        }
      default: 
        return {
          card: 'bg-white border-gray-200 border-2',
          indicator: 'bg-gray-400',
          text: 'text-gray-700'
        }
    }
  }

  const styling = getStatusStyling()

  return (
    <div className={`p-6 rounded-xl ${styling.card} hover:shadow-md transition-shadow`}>
      
      {/* Locker Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${styling.indicator}`}></div>
          <h3 className="font-semibold text-lg text-gray-900">
            {locker.id}
          </h3>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600 uppercase tracking-wide">
          {locker.size}
        </span>
      </div>
      
      {/* Status Information */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 uppercase tracking-wide">Status</span>
          <span className={`text-sm font-medium ${styling.text} capitalize`}>
            {locker.status}
          </span>
        </div>
        
        {/* Show user info only if locker is occupied */}
        {locker.occupied_by && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 uppercase tracking-wide">User</span>
            <span className="text-sm text-gray-700">{locker.occupied_by}</span>
          </div>
        )}
        
        {/* Show occupied time only if locker is occupied */}
        {locker.occupied_since && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 uppercase tracking-wide">Since</span>
            <span className="text-sm text-gray-700">
              {format(new Date(locker.occupied_since), 'MMM dd, HH:mm')}
            </span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        
        {/* Show "Make Available" button if NOT already available */}
        {locker.status !== 'available' && (
          <Button
            onClick={() => onStatusChange(locker.id, 'available')}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium"
            size="sm"
          >
            Make Available
          </Button>
        )}
        
        {/* Show "Mark Occupied" button if NOT already occupied */}
        {locker.status !== 'occupied' && (
          <Button
            onClick={() => onStatusChange(locker.id, 'occupied')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium"
            size="sm"
          >
            Mark Occupied
          </Button>
        )}
      </div>
    </div>
  )
}
