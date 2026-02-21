import React from 'react';

const RouteComparison = ({ routeData }) => {
    if (!routeData) return null;

    const { isGasless, classicQuote, uniswapXQuote, bestQuoteType } = routeData;

    const compareItemStyle = {
        padding: '16px',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        background: 'rgba(255, 255, 255, 0.02)',
        position: 'relative',
        overflow: 'hidden'
    };

    const bestItemStyle = {
        ...compareItemStyle,
        borderColor: 'var(--primary)',
        background: 'rgba(255, 0, 122, 0.05)',
    };

    return (
        <div className="glass-panel animate-fade-in" style={{ marginTop: '24px' }}>
            <div className="flex-row justify-between" style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.1rem' }}>Best Execution Analyzer</h3>
                {isGasless && <div className="badge badge-primary">⚡ UniswapX Selected</div>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {/* Classic AMM */}
                <div style={bestQuoteType === 'CLASSIC' ? bestItemStyle : compareItemStyle}>
                    {bestQuoteType === 'CLASSIC' && (
                        <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--primary)', color: 'white', fontSize: '0.7rem', padding: '4px 8px', borderBottomLeftRadius: '8px', fontWeight: 'bold' }}>
                            BEST ROUTE
                        </div>
                    )}
                    <h4 style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Classic AMM</h4>
                    <div style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '4px' }}>
                        {classicQuote ? classicQuote.outputAmount : 'N/A'}
                    </div>
                    <div className="flex-row justify-between" style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
                        <span>Network Fee</span>
                        <span>{classicQuote ? classicQuote.gasFeeUSD : 'N/A'}</span>
                    </div>
                    <div className="flex-row justify-between" style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                        <span>Price Impact</span>
                        <span style={{ color: 'var(--warning)' }}>{classicQuote ? classicQuote.priceImpact : 'N/A'}</span>
                    </div>
                </div>

                {/* UniswapX */}
                <div style={bestQuoteType === 'UNISWAPX' ? bestItemStyle : compareItemStyle}>
                    {bestQuoteType === 'UNISWAPX' && (
                        <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--primary)', color: 'white', fontSize: '0.7rem', padding: '4px 8px', borderBottomLeftRadius: '8px', fontWeight: 'bold' }}>
                            BEST ROUTE
                        </div>
                    )}
                    <h4 style={{ color: 'var(--accent)', marginBottom: '8px' }}>UniswapX (Gasless)</h4>
                    <div style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '4px' }}>
                        {uniswapXQuote ? uniswapXQuote.outputAmount : 'N/A'}
                    </div>
                    <div className="flex-row justify-between" style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
                        <span>Network Fee</span>
                        <span style={{ color: 'var(--success)', fontWeight: 600 }}>$0.00 (Gasless)</span>
                    </div>
                    <div className="flex-row justify-between" style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                        <span>MEV Protection</span>
                        <span style={{ color: 'var(--success)' }}>Yes</span>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '20px', padding: '12px', borderRadius: '8px', background: 'rgba(39, 174, 96, 0.1)', color: 'var(--success)', fontSize: '0.9rem', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ fontSize: '1.2rem' }}>💡</span>
                <div>
                    <strong>Best Execution Insight:</strong> {isGasless
                        ? "UniswapX intent saves gas and prevents MEV front-running."
                        : "Classic AMM has deeper liquidity for this pair right now."}
                </div>
            </div>
        </div>
    );
};

export default RouteComparison;
