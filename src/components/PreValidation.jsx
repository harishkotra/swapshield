import React from 'react';

const PreValidation = ({ swapData, orderData, loading }) => {
    if (loading) {
        return (
            <div className="glass-panel animate-fade-in" style={{ marginTop: '16px', padding: '16px' }}>
                <div style={{ height: '40px', width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', animation: 'pulse 1.5s infinite' }}></div>
            </div>
        );
    }

    if (!swapData && !orderData) return null;

    return (
        <div className="glass-panel animate-fade-in" style={{ marginTop: '16px' }}>
            <div className="flex-row" style={{ gap: '8px', marginBottom: '16px' }}>
                <div style={{
                    width: '16px', height: '16px', borderRadius: '50%',
                    background: swapData || orderData ? 'var(--success)' : 'var(--warning)'
                }}></div>
                <h3 style={{ fontSize: '1rem' }}>Pre-Validation Status</h3>
            </div>

            <div style={{ background: 'var(--bg-dark)', padding: '16px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--text-secondary)', overflowX: 'auto', maxHeight: '150px' }}>
                {orderData ? (
                    <>
                        <span style={{ color: 'var(--accent)' }}>[Intent Validated]</span><br />
                        Order Structure generated successfully.<br />
                        Decay Time: {orderData.decayEndTime || 'Set for standard duration'}<br />
                        Awaiting User Signature.
                    </>
                ) : swapData ? (
                    <>
                        <span style={{ color: 'var(--accent)' }}>[Swap Simulated]</span><br />
                        Calldata successfully formed.<br />
                        Gas Estimate: {swapData.gasFee || 'N/A'}<br />
                        Routing Path valid. No revert expected.
                    </>
                ) : null}
            </div>
        </div>
    );
};

export default PreValidation;
