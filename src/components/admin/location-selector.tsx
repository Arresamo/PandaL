/**
 * LocationSelector Component
 * 
 * A simple dropdown to select which location to view lockers for.
 * This component only handles location selection - nothing else!
 * 
 * Features:
 * - Dropdown list of all locations
 * - Shows location name and city
 * - Calls parent function when selection changes
 * - Clean and focused
 */

"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { type Location } from "@/lib/supabase"

// What this component needs from its parent
interface LocationSelectorProps {
  locations: Location[]                           // List of all locations
  selectedLocationId: string                     // Currently selected location ID
  onLocationChange: (locationId: string) => void // Function to call when selection changes
}

export function LocationSelector({ 
  locations, 
  selectedLocationId, 
  onLocationChange 
}: LocationSelectorProps) {
  
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Location:
      </label>
      <Select value={selectedLocationId} onValueChange={onLocationChange}>
        <SelectTrigger className="w-full max-w-md">
          <SelectValue placeholder="Select location..." />
        </SelectTrigger>
        <SelectContent>
          {locations.map((location) => (
            <SelectItem key={location.id} value={location.id}>
              {location.name} - {location.city}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
