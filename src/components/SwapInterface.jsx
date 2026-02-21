import React from 'react';

const SwapInterface = ({ amount, setAmount, tokenIn, setTokenIn, tokenOut, setTokenOut, onSwap, loading }) => {
    const TOKENS = [
        { symbol: 'WETH', address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', chainId: 1, decimals: 18 },
        { symbol: 'USDC', address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', chainId: 1, decimals: 6 },
        { symbol: 'UNI', address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984', chainId: 1, decimals: 18 },
        { symbol: 'WBTC', address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599', chainId: 1, decimals: 8 },
    ];

    return (
        <div className="glass-panel animate-fade-in" style={{ maxWidth: '480px', margin: '0 auto', padding: '24px' }}>
            <div className="flex-row justify-between" style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Swap</h2>
                <div className="badge badge-success">Gasless Enabled</div>
            </div>

            <div className="flex-col gap-sm" style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>You pay</label>
                <div className="input-container flex-row justify-between">
                    <input
                        type="number"
                        placeholder="0"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        style={{ fontSize: '2rem', width: '60%', fontWeight: 500 }}
                    />
                    <select
                        value={tokenIn}
                        onChange={(e) => setTokenIn(e.target.value)}
                        style={{
                            background: 'var(--bg-card)',
                            color: 'var(--text-main)',
                            border: '1px solid var(--border)',
                            padding: '8px 12px',
                            borderRadius: '20px',
                            fontFamily: 'var(--font-inter)',
                            fontSize: '1rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                    >
                        {TOKENS.map(t => <option key={`in-${t.symbol}`} value={t.symbol}>{t.symbol}</option>)}
                    </select>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', margin: '-12px 0', zIndex: 10, position: 'relative' }}>
                <div style={{
                    background: 'var(--bg-card)',
                    border: '4px solid var(--bg-dark)',
                    borderRadius: '12px',
                    padding: '8px',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
                    onClick={() => {
                        const temp = tokenIn;
                        setTokenIn(tokenOut);
                        setTokenOut(temp);
                    }}
                >
                    ↓
                </div>
            </div>

            <div className="flex-col gap-sm" style={{ marginBottom: '24px' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>You receive</label>
                <div className="input-container flex-row justify-between">
                    <input
                        type="text"
                        placeholder="0"
                        value={""}
                        readOnly
                        style={{ fontSize: '2rem', width: '60%', fontWeight: 500, color: 'var(--text-secondary)' }}
                    />
                    <select
                        value={tokenOut}
                        onChange={(e) => setTokenOut(e.target.value)}
                        style={{
                            background: 'var(--bg-card)',
                            color: 'var(--text-main)',
                            border: '1px solid var(--border)',
                            padding: '8px 12px',
                            borderRadius: '20px',
                            fontFamily: 'var(--font-inter)',
                            fontSize: '1rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                    >
                        {TOKENS.map(t => <option key={`out-${t.symbol}`} value={t.symbol}>{t.symbol}</option>)}
                    </select>
                </div>
            </div>

            <button
                className="btn-primary"
                onClick={onSwap}
                disabled={loading || !amount || amount <= 0 || tokenIn === tokenOut}
                style={{ opacity: (loading || !amount || amount <= 0 || tokenIn === tokenOut) ? 0.6 : 1 }}
            >
                {loading ? 'Analyzing Routes...' : 'Get Quoted Optimal Route'}
            </button>

        </div>
    );
};

export default SwapInterface;
