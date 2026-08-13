import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function DashboardSidebar() {
  const pathname = usePathname();
  
  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: '📊' },
    { name: 'Pipeline Dashboard', href: '/dashboard/pipeline', icon: '⚡' },
    { name: 'Works', href: '/dashboard/works', icon: '🎵' },
    { name: 'Royalties', href: '/dashboard/royalties', icon: '💰' },
    { name: 'Splits', href: '/dashboard/splits', icon: '📋' },
    { name: 'Analytics', href: '/dashboard/analytics', icon: '📈' },
    { name: 'Settings', href: '/dashboard/settings', icon: '⚙️' },
  ];
  
  return (
    <div className="w-64 bg-gray-900 text-white h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-lg font-bold mb-8">Admin Dashboard</h2>
        
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href);
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800'
                  }
                `}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
                
                {item.name === 'Pipeline Dashboard' && (
                  <span className="ml-auto">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        
        {/* System Status Card */}
        <div className="mt-8 p-4 bg-gray-800 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">All Systems Operational</span>
          </div>
          <p className="text-xs text-gray-400">
            Last checked: Just now
          </p>
          <Link 
            href="/dashboard/pipeline" 
            className="mt-3 block text-center text-sm bg-gray-700 hover:bg-gray-600 py-2 rounded-lg"
          >
            View Pipeline Status →
          </Link>
        </div>
      </div>
    </div>
  );
}
