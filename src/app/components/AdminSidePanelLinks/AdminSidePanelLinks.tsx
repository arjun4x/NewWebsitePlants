import React from 'react'
import Link from 'next/link'

const AdminSidePanelLinks = () => {
  return (
      <div className="w-64 bg-indigo-800 text-white">
        <div className="p-4">
          <h1 className="text-2xl font-bold">AdminPanel</h1>
          <p className="text-sm text-indigo-200">E-commerce Dashboard</p>
        </div>
        <nav className="mt-6">
  
      <Link href="/LordOfStore/dashboard" className="flex items-center px-4 py-3 bg-indigo-900 text-white">
      <i className="fas fa-tachometer-alt mr-3" />
      Dashboard
    </Link>
    <Link href="/LordOfStore/products" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
      <i className="fas fa-shopping-bag mr-3" />
      Products
    </Link>
      <Link href="/LordOfStore/homemangement" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
      <i className="fas fa-chart-bar mr-3" />
      Home Mangement 
    </Link>
    <Link href="/LordOfStore/categoriesmanagement" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
      <i className="fas fa-chart-bar mr-3" />
      Categories Management
    </Link>
    <Link href="/LordOfStore/customers" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
      <i className="fas fa-users mr-3" />
      Customers
    </Link>
    <Link href="/LordOfStore/orders" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
      <i className="fas fa-shopping-cart mr-3" />
      Orders
    </Link>
    <Link href="/LordOfStore/analytics" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
      <i className="fas fa-chart-bar mr-3" />
      Analytics
    </Link>
    <Link href="/LordOfStore/settings" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
      <i className="fas fa-cog mr-3" />
      Settings
    </Link>
        </nav>
      </div>
  )
}

export default AdminSidePanelLinks
