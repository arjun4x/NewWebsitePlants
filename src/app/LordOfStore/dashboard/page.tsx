import React from 'react'
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
import AdminSidePanelLinks from '@/app/components/AdminSidePanelLinks/AdminSidePanelLinks'
const page = () => {
  return (
<div>
  <meta charSet="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>E-commerce Admin Dashboard</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <div className="flex h-screen">
    {/* Sidebar */}
   <AdminSidePanelLinks/>
    {/* Main Content */}
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center">
            <h2 className="text-xl font-semibold">Dashboard</h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
              <i className="fas fa-search absolute left-3 top-3 text-gray-400" />
            </div>
            <div className="relative">
              <button className="p-2 text-gray-600 hover:text-indigo-600">
                <i className="fas fa-bell text-xl" />
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">3</span>
              </button>
            </div>
            <div className="flex items-center">
              <img src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff" alt="Admin" className="w-10 h-10 rounded-full" />
              <span className="ml-2 font-medium">Admin User</span>
            </div>
          </div>
        </div>
      </header>
      {/* Dashboard Content */}
      <main className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-indigo-100 text-indigo-500">
                <i className="fas fa-shopping-cart text-xl" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
                <p className="text-2xl font-semibold">1,248</p>
              </div>
            </div>
            <div className="mt-4">
              <span className="text-green-500 text-sm font-medium">
                <i className="fas fa-arrow-up" /> 12.5%
              </span>
              <span className="text-gray-500 text-sm ml-2">From last month</span>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-500">
                <i className="fas fa-dollar-sign text-xl" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-500">Revenue</h3>
                <p className="text-2xl font-semibold">$24,580</p>
              </div>
            </div>
            <div className="mt-4">
              <span className="text-green-500 text-sm font-medium">
                <i className="fas fa-arrow-up" /> 8.2%
              </span>
              <span className="text-gray-500 text-sm ml-2">From last month</span>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-500">
                <i className="fas fa-users text-xl" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-500">Customers</h3>
                <p className="text-2xl font-semibold">5,342</p>
              </div>
            </div>
            <div className="mt-4">
              <span className="text-green-500 text-sm font-medium">
                <i className="fas fa-arrow-up" /> 5.7%
              </span>
              <span className="text-gray-500 text-sm ml-2">From last month</span>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-500">
                <i className="fas fa-chart-line text-xl" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-500">Conversion Rate</h3>
                <p className="text-2xl font-semibold">4.8%</p>
              </div>
            </div>
            <div className="mt-4">
              <span className="text-red-500 text-sm font-medium">
                <i className="fas fa-arrow-down" /> 1.2%
              </span>
              <span className="text-gray-500 text-sm ml-2">From last month</span>
            </div>
          </div>
        </div>
        {/* Charts and Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Sales Chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Sales Overview</h3>
              <div className="flex space-x-2">
                <button className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-lg">Week</button>
                <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg">Month</button>
                <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg">Year</button>
              </div>
            </div>
            <div className="h-80">
              <canvas id="salesChart" />
            </div>
          </div>
          {/* Top Products */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-6">Top Products</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img src="https://via.placeholder.com/40" alt="Product" className="w-10 h-10 rounded" />
                  <div className="ml-3">
                    <p className="font-medium">Wireless Headphones</p>
                    <p className="text-sm text-gray-500">Electronics</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">$129.99</p>
                  <p className="text-sm text-green-500">124 sold</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img src="https://via.placeholder.com/40" alt="Product" className="w-10 h-10 rounded" />
                  <div className="ml-3">
                    <p className="font-medium">Smart Watch</p>
                    <p className="text-sm text-gray-500">Electronics</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">$199.99</p>
                  <p className="text-sm text-green-500">98 sold</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img src="https://via.placeholder.com/40" alt="Product" className="w-10 h-10 rounded" />
                  <div className="ml-3">
                    <p className="font-medium">Running Shoes</p>
                    <p className="text-sm text-gray-500">Sports</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">$89.99</p>
                  <p className="text-sm text-green-500">76 sold</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img src="https://via.placeholder.com/40" alt="Product" className="w-10 h-10 rounded" />
                  <div className="ml-3">
                    <p className="font-medium">Backpack</p>
                    <p className="text-sm text-gray-500">Fashion</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">$49.99</p>
                  <p className="text-sm text-green-500">65 sold</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img src="https://via.placeholder.com/40" alt="Product" className="w-10 h-10 rounded" />
                  <div className="ml-3">
                    <p className="font-medium">Coffee Maker</p>
                    <p className="text-sm text-gray-500">Home</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">$79.99</p>
                  <p className="text-sm text-green-500">54 sold</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Recent Orders</h3>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3">#ORD-7842</td>
                  <td className="px-4 py-3">John Smith</td>
                  <td className="px-4 py-3">Jun 12, 2023</td>
                  <td className="px-4 py-3">$245.99</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Delivered</span>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">#ORD-7841</td>
                  <td className="px-4 py-3">Sarah Johnson</td>
                  <td className="px-4 py-3">Jun 11, 2023</td>
                  <td className="px-4 py-3">$129.50</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Processing</span>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">#ORD-7840</td>
                  <td className="px-4 py-3">Michael Brown</td>
                  <td className="px-4 py-3">Jun 10, 2023</td>
                  <td className="px-4 py-3">$89.99</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Shipped</span>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">#ORD-7839</td>
                  <td className="px-4 py-3">Emily Davis</td>
                  <td className="px-4 py-3">Jun 9, 2023</td>
                  <td className="px-4 py-3">$320.00</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Delivered</span>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">#ORD-7838</td>
                  <td className="px-4 py-3">Robert Wilson</td>
                  <td className="px-4 py-3">Jun 8, 2023</td>
                  <td className="px-4 py-3">$155.75</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Cancelled</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  </div>
</div>

  )
}

export default page