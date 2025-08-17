"use client"

import { useState, useRef } from "react"
import { BookingForm } from "@/components/booking-form";
import { BookingsList } from "@/components/bookings-list";

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  
  // Function to trigger refresh of bookings list
  const refreshBookings = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Panda Locker
          </h1>
          <p className="text-gray-600">
            Book your locker space easily and securely
          </p>
        </header>
        
        <main className="max-w-2xl mx-auto space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900 text-center">Create New Booking</h2>
            <BookingForm onBookingCreated={refreshBookings} />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900 text-center">Your Bookings</h2>
            <BookingsList refreshTrigger={refreshTrigger} />
          </div>
        </main>
      </div>
    </div>
  );
}