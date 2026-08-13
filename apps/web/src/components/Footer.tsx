import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Product */}
          <div>
            <h3 className="font-bold text-lg mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link href="/upload" className="text-gray-400 hover:text-white">Upload</Link></li>
              <li><Link href="/catalog" className="text-gray-400 hover:text-white">Catalog</Link></li>
              <li><Link href="/royalties" className="text-gray-400 hover:text-white">Royalties</Link></li>
              <li><Link href="/marketplace" className="text-gray-400 hover:text-white">Marketplace</Link></li>
            </ul>
          </div>
          {/* Developers */}
          <div>
            <h3 className="font-bold text-lg mb-4">Developers</h3>
            <ul className="space-y-2">
              <li><Link href="/api-docs" className="text-gray-400 hover:text-white">API Docs</Link></li>
              <li><Link href="/dashboard/pipeline" className="text-gray-400 hover:text-white">Pipeline Status</Link></li>
              <li><Link href="/system-status" className="text-gray-400 hover:text-white">System Status</Link></li>
            </ul>
          </div>
          {/* Other footer sections... */}
        </div>
      </div>
    </footer>
  );
}
