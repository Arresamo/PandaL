/**
 * AdminDashboard Component
 * 
 * The main admin interface that combines all the smaller components.
 * This component handles:
 * - Loading data from database
 * - Managing state (selected location, lockers list)
 * - Coordinating between child components
 * 
 * It's much cleaner now because each piece has its own component!
 */

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase, type Locker, type Location } from "@/lib/supabase"

// Import our clean, focused components
import { LocationSelector } from "./location-selector"
import { LockerStatusGrid } from "./locker-status-grid"
import { LockerStats } from "./locker-stats"
import { BookingManagement } from "./booking-management"

export function AdminDashboard() {
  
  // ===== STATE MANAGEMENT =====
  const [locations, setLocations] = useState<Location[]>([])     // All available locations
  const [lockers, setLockers] = useState<Locker[]>([])          // Lockers at selected location
  const [selectedLocationId, setSelectedLocationId] = useState<string>("")  // Currently selected location
  const [isLoadingLockers, setIsLoadingLockers] = useState(false)  // Loading state for lockers

  // ===== LOAD LOCATIONS (runs once when component mounts) =====
  useEffect(() => {
    loadLocations()
  }, [])

  // ===== LOAD LOCKERS (runs when location changes) =====
  useEffect(() => {
    if (selectedLocationId) {
      loadLockers()
    }
  }, [selectedLocationId])

  // ===== DATABASE FUNCTIONS =====
  
  /**
   * Load all locations from database
   */
  const loadLocations = async () => {
    try {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .order('name')
      
      if (!error && data) {
        setLocations(data)
        // Auto-select first location
        if (data.length > 0) {
          setSelectedLocationId(data[0].id)
        }
      }
    } catch (error) {
      console.error('Error loading locations:', error)
    }
  }

  /**
   * Load lockers for the selected location
   */
  const loadLockers = async () => {
    if (!selectedLocationId) return
    
    setIsLoadingLockers(true)
    try {
      const { data, error } = await supabase
        .from('lockers')
        .select(`
          *,
          location:locations(name, city)
        `)
        .eq('location_id', selectedLocationId)
        .order('id')

      if (!error && data) {
        setLockers(data)
      }
    } catch (error) {
      console.error('Error loading lockers:', error)
    } finally {
      setIsLoadingLockers(false)
    }
  }

  /**
   * Update a locker's status
   */
  const handleStatusChange = async (lockerId: string, newStatus: 'available' | 'occupied') => {
    try {
      // Prepare update data
      const updateData: any = { status: newStatus }
      
      // Clear occupancy info if making available
      if (newStatus === 'available') {
        updateData.occupied_by = null
        updateData.occupied_since = null
      } 
      // Set occupancy info if marking as occupied
      else if (newStatus === 'occupied') {
        updateData.occupied_by = 'admin@pandalocker.com'
        updateData.occupied_since = new Date().toISOString()
      }

      // Update in database
      const { error } = await supabase
        .from('lockers')
        .update(updateData)
        .eq('id', lockerId)

      if (!error) {
        // Refresh the locker list
        loadLockers()
        alert(`✅ Locker ${lockerId} status updated to ${newStatus}`)
      } else {
        alert(`❌ Error updating locker: ${error.message}`)
      }
    } catch (error) {
      console.error('Error updating locker:', error)
      alert('❌ Error updating locker status')
    }
  }

  /**
   * Assign a locker to a booking
   */
  const handleLockerAssign = async (lockerId: string, booking: any) => {
    try {
      // Update locker with booking info
      const { error } = await supabase
        .from('lockers')
        .update({ 
          status: 'occupied',
          occupied_by: booking.user_email || booking.id,
          occupied_since: new Date().toISOString()
        })
        .eq('id', lockerId)

      if (!error) {
        loadLockers()
        alert(`✅ Locker ${lockerId} assigned to ${booking.user_email || 'booking'}`)
      }
    } catch (error) {
      console.error('Error assigning locker:', error)
    }
  }

  // ===== HELPER FUNCTIONS =====
  const selectedLocation = locations.find(loc => loc.id === selectedLocationId)

  // ===== RENDER THE UI =====
  return (
    <div className="space-y-6">

      {/* Location Selection */}
      <LocationSelector
        locations={locations}
        selectedLocationId={selectedLocationId}
        onLocationChange={setSelectedLocationId}
      />

      {selectedLocationId && (
        <div className="grid lg:grid-cols-2 gap-6">
          
          {/* Left Column - Locker Management */}
          <div className="space-y-6">
            {/* Quick Stats */}
            {lockers.length > 0 && (
              <LockerStats
                lockers={lockers}
                locationName={selectedLocation?.name}
              />
            )}

            {/* Locker Grid */}
            {lockers.length > 0 && (
              <LockerStatusGrid
                lockers={lockers}
                onLockerClick={(locker) => {
                  const newStatus = locker.status === 'available' ? 'occupied' : 'available'
                  handleStatusChange(locker.id, newStatus)
                }}
              />
            )}
          </div>

          {/* Right Column - Booking Management */}
          <div className="space-y-6">
            <BookingManagement
              locationId={selectedLocationId}
              lockers={lockers}
              onLockerAssign={handleLockerAssign}
            />
          </div>

        </div>
      )}

    </div>
  )
}
