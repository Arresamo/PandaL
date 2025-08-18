/**
 * Admin Page - Admin Dashboard Route
 * 
 * This is the main admin interface accessible at /admin
 * It provides a clean header and wraps the AdminDashboard component.
 * 
 * Features:
 * - Consistent styling with customer page
 * - Clean header with title and description
 * - Wraps the main AdminDashboard component
 */

import { AdminDashboard } from "@/components/admin/admin-dashboard"

export default function AdminPage() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header - matching the customer page style for consistency */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Panda Locker Admin
          </h1>
          <p className="text-gray-600">
            Manage locker status and monitor usage
          </p>
        </header>
        
        {/* Main admin functionality */}
        <main>
          <AdminDashboard />
        </main>
      </div>
    </div>
  )
}
