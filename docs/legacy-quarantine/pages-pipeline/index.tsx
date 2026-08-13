import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PipelineVisualization from '../../components/dashboard/PipelineVisualization';
import TransactionStatus from '../../components/dashboard/TransactionStatus';

const PipelinePage: React.FC = () => {
  return (
    <DashboardLayout
      title="SP Transaction Pipeline Dashboard"
      subtitle="Real-time monitoring of the core infrastructure powering SoundProtocol"
    >
      <div className="space-y-8">
        <PipelineVisualization />
        <TransactionStatus />
        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Transactions</h2>
            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              View All →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Track
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Artist
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pipeline Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  { track: 'Midnight Drive', artist: 'ATLTrax', status: 'completed', time: '2 min ago' },
                  { track: 'Peachtree Dreams', artist: 'MJFlow', status: 'processing', time: '5 min ago' },
                  { track: 'Zone 6 Anthem', artist: 'WestSide', status: 'pending', time: '10 min ago' },
                  { track: 'Trap Symphony', artist: 'ATLTrax', status: 'completed', time: '1 hour ago' },
                  { track: 'Southern Soul', artist: 'MJFlow', status: 'error', time: '2 hours ago' },
                ].map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{item.track}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600">{item.artist}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full
                        ${item.status === 'completed' ? 'bg-green-100 text-green-800' : 
                          item.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                          item.status === 'error' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'}`}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.time}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-4">
                        View Details
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        Retry
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PipelinePage;
