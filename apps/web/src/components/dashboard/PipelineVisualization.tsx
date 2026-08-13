import React, { useState } from 'react';
import { 
  ArrowRight, 
  Cloud, 
  Database, 
  FileText, 
  Cpu,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

interface PipelineStage {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: 'pending' | 'processing' | 'completed' | 'error';
  details: {
    action: string;
    output: string;
    timestamp?: string;
  };
}

const PipelineVisualization: React.FC = () => {
  const [activeStage, setActiveStage] = useState<string>('s3');
  
  const stages: PipelineStage[] = [
    {
      id: 's3',
      title: 'AWS S3',
      description: 'File Upload & Processing Hub',
      icon: <Cloud className="w-6 h-6" />,
      status: 'completed',
      details: {
        action: 'File validation & processing',
        output: 'Processed audio file ready for IPFS',
        timestamp: '2024-01-15 14:30:22 UTC'
      }
    },
    {
      id: 'ipfs',
      title: 'IPFS',
      description: 'Permanent, Decentralized Storage',
      icon: <Database className="w-6 h-6" />,
      status: 'processing',
      details: {
        action: 'Pinning to IPFS network',
        output: 'CID: QmXzyPcBH3R5J2L4T9KJ8H7G6F...',
        timestamp: '2024-01-15 14:31:05 UTC'
      }
    },
    {
      id: 'monad',
      title: 'Monad Blockchain',
      description: 'Smart Contract Registration',
      icon: <Cpu className="w-6 h-6" />,
      status: 'pending',
      details: {
        action: 'Smart contract execution',
        output: 'Transaction hash: 0xabc...def',
        timestamp: 'Pending'
      }
    },
    {
      id: 'database',
      title: 'Indexed Database',
      description: 'Queryable State & Cache',
      icon: <FileText className="w-6 h-6" />,
      status: 'pending',
      details: {
        action: 'Data indexing & storage',
        output: 'Structured record for frontend',
        timestamp: 'Pending'
      }
    }
  ];

  const getStatusIcon = (status: PipelineStage['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-blue-500 animate-pulse" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
    }
  };

  const getStatusColor = (status: PipelineStage['status']) => {
    switch (status) {
      case 'completed': return 'border-green-500 bg-green-50';
      case 'processing': return 'border-blue-500 bg-blue-50 animate-pulse';
      case 'error': return 'border-red-500 bg-red-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          SP Transaction Pipeline
        </h1>
        <p className="text-gray-600">
          Real-time visualization of your music file's journey from upload to verifiable asset
        </p>
      </div>

      {/* Pipeline Visualization */}
      <div className="relative mb-10">
        <div className="flex items-center justify-between">
          {stages.map((stage, index) => (
            <React.Fragment key={stage.id}>
              <div className="flex flex-col items-center flex-1">
                <button
                  onClick={() => setActiveStage(stage.id)}
                  className={`flex flex-col items-center p-6 rounded-2xl border-2 ${getStatusColor(stage.status)} 
                            transition-all duration-300 hover:scale-105 hover:shadow-md w-full max-w-xs
                            ${activeStage === stage.id ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
                >
                  <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-full bg-white border-2 border-gray-200">
                    {stage.icon}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusIcon(stage.status)}
                    <h3 className="text-xl font-semibold text-gray-900">{stage.title}</h3>
                  </div>
                  <p className="text-gray-600 text-center text-sm mb-4">{stage.description}</p>
                  <div className="text-xs text-gray-500 font-mono bg-gray-100 px-3 py-1 rounded-full">
                    {stage.status.toUpperCase()}
                  </div>
                </button>
              </div>
              
              {index < stages.length - 1 && (
                <div className="flex-1 relative">
                  <div className="h-1 bg-gray-200 mx-4"></div>
                  <ArrowRight className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Active Stage Details */}
      <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {stages.find(s => s.id === activeStage)?.title} Details
          </h2>
          <div className="flex items-center gap-2">
            {getStatusIcon(stages.find(s => s.id === activeStage)?.status || 'pending')}
            <span className="text-sm font-medium text-gray-700">
              Status: {stages.find(s => s.id === activeStage)?.status.toUpperCase()}
            </span>
          </div>
        </div>
        
        {stages.find(s => s.id === activeStage) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Action
                </h4>
                <p className="text-gray-800 font-medium">
                  {stages.find(s => s.id === activeStage)!.details.action}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Output
                </h4>
                <code className="block p-3 bg-gray-900 text-green-400 rounded-lg font-mono text-sm overflow-x-auto">
                  {stages.find(s => s.id === activeStage)!.details.output}
                </code>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Technical Process
                </h4>
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <ul className="space-y-2 text-sm text-gray-700">
                    {activeStage === 's3' && (
                      <>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          File validation & malware scan
                        </li>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          Audio processing & format conversion
                        </li>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          Metadata extraction
                        </li>
                      </>
                    )}
                    {activeStage === 'ipfs' && (
                      <>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                          File chunking & content addressing
                        </li>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                          CID (Content Identifier) generation
                        </li>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                          Pinning to decentralized network
                        </li>
                      </>
                    )}
                    {activeStage === 'monad' && (
                      <>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          Smart contract method invocation
                        </li>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          On-chain metadata storage
                        </li>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          Transaction confirmation
                        </li>
                      </>
                    )}
                    {activeStage === 'database' && (
                      <>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                          Event log indexing
                        </li>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                          Structured data storage
                        </li>
                        <li className="flex items-center">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                          Cache optimization
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
              
              {stages.find(s => s.id === activeStage)!.details.timestamp && (
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Timestamp:</span>{' '}
                  {stages.find(s => s.id === activeStage)!.details.timestamp}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Pipeline Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500">Total Files Processed</div>
          <div className="text-2xl font-bold text-gray-900">1,247</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500">Avg. Processing Time</div>
          <div className="text-2xl font-bold text-gray-900">47s</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500">Success Rate</div>
          <div className="text-2xl font-bold text-green-600">99.8%</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500">Total Storage</div>
          <div className="text-2xl font-bold text-gray-900">5.2TB</div>
        </div>
      </div>
    </div>
  );
};

export default PipelineVisualization;
