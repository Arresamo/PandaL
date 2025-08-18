/**
 * BookingsList Component
 * 
 * Displays a list of all customer bookings from the database.
 * Includes real-time refresh capabilities and auto-polling.
 * 
 * Features:
 * - Loads bookings from Supabase with location details
 * - Real-time refresh when new bookings are created
 * - Auto-refresh every 10 seconds to catch admin changes
 * - Status indicators with color coding
 * - Responsive card layout
 * 
 * Props:
 * - refreshTrigger: Number that triggers refresh when changed
 */

"use client" // Client component for real-time updates

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { supabase, type Booking } from "@/lib/supabase"

interface BookingsListProps {
  refreshTrigger?: number // When this changes, the list refreshes
}

export function BookingsList({ refreshTrigger }: BookingsListProps) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const loadBookings = async () => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          location:locations(name, city)
        `)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error loading bookings:', error)
      } else {
        setBookings(data || [])
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadBookings()
  }, [])

  // Refresh when trigger changes (from booking creation or admin changes)
  useEffect(() => {
    if (refreshTrigger && refreshTrigger > 0) {
      loadBookings()
    }
  }, [refreshTrigger])

  // Auto-refresh every 10 seconds to catch admin changes
  useEffect(() => {
    const interval = setInterval(() => {
      loadBookings()
    }, 10000) // 10 seconds

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>All Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-gray-500">Loading bookings...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>All Bookings ({bookings.length})</CardTitle>
        <Button onClick={loadBookings} variant="outline" size="sm">
          Refresh
        </Button>
      </CardHeader>
      <CardContent>
        {bookings.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No bookings yet. Create your first booking above!
          </p>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <div 
                key={booking.id} 
                className="border rounded-lg p-4 space-y-2"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">
                      {booking.location?.name || 'Unknown Location'} - {booking.location?.city}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {format(new Date(booking.start_date), "MMM dd, yyyy")} → {format(new Date(booking.end_date), "MMM dd, yyyy")}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Size: <strong className="text-gray-700">{booking.size}</strong></span>
                  <span>Booked: {format(new Date(booking.created_at), "MMM dd, HH:mm")}</span>
                </div>
                
                {booking.user_email && (
                  <p className="text-sm text-gray-600">
                    Email: {booking.user_email}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

