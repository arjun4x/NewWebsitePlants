import React from 'react'
import AdminSidePanelLinks from '@/app/components/AdminSidePanelLinks/AdminSidePanelLinks'
import Image from 'next/image'

const page = () => {
  return (
<div>
  <meta charSet="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Products Management - E-commerce Admin Dashboard</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <div className="flex h-screen">
    {/* Sidebar */}
    {/* <div className="w-64 bg-indigo-800 text-white">
      <div className="p-4">
        <h1 className="text-2xl font-bold">AdminPanel</h1>
        <p className="text-sm text-indigo-200">E-commerce Dashboard</p>
      </div>
      <nav className="mt-6">
        <a href="#" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
          <i className="fas fa-tachometer-alt mr-3" />
          Dashboard
        </a>
        <a href="#" className="flex items-center px-4 py-3 bg-indigo-900 text-white">
          <i className="fas fa-shopping-bag mr-3" />
          Products
        </a>
        <a href="#" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
          <i className="fas fa-users mr-3" />
          Customers
        </a>
        <a href="#" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
          <i className="fas fa-shopping-cart mr-3" />
          Orders
        </a>
        <a href="#" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
          <i className="fas fa-chart-bar mr-3" />
          Analytics
        </a>
        <a href="#" className="flex items-center px-4 py-3 text-indigo-200 hover:bg-indigo-700">
          <i className="fas fa-cog mr-3" />
          Settings
        </a>
      </nav>
    </div> */}
    <AdminSidePanelLinks/>
    {/* Main Content */}

    <div className="flex-1 overflow-auto">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center">
            <h2 className="text-xl font-semibold">Product Management</h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input type="text" placeholder="Search products..." className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
              <i className="fas fa-search absolute left-3 top-3 text-gray-400" />
            </div>
            <div className="relative">
              <button className="p-2 text-gray-600 hover:text-indigo-600">
                <i className="fas fa-bell text-xl" />
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">3</span>
              </button>
            </div>
            <div className="flex items-center">
              {/* <img src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff" alt="Admin" className="w-10 h-10 rounded-full" /> */}
                <Image
                src={"https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff"}
                                alt="Product"
                width={100}
                height={100}
                className="rounded-lg"
                unoptimized
              />
              <span className="ml-2 font-medium">Admin User</span>
            </div>
          </div>
        </div>
      </header>
      {/* Products Content */}
      <main className="p-6">
        {/* Products Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Products</h1>
            <p className="text-gray-600">Manage your product catalog</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center">
            <i className="fas fa-plus mr-2" />
            Add New Product
          </button>
        </div>
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Total Products</p>
                <p className="text-2xl font-bold">248</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <i className="fas fa-cube text-blue-500" />
              </div>
            </div>
            <p className="text-xs text-green-500 mt-2">
              <i className="fas fa-arrow-up" /> 12% from last month
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Low Stock</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <i className="fas fa-exclamation-triangle text-yellow-500" />
              </div>
            </div>
            <p className="text-xs text-red-500 mt-2">
              Needs attention
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Out of Stock</p>
                <p className="text-2xl font-bold">5</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <i className="fas fa-times-circle text-red-500" />
              </div>
            </div>
            <p className="text-xs text-red-500 mt-2">
              Restock required
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Categories</p>
                <p className="text-2xl font-bold">18</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <i className="fas fa-tags text-green-500" />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Product categories
            </p>
          </div>
        </div>
        {/* Products Toolbar */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-4 border-b border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg flex items-center">
                  <i className="fas fa-list mr-2" />
                  All Products
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg flex items-center">
                  <i className="fas fa-star mr-2" />
                  Featured
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg flex items-center">
                  <i className="fas fa-archive mr-2" />
                  Archived
                </button>
              </div>
              <div className="flex space-x-2">
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>All Categories</option>
                  <option>Electronics</option>
                  <option>Clothing</option>
                  <option>Home &amp; Garden</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Sort by: Newest</option>
                  <option>Sort by: Name</option>
                  <option>Sort by: Price</option>
                  <option>Sort by: Stock</option>
                </select>
              </div>
            </div>
          </div>
          {/* Products Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-md object-cover" src="https://via.placeholder.com/40" alt />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">Wireless Headphones</div>
                        <div className="text-sm text-gray-500">SKU: WH-001</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Electronics</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">$129.99</div>
                    <div className="text-sm text-gray-500">$99.99 <span className="text-green-500">(Sale)</span></div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    45
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Published
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">
                      <i className="fas fa-edit" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <i className="fas fa-trash" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-md object-cover" src="https://via.placeholder.com/40" alt />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">Smart Watch</div>
                        <div className="text-sm text-gray-500">SKU: SW-002</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Electronics</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">$199.99</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    12
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Low Stock
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">
                      <i className="fas fa-edit" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <i className="fas fa-trash" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-md object-cover" src="https://via.placeholder.com/40" alt />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">Running Shoes</div>
                        <div className="text-sm text-gray-500">SKU: RS-003</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Sports</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">$89.99</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    0
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                      Out of Stock
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">
                      <i className="fas fa-edit" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <i className="fas fa-trash" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-md object-cover" src="https://via.placeholder.com/40" alt />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">Backpack</div>
                        <div className="text-sm text-gray-500">SKU: BP-004</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Fashion</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">$49.99</div>
                    <div className="text-sm text-gray-500">$39.99 <span className="text-green-500">(Sale)</span></div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    78
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Published
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">
                      <i className="fas fa-edit" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <i className="fas fa-trash" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-md object-cover" src="https://via.placeholder.com/40" alt />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">Coffee Maker</div>
                        <div className="text-sm text-gray-500">SKU: CM-005</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Home</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">$79.99</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    23
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Published
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">
                      <i className="fas fa-edit" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <i className="fas fa-trash" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-700">
                  Showing
                  <span className="font-medium">1</span>
                  to
                  <span className="font-medium">5</span>
                  of
                  <span className="font-medium">248</span>
                  results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <a href="#" className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Previous</span>
                    <i className="fas fa-chevron-left" />
                  </a>
                  <a href="#" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    1
                  </a>
                  <a href="#" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    2
                  </a>
                  <a href="#" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                    3
                  </a>
                  <a href="#" className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Next</span>
                    <i className="fas fa-chevron-right" />
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</div>

  )
}

export default page