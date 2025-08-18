/**
 * BookingForm Component
 * 
 * This component allows customers to create new locker bookings.
 * It includes form validation and saves data to Supabase database.
 * 
 * Features:
 * - Date range picker (start and end dates)
 * - Location selector (loaded from database)
 * - Size selector (small, medium, large)
 * - Form validation before submission
 * - Real-time database saving
 * 
 * Technologies Used:
 * - React hooks (useState, useEffect)
 * - shadcn/ui components (Calendar, Select, Card, Button)
 * - date-fns for date formatting
 * - Supabase for database operations
 */

"use client" // Client component for interactive form

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { supabase, type Location } from "@/lib/supabase"

// Available locker sizes
const sizes = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
]

interface BookingFormProps {
  onBookingCreated?: () => void // Callback when booking is successfully created
}

export function BookingForm({ onBookingCreated }: BookingFormProps) {
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [location, setLocation] = useState<string>("")
  const [size, setSize] = useState<string>("")
  const [locations, setLocations] = useState<Location[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Load locations from Supabase
  useEffect(() => {
    async function loadLocations() {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .order('name')
      
      if (error) {
        console.error('Error loading locations:', error)
        // Fallback to hardcoded locations if DB fails
        setLocations([
          { id: "1", name: "Downtown Mall", city: "New York", created_at: "" },
          { id: "2", name: "Airport Terminal", city: "Los Angeles", created_at: "" },
          { id: "3", name: "Train Station", city: "Chicago", created_at: "" },
          { id: "4", name: "Shopping Center", city: "Miami", created_at: "" },
        ])
      } else {
        setLocations(data || [])
      }
    }
    
    loadLocations()
  }, [])

  const handleSubmit = async () => {
    if (!startDate || !endDate || !location || !size) {
      alert("Please fill in all fields")
      return
    }

    setIsSubmitting(true)

    try {
      const { data, error } = await supabase
        .from('bookings')
        .insert({
          start_date: format(startDate, 'yyyy-MM-dd'),
          end_date: format(endDate, 'yyyy-MM-dd'),
          location_id: location,
          size: size as 'small' | 'medium' | 'large',
          status: 'pending',
        })
        .select()

      if (error) {
        console.error('Error creating booking:', error)
        alert('Error creating booking. Please check your Supabase connection.')
      } else {
        alert('Booking created successfully!')
        console.log('Booking created:', data)
        
        // Reset form
        setStartDate(undefined)
        setEndDate(undefined)
        setLocation("")
        setSize("")
        
        // Trigger refresh of bookings list
        onBookingCreated?.()
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error creating booking. Please check your connection.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedLocation = locations.find(loc => loc.id === location)
  const selectedSize = sizes.find(s => s.value === size)

  return (
    <div className="max-w-md mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create a Booking</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Start Date Picker */}
          <div>
            <label className="text-sm font-medium mb-2 block">Start Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !startDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* End Date Picker */}
          <div>
            <label className="text-sm font-medium mb-2 block">End Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !endDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Location Selector */}
          <div>
            <label className="text-sm font-medium mb-2 block">Location</label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Select a location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc.id} value={loc.id}>
                    {loc.name} - {loc.city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Size Selector */}
          <div>
            <label className="text-sm font-medium mb-2 block">Size</label>
            <Select value={size} onValueChange={setSize}>
              <SelectTrigger>
                <SelectValue placeholder="Select a size" />
              </SelectTrigger>
              <SelectContent>
                {sizes.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit} 
            className="w-full" 
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating Booking..." : "Create Booking"}
          </Button>
        </CardContent>
      </Card>

      {/* Display Selected Values */}
      {(startDate || endDate || location || size) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Selected Values</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {startDate && (
              <p><strong>Start Date:</strong> {format(startDate, "PPP")}</p>
            )}
            {endDate && (
              <p><strong>End Date:</strong> {format(endDate, "PPP")}</p>
            )}
            {selectedLocation && (
              <p><strong>Location:</strong> {selectedLocation.name} - {selectedLocation.city}</p>
            )}
            {selectedSize && (
              <p><strong>Size:</strong> {selectedSize.label}</p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

