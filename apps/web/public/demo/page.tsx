'use client';

import { useEffect } from 'react';

export default function DemoPage() {
  useEffect(() => {
    // Auto-redirect after 1 second
    const timer = setTimeout(() => {
      window.location.href = '/demo/page.html';
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0F1B3D 0%, #1E3A8A 100%)',
      color: 'white',
      padding: '20px',
      textAlign: 'center'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        padding: '40px',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        maxWidth: '500px'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'rgba(255, 215, 0, 0.2)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          border: '2px solid #FFD700'
        }}>
          <i className="fas fa-bolt" style={{ fontSize: '36px', color: '#FFD700' }}></i>
        </div>
        
        <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>⚡ SMPT</h1>
        <p style={{ opacity: 0.9, marginBottom: '30px' }}>
          Loading enhanced demo...
        </p>
        
        <div style={{
          width: '100%',
          height: '4px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '2px',
          overflow: 'hidden',
          marginBottom: '20px'
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            background: '#FFD700',
            animation: 'loading 2s ease-in-out infinite'
          }}></div>
        </div>
        
        <a 
          href="/demo/page.html"
          style={{
            display: 'inline-block',
            padding: '12px 24px',
            background: '#10B981',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            marginTop: '20px'
          }}
        >
          Click here if not redirected
        </a>
      </div>
      
      <style jsx global>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}