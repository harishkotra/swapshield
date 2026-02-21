import React, { useState, useEffect } from 'react';

const SlippageOptimizer = ({ tokenIn, tokenOut, onSlippageChange }) => {
    const [recommendedSlippage, setRecommendedSlippage] = useState('0.5');

    useEffect(() => {
        // Basic heuristic for slippage based on token pair volatility
        const stables = ['USDC', 'USDT', 'DAI'];

        if (stables.includes(tokenIn) && stables.includes(tokenOut)) {
            setRecommendedSlippage('0.1'); // Low volatility
        } else if (stables.includes(tokenIn) || stables.includes(tokenOut)) {
            setRecommendedSlippage('0.3'); // Medium volatility
        } else {
            setRecommendedSlippage('0.5'); // Common pair
        }
    }, [tokenIn, tokenOut]);

    useEffect(() => {
        onSlippageChange(recommendedSlippage);
    }, [recommendedSlippage, onSlippageChange]);

    return (
        <div className="glass-panel animate-fade-in" style={{ marginTop: '16px', padding: '16px' }}>
            <div className="flex-row justify-between" style={{ alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ background: 'var(--warning)', width: '8px', height: '8px', borderRadius: '50%' }}></div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Slippage Shield</span>
                </div>
                <div style={{ background: 'var(--bg-dark)', padding: '6px 12px', borderRadius: '16px', fontSize: '0.85rem', fontWeight: 500 }}>
                    {recommendedSlippage}% Auto
                </div>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: '8px' }}>
                Optimal slippage selected to prevent failed transactions for the {tokenIn}/{tokenOut} pair.
            </p>
        </div>
    );
};

export default SlippageOptimizer;
