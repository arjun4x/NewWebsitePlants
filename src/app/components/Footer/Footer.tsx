import React from 'react'

const Footer = () => {
  return (
      <footer className="w-full bg-indigo-600 text-white py-6 px-8 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} My Website. All rights reserved.
        </p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
        </div>
      </footer>
  )
}

export default Footer