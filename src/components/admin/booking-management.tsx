/**
 * BookingManagement Component
 * 
 * Manages customer bookings from the admin side.
 * Shows pending bookings and allows auto-assignment to available lockers.
 * 
 * Features:
 * - Today's check-ins (bookings starting today)
 * - Pending bookings that need locker assignment
 * - Auto-assign functionality to match booking size with available lockers
 * - Real-time updates when assignments are made
 * 
 * Technologies:
 * - date-fns for date comparisons and formatting
 * - Supabase queries with location joins
 * - Auto-refresh functionality
 */

"use client"

import { useState, useEffect } from "react"
import { format, isToday, isBefore, isAfter } from "date-fns"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase, type Booking, type Locker } from "@/lib/supabase"

interface BookingManagementProps {
  locationId: string                                         // Which location to show bookings for
  lockers: Locker[]                                         // Available lockers at this location
  onLockerAssign: (lockerId: string, booking: Booking) => void // Callback when auto-assign is clicked
}

export function BookingManagement({ locationId, lockers, onLockerAssign }: BookingManagementProps) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load bookings for the selected location
  useEffect(() => {
    if (locationId) {
      loadBookings()
    }
  }, [locationId])

  const loadBookings = async () => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          location:locations(name, city)
        `)
        .eq('location_id', locationId)
        .in('status', ['pending', 'confirmed'])
        .order('start_date', { ascending: true })

      if (!error && data) {
        setBookings(data)
      }
    } catch (error) {
      console.error('Error loading bookings:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Update booking status
  const updateBookingStatus = async (bookingId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: newStatus })
        .eq('id', bookingId)

      if (!error) {
        loadBookings() // Refresh the list
      }
    } catch (error) {
      console.error('Error updating booking:', error)
    }
  }

  // Smart assignment: find available locker of right size
  const assignSmartLocker = (booking: Booking) => {
    const availableLocker = lockers.find(
      l => l.status === 'available' && l.size === booking.size
    )
    
    if (availableLocker) {
      onLockerAssign(availableLocker.id, booking)
      updateBookingStatus(booking.id, 'confirmed')
    } else {
      alert(`No available ${booking.size} lockers at this location`)
    }
  }

  // Categorize bookings
  const todayCheckIns = bookings.filter(b => 
    isToday(new Date(b.start_date)) && b.status === 'confirmed'
  )
  const pendingBookings = bookings.filter(b => b.status === 'pending')
  const activeBookings = bookings.filter(b => {
    const now = new Date()
    const start = new Date(b.start_date)
    const end = new Date(b.end_date)
    return b.status === 'confirmed' && !isAfter(now, end) && !isBefore(now, start)
  })

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-8">
          <p className="text-center text-gray-500">Loading bookings...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      
      {/* Today's Check-ins */}
      {todayCheckIns.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-green-700">
              📅 Today's Check-ins ({todayCheckIns.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {todayCheckIns.map((booking) => (
              <div key={booking.id} className="flex justify-between items-center p-2 bg-green-50 rounded">
                <div>
                  <span className="font-medium">{booking.user_email || 'Guest'}</span>
                  <span className="text-sm text-gray-600 ml-2">({booking.size})</span>
                </div>
                <span className="text-xs text-green-600">Confirmed</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Pending Bookings Need Action */}
      {pendingBookings.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-orange-700">
              ⏳ Pending Bookings ({pendingBookings.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingBookings.map((booking) => (
              <div key={booking.id} className="border rounded p-3 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium">{booking.user_email || 'Guest'}</div>
                    <div className="text-sm text-gray-600">
                      {format(new Date(booking.start_date), "MMM dd")} - {format(new Date(booking.end_date), "MMM dd")}
                    </div>
                    <div className="text-sm text-gray-500">Size: {booking.size}</div>
                  </div>
                  <div className="space-x-2">
                    <Button
                      onClick={() => assignSmartLocker(booking)}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Auto-Assign
                    </Button>
                    <Button
                      onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                      size="sm"
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-gray-700">
            📊 Booking Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div>
              <div className="text-lg font-bold text-blue-600">{activeBookings.length}</div>
              <div className="text-gray-600">Active</div>
            </div>
            <div>
              <div className="text-lg font-bold text-orange-600">{pendingBookings.length}</div>
              <div className="text-gray-600">Pending</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-600">{todayCheckIns.length}</div>
              <div className="text-gray-600">Today</div>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  )
}
