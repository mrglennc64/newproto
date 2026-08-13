"use client";

import React, { useState, useEffect } from 'react';
import { PipelineOverview } from './components/PipelineOverview';
import { StageMonitor } from './components/StageMonitor';
import { SystemMetrics } from './components/SystemMetrics';
import { QuickActions } from './components/QuickActions';
import { TestUpload } from './components/TestUpload';
import { PipelineStatus, StageHealth, SystemMetric } from './types';

export default function PipelineDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'monitor' | 'metrics' | 'actions' | 'upload'>('overview');
  const [pipelineStatus, setPipelineStatus] = useState<PipelineStatus>({
    totalAssets: 1247,
    todayProcessed: 42,
    processingSpeed: '3.2 assets/min',
    successRate: 99.8,
    uptime: '99.99%'
  });

  const [stages, setStages] = useState<StageHealth[]>([
    {
      id: 's3',
      name: 'AWS S3',
      status: 'healthy',
      latency: '128ms',
      throughput: '245 MB/s',
      storageUsed: '1.2 TB',
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'ipfs',
      name: 'IPFS Storage',
      status: 'healthy',
      latency: '342ms',
      throughput: '189 MB/s',
      storageUsed: '890 GB',
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'monad',
      name: 'Monad Blockchain',
      status: 'degraded',
      latency: '1.2s',
      throughput: '45 tx/s',
      storageUsed: '45 GB',
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'database',
      name: 'Database Indexing',
      status: 'healthy',
      latency: '56ms',
      throughput: '1250 ops/s',
      storageUsed: '320 GB',
      lastUpdated: new Date().toISOString()
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStages(prev => prev.map(stage => ({
        ...stage,
        lastUpdated: new Date().toISOString(),
        throughput: stage.id === 's3' 
          ? `${Math.floor(200 + Math.random() * 100)} MB/s`
          : stage.throughput
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">SP Transaction Pipeline</h1>
              <p className="text-gray-600">Real-time monitoring of the core infrastructure</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Status</p>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  <span className="font-medium">All Systems Operational</span>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">
                System Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-6">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Pipeline Overview', icon: '📊' },
              { id: 'monitor', label: 'Stage Monitor', icon: '🔍' },
              { id: 'metrics', label: 'System Metrics', icon: '📈' },
              { id: 'actions', label: 'Quick Actions', icon: '⚡' },
              { id: 'upload', label: 'Upload Test', icon: '🧪' }
            ].map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`
                  flex items-center space-x-2 py-4 px-1 border-b-2 font-medium transition-colors
                  ${activeTab === id 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                  }
                `}
              >
                <span>{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <PipelineOverview stages={stages} status={pipelineStatus} />
            <SystemMetrics simplified={true} />
          </div>
        )}

        {activeTab === 'monitor' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-6">Real-time Stage Monitoring</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {stages.map(stage => (
                  <StageMonitor key={stage.id} stage={stage} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="space-y-6">
            <SystemMetrics />
          </div>
        )}

        {activeTab === 'actions' && (
          <div className="space-y-6">
            <QuickActions stages={stages} />
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="space-y-6">
            <TestUpload />
          </div>
        )}
      </div>

      {/* Live Status Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-3">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm">Pipeline Active</span>
            </div>
            <div className="text-sm">
              Processing: <span className="font-mono">3.2 assets/min</span>
            </div>
            <div className="text-sm">
              Queue: <span className="font-mono">12 pending</span>
            </div>
          </div>
          <div className="text-sm">
            Last update: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
}
