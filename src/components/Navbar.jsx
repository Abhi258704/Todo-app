import React from 'react'

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg shadow-md">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-4 py-3 sm:px-6">

        {/* Brand */}
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-wide text-indigo-600 cursor-pointer">
          TodosBaby
        </h1>

        {/* Nav Links */}
        <ul className="flex items-center gap-6 sm:gap-10 text-gray-700 font-medium">
          <li className="cursor-pointer hover:text-indigo-500 transition-colors duration-300">
            Home
          </li>
          <li className="cursor-pointer hover:text-indigo-500 transition-colors duration-300">
            About
          </li>
          <li className="cursor-pointer hover:text-indigo-500 transition-colors duration-300">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
