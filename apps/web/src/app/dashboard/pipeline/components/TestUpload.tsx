"use client";

import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';

interface TestResult {
  stage: string;
  success: boolean;
  duration: number;
  error?: string;
  data?: any;
}

export function TestUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);
  const [config, setConfig] = useState({
    testS3: true,
    testIPFS: true,
    testBlockchain: true,
    testDatabase: true,
    parallel: false,
    verifyIntegrity: true
  });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'audio/*': ['.mp3', '.wav'],
      'image/*': ['.jpg', '.png'],
      'text/plain': ['.txt']
    },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
      }
    },
    multiple: false
  });

  const simulateTest = async (stage: string): Promise<TestResult> => {
    await new Promise(resolve => setTimeout(resolve, Math.random() * 2000 + 1000));
    
    const success = Math.random() > 0.2; // 80% success rate for simulation
    const duration = Math.random() * 1500 + 500;
    
    if (!success) {
      return {
        stage,
        success: false,
        duration,
        error: `Test failed for ${stage}: Simulated error`
      };
    }
    
    const mockData = {
      s3: { bucket: 'soundprotocol-test', key: `test/${Date.now()}.tmp`, url: 'https://s3.amazonaws.com/test' },
      ipfs: { cid: 'QmTest1234567890', size: file?.size || 0, pinned: true },
      blockchain: { txHash: '0x1234567890abcdef', block: 123456, gasUsed: 21000 },
      database: { id: 'test_' + Date.now(), indexed: true, timestamp: new Date().toISOString() }
    };
    
    return {
      stage,
      success: true,
      duration,
      data: mockData[stage as keyof typeof mockData]
    };
  };

  const runPipelineTest = async () => {
    if (!file) {
      alert('Please select a file first');
      return;
    }
    
    setTesting(true);
    setResults([]);
    
    const stages = [];
    if (config.testS3) stages.push('s3');
    if (config.testIPFS) stages.push('ipfs');
    if (config.testBlockchain) stages.push('blockchain');
    if (config.testDatabase) stages.push('database');
    
    try {
      if (config.parallel) {
        // Run tests in parallel
        const promises = stages.map(stage => simulateTest(stage));
        const stageResults = await Promise.all(promises);
        setResults(stageResults);
      } else {
        // Run tests sequentially
        for (const stage of stages) {
          const result = await simulateTest(stage);
          setResults(prev => [...prev, result]);
        }
      }
    } catch (error) {
      console.error('Test failed:', error);
    } finally {
      setTesting(false);
    }
  };

  const getOverallStatus = () => {
    if (results.length === 0) return 'pending';
    const failed = results.filter(r => !r.success).length;
    if (failed === 0) return 'success';
    if (failed === results.length) return 'failed';
    return 'partial';
  };

  return (
    <div className="space-y-8">
      {/* File Selection */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6">Test File Upload</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="font-medium mb-3">Select Test File</h3>
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
                transition-colors
                ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
              `}
            >
              <input {...getInputProps()} />
              <div className="text-4xl mb-4">📤</div>
              <p className="text-lg font-medium">
                {isDragActive ? 'Drop test file here...' : 'Drag & drop test file'}
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Use a small file for testing (max 10MB)
              </p>
              <button className="mt-4 px-6 py-3 bg-black text-white rounded-lg font-medium">
                Browse Files
              </button>
            </div>
            
            {file && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">📄</div>
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        {(file.size / 1024).toFixed(1)} KB • {file.type}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setFile(null)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Test Configuration */}
          <div>
            <h3 className="font-medium mb-3">Test Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <label className="flex items-center space-x-3 p-3 border rounded-lg">
                <input
                  type="checkbox"
                  checked={config.testS3}
                  onChange={(e) => setConfig({...config, testS3: e.target.checked})}
                  className="h-5 w-5"
                />
                <div>
                  <p className="font-medium">AWS S3</p>
                  <p className="text-sm text-gray-500">Test upload to S3 storage</p>
                </div>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border rounded-lg">
                <input
                  type="checkbox"
                  checked={config.testIPFS}
                  onChange={(e) => setConfig({...config, testIPFS: e.target.checked})}
                  className="h-5 w-5"
                />
                <div>
                  <p className="font-medium">IPFS Storage</p>
                  <p className="text-sm text-gray-500">Test IPFS pinning</p>
                </div>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border rounded-lg">
                <input
                  type="checkbox"
                  checked={config.testBlockchain}
                  onChange={(e) => setConfig({...config, testBlockchain: e.target.checked})}
                  className="h-5 w-5"
                />
                <div>
                  <p className="font-medium">Blockchain</p>
                  <p className="text-sm text-gray-500">Test smart contract registration</p>
                </div>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border rounded-lg">
                <input
                  type="checkbox"
                  checked={config.testDatabase}
                  onChange={(e) => setConfig({...config, testDatabase: e.target.checked})}
                  className="h-5 w-5"
                />
                <div>
                  <p className="font-medium">Database</p>
                  <p className="text-sm text-gray-500">Test indexing and storage</p>
                </div>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border rounded-lg">
                <input
                  type="checkbox"
                  checked={config.parallel}
                  onChange={(e) => setConfig({...config, parallel: e.target.checked})}
                  className="h-5 w-5"
                />
                <div>
                  <p className="font-medium">Parallel Tests</p>
                  <p className="text-sm text-gray-500">Run tests concurrently</p>
                </div>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border rounded-lg">
                <input
                  type="checkbox"
                  checked={config.verifyIntegrity}
                  onChange={(e) => setConfig({...config, verifyIntegrity: e.target.checked})}
                  className="h-5 w-5"
                />
                <div>
                  <p className="font-medium">Verify Integrity</p>
                  <p className="text-sm text-gray-500">Check file hashes match</p>
                </div>
              </label>
            </div>
          </div>
          
          {/* Run Test Button */}
          <div className="flex justify-center">
            <button
              onClick={runPipelineTest}
              disabled={!file || testing}
              className={`
                px-8 py-4 rounded-lg font-bold text-lg
                ${testing ? 'bg-gray-400' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90'}
                text-white transition-opacity flex items-center space-x-3
              `}
            >
              {testing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Testing Pipeline...</span>
                </>
              ) : (
                <>
                  <span>🚀</span>
                  <span>Run Pipeline Test</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Test Results */}
      {(results.length > 0 || testing) && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-6">Test Results</h2>
          
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">Overall Status</h3>
              <span className={`
                px-3 py-1 rounded-full text-sm font-medium
                ${getOverallStatus() === 'success' ? 'bg-green-100 text-green-800' :
                  getOverallStatus() === 'failed' ? 'bg-red-100 text-red-800' :
                  getOverallStatus() === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'}
              `}>
                {getOverallStatus() === 'success' ? '✅ All Tests Passed' :
                 getOverallStatus() === 'failed' ? '❌ All Tests Failed' :
                 getOverallStatus() === 'partial' ? '⚠️ Partial Success' :
                 '⏳ Pending'}
              </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-green-500"
                style={{ 
                  width: `${results.length > 0 ? 
                    (results.filter(r => r.success).length / results.length) * 100 : 0}%` 
                }}
              />
            </div>
          </div>
          
          <div className="space-y-4">
            {results.map((result, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  result.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className={`text-xl ${result.success ? 'text-green-600' : 'text-red-600'}`}>
                      {result.success ? '✅' : '❌'}
                    </div>
                    <div>
                      <h4 className="font-bold">
                        {result.stage.toUpperCase()}
                        <span className="ml-2 text-xs px-2 py-1 bg-gray-100 rounded">
                          {result.duration.toFixed(0)}ms
                        </span>
                      </h4>
                      <p className="text-sm text-gray-600">
                        {result.success ? 'Test completed successfully' : result.error}
                      </p>
                    </div>
                  </div>
                  
                  {result.data && (
                    <button
                      onClick={() => console.log('Data:', result.data)}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      View Data
                    </button>
                  )}
                </div>
                
                {result.data && (
                  <div className="mt-3 p-3 bg-white rounded border">
                    <pre className="text-xs overflow-x-auto">
                      {JSON.stringify(result.data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ))}
            
            {testing && results.length < 4 && (
              <div className="p-4 rounded-lg border border-blue-200 bg-blue-50">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <div>
                    <h4 className="font-bold">Running Tests...</h4>
                    <p className="text-sm text-gray-600">
                      Testing {['S3', 'IPFS', 'Blockchain', 'Database'].filter((_, i) => !results[i])[0]} stage
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {results.length > 0 && (
            <div className="mt-8 flex justify-end space-x-4">
              <button className="px-4 py-2 border rounded-lg font-medium">
                Export Results
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">
                Run Again
              </button>
            </div>
          )}
        </div>
      )}
      
      {/* Test History */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-6">Recent Test History</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3 font-medium">Time</th>
                <th className="text-left p-3 font-medium">File</th>
                <th className="text-left p-3 font-medium">Stages</th>
                <th className="text-left p-3 font-medium">Result</th>
                <th className="text-left p-3 font-medium">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {[
                { time: '5 min ago', file: 'test.mp3', stages: 4, result: 'success', duration: '3.2s' },
                { time: '12 min ago', file: 'image.jpg', stages: 3, result: 'partial', duration: '2.8s' },
                { time: '25 min ago', file: 'document.txt', stages: 4, result: 'success', duration: '4.1s' },
                { time: '1 hour ago', file: 'audio.wav', stages: 2, result: 'failed', duration: '1.5s' },
                { time: '2 hours ago', file: 'test.zip', stages: 4, result: 'success', duration: '5.3s' }
              ].map((test, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="p-3">{test.time}</td>
                  <td className="p-3 font-medium">{test.file}</td>
                  <td className="p-3">
                    <div className="flex space-x-1">
                      {Array.from({ length: test.stages }, (_, i) => (
                        <div key={i} className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      ))}
                    </div>
                  </td>
                  <td className="p-3">
                    <span className={`
                      px-2 py-1 rounded text-xs font-medium
                      ${test.result === 'success' ? 'bg-green-100 text-green-800' :
                        test.result === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'}
                    `}>
                      {test.result}
                    </span>
                  </td>
                  <td className="p-3">{test.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
