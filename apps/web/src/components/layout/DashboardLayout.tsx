import React, { ReactNode } from 'react';
import { Music, Settings, BarChart, Users, Upload, Bell, Cloud, Database, Cpu, FileText } from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  title, 
  subtitle 
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center">
                <Music className="w-8 h-8 text-blue-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">
                  SoundProtocol
                </span>
                <span className="ml-2 text-sm text-gray-500">| Core Infrastructure</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Bell className="w-5 h-5" />
              </button>
              <div className="flex items-center">
                <div className="ml-3">
                  <div className="text-sm font-medium text-gray-700">Admin</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          {subtitle && (
            <p className="mt-2 text-gray-600">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <nav className="space-y-2">
                <a
                  href="/pipeline"
                  className="flex items-center px-4 py-3 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg"
                >
                  <BarChart className="w-5 h-5 mr-3" />
                  Pipeline Overview
                </a>
                <a
                  href="/pipeline/s3-stage"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg"
                >
                  <Cloud className="w-5 h-5 mr-3" />
                  AWS S3 Stage
                </a>
                <a
                  href="/pipeline/ipfs-stage"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg"
                >
                  <Database className="w-5 h-5 mr-3" />
                  IPFS Storage
                </a>
                <a
                  href="/pipeline/monad-stage"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg"
                >
                  <Cpu className="w-5 h-5 mr-3" />
                  Monad Blockchain
                </a>
                <a
                  href="/pipeline/database-stage"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg"
                >
                  <FileText className="w-5 h-5 mr-3" />
                  Database Indexing
                </a>
                <a
                  href="/users"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg"
                >
                  <Users className="w-5 h-5 mr-3" />
                  User Management
                </a>
                <a
                  href="/settings"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg"
                >
                  <Settings className="w-5 h-5 mr-3" />
                  Settings
                </a>
              </nav>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="text-xs text-gray-500 uppercase font-semibold mb-3">
                  Quick Actions
                </div>
                <button className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Test File
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
