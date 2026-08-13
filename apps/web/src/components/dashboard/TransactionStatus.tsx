import React from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

const statuses = [
  { label: 'Completed', value: 1247, icon: <CheckCircle className="w-5 h-5 text-green-500" /> },
  { label: 'Processing', value: 3, icon: <Clock className="w-5 h-5 text-blue-500 animate-pulse" /> },
  { label: 'Pending', value: 2, icon: <Clock className="w-5 h-5 text-gray-400" /> },
  { label: 'Error', value: 1, icon: <AlertCircle className="w-5 h-5 text-red-500" /> },
];

const TransactionStatus: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
    {statuses.map((status, idx) => (
      <div key={idx} className="bg-white p-4 rounded-lg flex items-center gap-3 shadow-sm border border-gray-100">
        {status.icon}
        <div>
          <div className="text-2xl font-bold text-gray-900">{status.value}</div>
          <div className="text-sm text-gray-500">{status.label}</div>
        </div>
      </div>
    ))}
  </div>
);

export default TransactionStatus;
