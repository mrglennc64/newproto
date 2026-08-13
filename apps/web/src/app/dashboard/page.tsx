"use client";

import React from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600">Welcome back, Admin</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Link href="/dashboard/pipeline" className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200 hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">⚡</div>
            <div>
              <p className="text-sm text-blue-600 font-medium">Pipeline Status</p>
              <p className="text-2xl font-bold mt-1">Active</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-blue-500">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            All systems operational
          </div>
        </Link>
        
        {/* Other stats... */}
      </div>

      {/* Quick Actions Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link 
            href="/dashboard/pipeline" 
            className="flex items-center justify-between p-4 border rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="text-2xl text-blue-600">⚡</div>
              <div>
                <p className="font-medium">Monitor Pipeline</p>
                <p className="text-sm text-gray-500">Real-time system status</p>
              </div>
            </div>
            <span className="text-gray-400">→</span>
          </Link>
          
          {/* Other quick actions... */}
        </div>
      </div>

      {/* System Status Widget */}
      <div className="bg-gradient-to-r from-gray-900 to-black text-white rounded-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-bold">Infrastructure Status</h3>
            <p className="text-gray-300">SP Transaction Pipeline</p>
          </div>
          <Link 
            href="/dashboard/pipeline" 
            className="px-4 py-2 bg-white text-black rounded-lg font-medium hover:bg-gray-100"
          >
            View Details
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-3xl">☁️</div>
            <p className="text-sm mt-2">AWS S3</p>
            <div className="flex items-center justify-center mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm">Healthy</span>
            </div>
          </div>
          
          {/* Other status indicators... */}
        </div>
      </div>
    </div>
  );
}
