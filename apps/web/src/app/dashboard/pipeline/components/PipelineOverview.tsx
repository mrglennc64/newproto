"use client";

import React from 'react';
import { PipelineStatus, StageHealth } from '../types';

interface PipelineOverviewProps {
  stages: StageHealth[];
  status: PipelineStatus;
}

export function PipelineOverview({ stages, status }: PipelineOverviewProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-500';
      case 'degraded': return 'bg-yellow-500';
      case 'down': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <p className="text-sm text-gray-500">Total Assets</p>
          <p className="text-3xl font-bold mt-2">{status.totalAssets.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Across all systems</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <p className="text-sm text-gray-500">Today Processed</p>
          <p className="text-3xl font-bold mt-2">{status.todayProcessed}</p>
          <p className="text-sm text-gray-500 mt-1">{status.processingSpeed}</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
          <p className="text-sm text-gray-500">Success Rate</p>
          <p className="text-3xl font-bold mt-2">{status.successRate}%</p>
          <p className="text-sm text-gray-500 mt-1">Last 24 hours</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
          <p className="text-sm text-gray-500">Uptime</p>
          <p className="text-3xl font-bold mt-2">{status.uptime}</p>
          <p className="text-sm text-gray-500 mt-1">30-day average</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
          <p className="text-sm text-gray-500">Failures</p>
          <p className="text-3xl font-bold mt-2">3</p>
          <p className="text-sm text-gray-500 mt-1">Last 7 days</p>
        </div>
      </div>

      {/* Pipeline Visualization */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-xl font-bold mb-8">Pipeline Flow</h2>
        
        <div className="relative">
          {/* Timeline */}
          <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 transform -translate-y-1/2"></div>
          
          {/* Stages */}
          <div className="relative flex justify-between items-center">
            {stages.map((stage, index) => (
              <div key={stage.id} className="flex flex-col items-center">
                {/* Stage Node */}
                <div className="relative z-10">
                  <div className={`
                    w-20 h-20 rounded-full flex flex-col items-center justify-center
                    border-4 shadow-lg
                    ${stage.status === 'healthy' ? 'border-green-500 bg-green-50' :
                      stage.status === 'degraded' ? 'border-yellow-500 bg-yellow-50' :
                      'border-red-500 bg-red-50'}
                  `}>
                    <div className="text-2xl">
                      {stage.id === 's3' && '☁️'}
                      {stage.id === 'ipfs' && '🌐'}
                      {stage.id === 'monad' && '🔗'}
                      {stage.id === 'database' && '🗄️'}
                    </div>
                    <div className={`w-3 h-3 rounded-full mt-1 ${getStatusColor(stage.status)}`}></div>
                  </div>
                  
                  {/* Connector Arrow */}
                  {index < stages.length - 1 && (
                    <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-10">
                      <div className="text-2xl text-gray-400">→</div>
                    </div>
                  )}
                </div>
                
                {/* Stage Info */}
                <div className="mt-4 text-center">
                  <h3 className="font-bold">{stage.name}</h3>
                  <p className="text-sm text-gray-500">{stage.latency} latency</p>
                  <p className="text-sm text-gray-500">{stage.throughput}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stage Details */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map(stage => (
            <div key={stage.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium">{stage.name}</h4>
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-2 ${getStatusColor(stage.status)}`}></div>
                  <span className="text-sm capitalize">{stage.status}</span>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Storage:</span>
                  <span className="font-mono">{stage.storageUsed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Latency:</span>
                  <span className="font-mono">{stage.latency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Throughput:</span>
                  <span className="font-mono">{stage.throughput}</span>
                </div>
              </div>
              
              <div className="mt-4 text-xs text-gray-400">
                Updated: {new Date(stage.lastUpdated).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6">Recent Pipeline Activity</h2>
        <div className="space-y-4">
          {[
            { time: '2 min ago', action: 'Asset processed', asset: 'track_8932.mp3', status: 'success' },
            { time: '4 min ago', action: 'IPFS pin created', asset: 'album_cover.jpg', status: 'success' },
            { time: '7 min ago', action: 'Blockchain registration', asset: 'WRK-001234', status: 'pending' },
            { time: '12 min ago', action: 'Database indexing', asset: 'catalog_update.json', status: 'success' },
            { time: '15 min ago', action: 'S3 backup complete', asset: 'master_files.zip', status: 'success' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`
                  w-2 h-2 rounded-full
                  ${activity.status === 'success' ? 'bg-green-500' : 
                    activity.status === 'pending' ? 'bg-yellow-500' : 
                    'bg-red-500'}
                `}></div>
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.asset}</p>
                </div>
              </div>
              <div className="text-sm text-gray-500">{activity.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
