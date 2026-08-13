import React from 'react';
import Link from 'next/link';

export function Navigation() {
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl">🎵</div>
            <span className="font-bold text-xl">SoundProtocol</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/dashboard" className="text-gray-700 hover:text-black font-medium">
              Dashboard
            </Link>
            
            <Link href="/infrastructure" className="flex items-center space-x-2 text-blue-600 font-medium">
              <span>⚡</span>
              <span>Pipeline Demo</span>
            </Link>
            
            <Link href="/upload" className="text-gray-700 hover:text-black font-medium">
              Upload
            </Link>
            
            <Link href="/catalog" className="text-gray-700 hover:text-black font-medium">
              Catalog
            </Link>
            
            <Link href="/royalties" className="text-gray-700 hover:text-black font-medium">
              Royalties
            </Link>
            
            {/* Marketplace link removed as requested */}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <button className="px-3 py-1.5 bg-black text-white rounded-md text-sm font-medium ml-4">
              Connect Wallet
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
