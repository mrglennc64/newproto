import React from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';

export function AdminNav() {
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === 'admin';

  if (!isAdmin) return null;

  return (
    <div className="border-t border-gray-200 pt-4 mt-6">
      <p className="text-xs uppercase text-gray-500 font-semibold mb-3">Admin Tools</p>
      <div className="space-y-2">
        <Link
          href="/dashboard/pipeline"
          className="flex items-center space-x-3 px-3 py-2 text-sm rounded-lg hover:bg-blue-50 text-blue-700"
        >
          <span>⚡</span>
          <span>Pipeline Dashboard</span>
        </Link>
        
        <Link
          href="/admin/users"
          className="flex items-center space-x-3 px-3 py-2 text-sm rounded-lg hover:bg-gray-100"
        >
          <span>👥</span>
          <span>User Management</span>
        </Link>
        
        <Link
          href="/admin/system"
          className="flex items-center space-x-3 px-3 py-2 text-sm rounded-lg hover:bg-gray-100"
        >
          <span>🛠️</span>
          <span>System Settings</span>
        </Link>
      </div>
    </div>
  );
}
