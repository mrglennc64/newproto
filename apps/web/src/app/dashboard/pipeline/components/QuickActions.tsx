"use client";

import React from 'react';
import { StageHealth } from '../types';

interface QuickActionsProps {
  stages: StageHealth[];
}

export function QuickActions({ stages }: QuickActionsProps) {
  const actions = [
    {
      id: 'flush-cache',
      name: 'Flush Cache',
      description: 'Clear all temporary storage caches',
      icon: '🧹',
      color: 'bg-purple-100 text-purple-800',
      action: () => console.log('Flushing cache...')
    },
    {
      id: 'restart-pipeline',
      name: 'Restart Pipeline',
      description: 'Gracefully restart all pipeline stages',
      icon: '🔄',
      color: 'bg-blue-100 text-blue-800',
      action: () => console.log('Restarting pipeline...')
    },
    {
      id: 'run-diagnostics',
      name: 'Run Diagnostics',
      description: 'Perform comprehensive system health check',
      icon: '🔍',
      color: 'bg-green-100 text-green-800',
      action: () => console.log('Running diagnostics...')
    },
    {
      id: 'backup-config',
      name: 'Backup Config',
      description: 'Create backup of all system configurations',
      icon: '💾',
      color: 'bg-yellow-100 text-yellow-800',
      action: () => console.log('Backing up config...')
    },
    {
      id: 'purge-queue',
      name: 'Purge Queue',
      description: 'Clear all pending processing jobs',
      icon: '🗑️',
      color: 'bg-red-100 text-red-800',
      action: () => console.log('Purging queue...')
    },
    {
      id: 'force-sync',
      name: 'Force Sync',
      description: 'Force synchronization across all systems',
      icon: '⚡',
      color: 'bg-indigo-100 text-indigo-800',
      action: () => console.log('Forcing sync...')
    }
  ];

  const stageActions = [
    {
      stageId: 's3',
      name: 'AWS S3',
      actions: [
        { name: 'List Buckets', icon: '📁' },
        { name: 'Test Upload', icon: '📤' },
        { name: 'Check Permissions', icon: '🔐' }
      ]
    },
    {
      stageId: 'ipfs',
      name: 'IPFS Storage',
      actions: [
        { name: 'Pin Status', icon: '📌' },
        { name: 'Network Stats', icon: '📡' },
        { name: 'GC Cleanup', icon: '🧼' }
      ]
    },
    {
      stageId: 'monad',
      name: 'Monad Blockchain',
      actions: [
        { name: 'Check Block', icon: '🔗' },
        { name: 'Gas Prices', icon: '⛽' },
        { name: 'Contract Status', icon: '📄' }
      ]
    },
    {
      stageId: 'database',
      name: 'Database',
      actions: [
        { name: 'Run Query', icon: '📊' },
        { name: 'Check Indexes', icon: '📈' },
        { name: 'Optimize Tables', icon: '⚡' }
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {/* Quick Action Buttons */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {actions.map(action => (
            <button
              key={action.id}
              onClick={action.action}
              className={`
                flex items-center space-x-4 p-4 rounded-xl border
                hover:shadow-md transition-shadow
                ${action.color.split(' ')[0]} bg-opacity-20
              `}
            >
              <div className={`text-2xl ${action.color.split(' ')[0]} p-3 rounded-lg`}>
                {action.icon}
              </div>
              <div className="text-left">
                <h3 className="font-bold">{action.name}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stage-Specific Actions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6">Stage Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stageActions.map(stageAction => {
            const stage = stages.find(s => s.id === stageAction.stageId);
            return (
              <div key={stageAction.stageId} className="border rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`text-2xl ${stage?.status === 'healthy' ? 'text-green-500' : 
                      stage?.status === 'degraded' ? 'text-yellow-500' : 'text-red-500'}`}>
                      {stageAction.stageId === 's3' && '☁️'}
                      {stageAction.stageId === 'ipfs' && '🌐'}
                      {stageAction.stageId === 'monad' && '🔗'}
                      {stageAction.stageId === 'database' && '🗄️'}
                    </div>
                    <div>
                      <h3 className="font-bold">{stageAction.name}</h3>
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-2 ${
                          stage?.status === 'healthy' ? 'bg-green-500' : 
                          stage?.status === 'degraded' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <span className="text-sm text-gray-500 capitalize">{stage?.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {stageAction.actions.map((action, index) => (
                    <button
                      key={index}
                      className="w-full flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center space-x-3">
                        <span>{action.icon}</span>
                        <span className="text-sm">{action.name}</span>
                      </div>
                      <span className="text-gray-400">→</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emergency Actions */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-red-800">⚠️ Emergency Actions</h2>
            <p className="text-red-600">Use with caution - these actions may disrupt service</p>
          </div>
          <div className="text-2xl">🚨</div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="flex items-center justify-center space-x-3 p-4 bg-red-600 text-white rounded-lg hover:bg-red-700">
            <span>🛑</span>
            <span>Emergency Shutdown</span>
          </button>
          <button className="flex items-center justify-center space-x-3 p-4 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700">
            <span>🔧</span>
            <span>Maintenance Mode</span>
          </button>
          <button className="flex items-center justify-center space-x-3 p-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700">
            <span>📋</span>
            <span>Force Audit Log</span>
          </button>
          <button className="flex items-center justify-center space-x-3 p-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            <span>🚀</span>
            <span>Recovery Protocol</span>
          </button>
        </div>
        
        <div className="mt-6 p-4 bg-white rounded-lg border">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">📞</div>
            <div>
              <p className="font-medium">Need Help?</p>
              <p className="text-sm text-gray-600">
                Contact System Administrator: admin@soundprotocol.io
                <br />
                Emergency Line: +1 (555) 123-4567
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
