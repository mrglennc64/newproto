import React from 'react';

const ContextButtons: React.FC = () => {
    return (
        <div style={{ maxWidth: '900px', margin: '32px auto 0', display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'flex-start', justifyContent: 'center' }}>
            <div className="context-link" style={{ flex: '1 1 220px', minWidth: '220px', maxWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <a href="stim-context.html" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    background: '#f0f9ff',
                    color: '#0369a1',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    border: '1px solid #bae6fd',
                    fontWeight: 500,
                    width: '100%',
                    boxSizing: 'border-box',
                    justifyContent: 'center'
                }}>
                    <i className="fas fa-flag-sweden"></i>
                    <span>View Swedish Industry Context</span>
                </a>
                <div style={{ textAlign: 'center', marginTop: '8px', color: '#0F1B3D', fontSize: '0.98rem', fontWeight: 500, minHeight: '24px' }}>Information</div>
            </div>
            <div className="context-link" style={{ flex: '1 1 220px', minWidth: '220px', maxWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <a href="modern-publisher-context.html" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    background: '#f0f9ff',
                    color: '#0369a1',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    border: '1px solid #bae6fd',
                    fontWeight: 500,
                    width: '100%',
                    boxSizing: 'border-box',
                    justifyContent: 'center'
                }}>
                    <i className="fas fa-building"></i>
                    <span>Modern Publisher Context</span>
                </a>
                <div style={{ textAlign: 'center', marginTop: '8px', color: '#0F1B3D', fontSize: '0.98rem', fontWeight: 500, minHeight: '24px' }}>Information</div>
            </div>
            <div className="context-link" style={{ flex: '1 1 220px', minWidth: '220px', maxWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <a href="creator.html" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    background: '#f0f9ff',
                    color: '#0369a1',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    border: '1px solid #bae6fd',
                    fontWeight: 500,
                    width: '100%',
                    boxSizing: 'border-box',
                    justifyContent: 'center'
                }}>
                    <i className="fas fa-user"></i>
                    <span>Creator</span>
                </a>
                <div style={{ textAlign: 'center', marginTop: '8px', color: '#0F1B3D', fontSize: '0.98rem', fontWeight: 500, minHeight: '24px' }}>Information</div>
            </div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <div>
            <ContextButtons />
            {/* Other components or content can go here */}
        </div>
    );
};

export default App;
