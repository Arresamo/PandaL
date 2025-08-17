/**
 * Admin Page
 * 
 * This is the page route for /admin
 * It's simple - just imports and displays the AdminDashboard component.
 * 
 * The page handles:
 * - URL routing (makes /admin work)
 * - Basic layout and styling
 * - Nothing else! All the logic is in the component.
 */

import { AdminDashboard } from "@/components/admin/admin-dashboard"

export default function AdminPage() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header - matching the user page style */}
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Locker Management
          </h1>
          <p className="text-gray-600 text-sm">
            Monitor and manage locker system status
          </p>
        </header>
        
        <main>
          <AdminDashboard />
        </main>
      </div>
    </div>
  )
}
