"use client";
 
import Link from "next/link";

export default function Navbar() {
  

  

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left side */}
          <div className="flex items-center space-x-6">
            <Link href="/" className="text-2xl font-bold text-red-500 hover:text-red-400">
              Movies Mix
            </Link>
            <Link href="/" className="text-gray-300 hover:text-white">
              Home
            </Link>
          </div>

          {/* Right side - Search bar */}
          <form   className="relative w-72">
            <input
              type="text"
              placeholder="Search movies..."
              
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 px-3 py-1 rounded-md text-sm hover:bg-red-500"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}
