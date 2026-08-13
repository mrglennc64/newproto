import React from 'react';
import Link from 'next/link';

export function StatusBar() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm">
      <div className="container mx-auto px-6 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span>System Status: All Operational</span>
            </div>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">Processing: 3.2 assets/min</span>
          </div>
          
          <Link 
            href="/dashboard/pipeline" 
            className="flex items-center space-x-1 hover:opacity-80"
          >
            <span>View Details</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
