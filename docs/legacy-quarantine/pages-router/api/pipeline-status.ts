import { NextApiRequest, NextApiResponse } from 'next';

interface PipelineStatus {
  stage: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  timestamp: string;
  details: {
    fileId: string;
    fileName: string;
    fileSize: string;
    cid?: string;
    txHash?: string;
    dbRecordId?: string;
  };
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const mockStatus: PipelineStatus = {
    stage: 'monad',
    status: 'processing',
    timestamp: new Date().toISOString(),
    details: {
      fileId: 'track_789',
      fileName: 'midnight_drive.wav',
      fileSize: '45.2 MB',
      cid: 'QmXzyPcBH3R5J2L4T9KJ8H7G6F...',
      txHash: '0xabc123def456...',
      dbRecordId: 'rec_XYZ789'
    }
  };

  res.status(200).json(mockStatus);
}
