import React from 'react';
import ContextButtons from '@/components/ContextButtons';

export default function ContextPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <h1 style={{ textAlign: 'center', marginTop: 32, fontSize: 28, fontWeight: 700, color: '#0F1B3D' }}>
        Industry & Role Contexts
      </h1>
      <ContextButtons />
    </div>
  );
}
