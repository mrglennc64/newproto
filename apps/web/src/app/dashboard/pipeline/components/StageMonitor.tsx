"use client";

import React from 'react';
import { StageHealth } from '../types';

interface StageMonitorProps {
  stage: StageHealth;
}

export function StageMonitor({ stage }: StageMonitorProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return '✅';
      case 'degraded': return '⚠️';
      case 'down': return '❌';
      default: return '❓';
    }
  };

  const getChartData = () => {
    // Generate mock chart data
    return Array.from({ length: 20 }, (_, i) => ({
      time: i * 5,
      value: Math.random() * 100
    }));
  };

  return (
    <div className="border rounded-xl p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center space-x-3">
            <div className="text-3xl">
              {stage.id === 's3' && '☁️'}
              {stage.id === 'ipfs' && '🌐'}
              {stage.id === 'monad' && '🔗'}
              {stage.id === 'database' && '🗄️'}
            </div>
            <div>
              <h3 className="font-bold text-lg">{stage.name}</h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">{getStatusIcon(stage.status)} {stage.status}</span>
                <span className="text-xs px-2 py-1 bg-gray-100 rounded">ID: {stage.id}</span>
              </div>
            </div>
          </div>
        </div>
        <button className="px-3 py-1 text-sm border rounded-lg hover:bg-gray-50">
          Details
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500">Latency</p>
          <p className="font-bold text-lg">{stage.latency}</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500">Throughput</p>
          <p className="font-bold text-lg">{stage.throughput}</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500">Storage</p>
          <p className="font-bold text-lg">{stage.storageUsed}</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500">Uptime</p>
          <p className="font-bold text-lg">99.8%</p>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <p className="text-sm font-medium">Performance (5min interval)</p>
          <span className="text-xs text-gray-500">Real-time</span>
        </div>
        <div className="h-32 bg-gray-50 rounded-lg p-2">
          <div className="flex items-end h-full space-x-1">
            {getChartData().map((point, i) => (
              <div
                key={i}
                className="flex-1 bg-blue-500 rounded-t"
                style={{ 
                  height: `${point.value}%`,
                  opacity: 0.6 + (point.value / 100) * 0.4
                }}
                title={`${point.value.toFixed(1)}% at ${point.time}min`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <button className="flex-1 py-2 text-sm border rounded-lg hover:bg-gray-50">
          Test Connection
        </button>
        <button className="flex-1 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          View Logs
        </button>
      </div>

      {/* Last Updated */}
      <div className="mt-4 text-xs text-gray-400 text-center">
        Updated: {new Date(stage.lastUpdated).toLocaleTimeString([], { 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit'
        })}
      </div>
    </div>
  );
}
