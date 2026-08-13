"use client";

import React, { useState, useEffect } from 'react';
import { SystemMetric } from '../types';

interface SystemMetricsProps {
  simplified?: boolean;
}

export function SystemMetrics({ simplified = false }: SystemMetricsProps) {
  const [metrics, setMetrics] = useState<SystemMetric[]>([
    { name: 'CPU Usage', value: 65, unit: '%', trend: 'up', threshold: 80 },
    { name: 'Memory', value: 42, unit: '%', trend: 'stable', threshold: 75 },
    { name: 'Network In', value: 245, unit: 'MB/s', trend: 'up', threshold: 500 },
    { name: 'Network Out', value: 189, unit: 'MB/s', trend: 'stable', threshold: 500 },
    { name: 'Disk I/O', value: 1280, unit: 'IOPS', trend: 'up', threshold: 2000 },
    { name: 'Active Connections', value: 1245, unit: '', trend: 'stable', threshold: 2000 },
    { name: 'Queue Length', value: 12, unit: 'jobs', trend: 'down', threshold: 50 },
    { name: 'Error Rate', value: 0.2, unit: '%', trend: 'down', threshold: 1 },
  ]);

  const [timeRange, setTimeRange] = useState<'1h' | '24h' | '7d' | '30d'>('24h');

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: Math.max(0, Math.min(100, 
          metric.value + (Math.random() - 0.5) * 5
        ))
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '📈';
      case 'down': return '📉';
      case 'stable': return '➡️';
      default: return '📊';
    }
  };

  const getStatusColor = (value: number, threshold: number) => {
    if (value > threshold * 0.9) return 'text-red-600';
    if (value > threshold * 0.7) return 'text-yellow-600';
    return 'text-green-600';
  };

  if (simplified) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6">System Health</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.slice(0, 4).map(metric => (
            <div key={metric.name} className="text-center p-4 border rounded-lg">
              <div className="text-2xl mb-2">{getTrendIcon(metric.trend)}</div>
              <p className="text-sm text-gray-500">{metric.name}</p>
              <p className={`text-2xl font-bold ${getStatusColor(metric.value, metric.threshold)}`}>
                {metric.value.toFixed(1)}{metric.unit}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">System Metrics</h2>
          <div className="flex space-x-2">
            {(['1h', '24h', '7d', '30d'] as const).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`
                  px-4 py-2 rounded-lg font-medium
                  ${timeRange === range 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map(metric => (
            <div key={metric.name} className="border rounded-xl p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-medium">{metric.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-gray-500">{getTrendIcon(metric.trend)}</span>
                    <span className="text-xs px-2 py-1 bg-gray-100 rounded">Trend: {metric.trend}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-2xl font-bold ${getStatusColor(metric.value, metric.threshold)}`}>
                    {metric.value.toFixed(metric.name === 'Error Rate' ? 2 : 1)}{metric.unit}
                  </p>
                  <p className="text-xs text-gray-500">Threshold: {metric.threshold}{metric.unit}</p>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>0{metric.unit}</span>
                  <span>{metric.threshold}{metric.unit}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`
                      h-2 rounded-full
                      ${metric.value > metric.threshold * 0.9 ? 'bg-red-500' :
                        metric.value > metric.threshold * 0.7 ? 'bg-yellow-500' :
                        'bg-green-500'}
                    `}
                    style={{ width: `${Math.min(100, (metric.value / metric.threshold) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Historical Charts */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="font-bold text-lg mb-6">Historical Performance ({timeRange})</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CPU/Memory Chart */}
          <div>
            <h4 className="font-medium mb-4">Resource Usage</h4>
            <div className="h-64 bg-gray-50 rounded-lg p-4">
              <div className="flex space-x-1 h-full items-end">
                {Array.from({ length: 24 }, (_, i) => ({
                  cpu: 40 + Math.sin(i / 4) * 30,
                  memory: 30 + Math.cos(i / 3) * 20
                })).map((point, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end">
                    <div
                      className="w-full bg-red-400 rounded-t"
                      style={{ height: `${point.cpu}%` }}
                      title={`CPU: ${point.cpu.toFixed(1)}%`}
                    />
                    <div
                      className="w-full bg-blue-400 rounded-t mt-1"
                      style={{ height: `${point.memory}%` }}
                      title={`Memory: ${point.memory.toFixed(1)}%`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>CPU</span>
                <span>Memory</span>
              </div>
            </div>
          </div>
          
          {/* Throughput Chart */}
          <div>
            <h4 className="font-medium mb-4">Network Throughput</h4>
            <div className="h-64 bg-gray-50 rounded-lg p-4">
              <div className="flex space-x-1 h-full items-end">
                {Array.from({ length: 24 }, (_, i) => ({
                  in: 100 + Math.random() * 200,
                  out: 80 + Math.random() * 150
                })).map((point, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end">
                    <div
                      className="w-full bg-green-400 rounded-t"
                      style={{ height: `${point.in / 5}%` }}
                      title={`In: ${point.in.toFixed(1)} MB/s`}
                    />
                    <div
                      className="w-full bg-purple-400 rounded-t mt-1"
                      style={{ height: `${point.out / 5}%` }}
                      title={`Out: ${point.out.toFixed(1)} MB/s`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>Inbound</span>
                <span>Outbound</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="font-bold text-lg mb-6">System Alerts</h3>
        <div className="space-y-3">
          {[
            { level: 'info', message: 'Scheduled maintenance in 2 hours', time: '10 min ago' },
            { level: 'warning', message: 'Monad blockchain latency above threshold', time: '45 min ago' },
            { level: 'info', message: 'Daily backup completed successfully', time: '2 hours ago' },
            { level: 'success', message: 'All systems operating normally', time: '5 hours ago' }
          ].map((alert, index) => (
            <div 
              key={index}
              className={`
                flex items-center justify-between p-4 rounded-lg border
                ${alert.level === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                  alert.level === 'info' ? 'bg-blue-50 border-blue-200' :
                  'bg-green-50 border-green-200'}
              `}
            >
              <div className="flex items-center space-x-3">
                <div className={`
                  w-3 h-3 rounded-full
                  ${alert.level === 'warning' ? 'bg-yellow-500' :
                    alert.level === 'info' ? 'bg-blue-500' :
                    'bg-green-500'}
                `}></div>
                <div>
                  <p className="font-medium">{alert.message}</p>
                  <p className="text-sm text-gray-500">{alert.time}</p>
                </div>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-800">
                Dismiss
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
