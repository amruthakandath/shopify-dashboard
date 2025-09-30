import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import DashboardCards from '../components/DashboardCards'
import Charts from '../components/Charts'
import RecentOrders from '../components/RecentOrders'
import ProductPerformance from '../components/ProductPerformance'

const Dashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const handleMenuClick = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
      }`}>
        {/* Topbar */}
        <Topbar onMenuClick={handleMenuClick} />

        {/* Dashboard Content */}
        <main className="p-4 lg:p-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Welcome back, John! 👋
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Here's what's happening with your store today.
            </p>
          </div>

          {/* Dashboard Cards */}
          <div className="mb-8">
            <DashboardCards />
          </div>

          {/* Charts Section */}
          <div className="mb-8">
            <Charts />
          </div>

          {/* Bottom Section - Orders and Products */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="xl:col-span-1">
              <RecentOrders />
            </div>

            {/* Product Performance */}
            <div className="xl:col-span-1">
              <ProductPerformance />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className="p-4 bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 transform hover:scale-105">
                  <div className="text-2xl mb-2">📦</div>
                  <div className="text-sm font-medium">Add Product</div>
                </button>
                <button className="p-4 bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-xl hover:from-teal-600 hover:to-teal-700 transition-all duration-200 transform hover:scale-105">
                  <div className="text-2xl mb-2">👥</div>
                  <div className="text-sm font-medium">Add Customer</div>
                </button>
                <button className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-sm font-medium">View Reports</div>
                </button>
                <button className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-105">
                  <div className="text-2xl mb-2">⚙️</div>
                  <div className="text-sm font-medium">Settings</div>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
