import React from 'react';
import LoginSection from './LoginSection';

const Header = () => {

return (
    <header className="w-full bg-white shadow-md py-4 px-8 flex justify-between items-center">
  {/* Logo / Brand */}
  <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">
    My Website
  </h1>

  {/* Navigation */}
  <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
    <a href="#" className="hover:text-indigo-500 transition-colors">Home</a>
    <a href="#" className="hover:text-indigo-500 transition-colors">Products</a>
    <a href="#" className="hover:text-indigo-500 transition-colors">Services</a>
    <a href="#" className="hover:text-indigo-500 transition-colors">Contact</a>
  </nav>

  {/* Auth Buttons */}
<LoginSection/>
</header>
)
};

export default Header;
