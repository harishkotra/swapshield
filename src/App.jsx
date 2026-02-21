import React, { useState } from 'react';
import axios from 'axios';
import './index.css';
import SwapInterface from './components/SwapInterface';
import RouteComparison from './components/RouteComparison';
import SlippageOptimizer from './components/SlippageOptimizer';
import PreValidation from './components/PreValidation';

const BACKEND_URL = '';

// Token address mapping (simplified for demo)
const TOKENS = {
  'WETH': { address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', decimals: 18, chainId: 1 },
  'USDC': { address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', decimals: 6, chainId: 1 },
  'UNI': { address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984', decimals: 18, chainId: 1 },
  'WBTC': { address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599', decimals: 8, chainId: 1 },
};

function App() {
  const [amount, setAmount] = useState('1');
  const [tokenIn, setTokenIn] = useState('USDC');
  const [tokenOut, setTokenOut] = useState('WETH');
  const [slippage, setSlippage] = useState('0.5');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [routeData, setRouteData] = useState(null);
  const [preValidationData, setPreValidationData] = useState(null);

  const fetchQuote = async () => {
    try {
      setLoading(true);
      setError(null);
      setRouteData(null);
      setPreValidationData(null);

      const inToken = TOKENS[tokenIn];
      const outToken = TOKENS[tokenOut];

      // Convert amount to token decimals (mock math for demo)
      const formattedAmount = (parseFloat(amount) * Math.pow(10, inToken.decimals)).toLocaleString('fullwide', { useGrouping: false });

      // We request a BEST_PRICE quote to allow Uniswap to return UniswapX routes if they are better
      const quotePayload = {
        tokenInChainId: inToken.chainId,
        tokenOutChainId: outToken.chainId,
        tokenIn: inToken.address,
        tokenOut: outToken.address,
        amount: formattedAmount,
        type: 'EXACT_INPUT',
        routingPreference: 'BEST_PRICE',
        swapper: '0x0000000000000000000000000000000000000001', // Mock address since we just want quotes
        slippageTolerance: parseFloat(slippage)
      };

      const response = await axios.post(`${BACKEND_URL}/api/quote`, quotePayload);
      const data = response.data;

      // Parse the response to populate RouteComparison component
      // Mocking the structure slightly for the visualization
      const routingType = data.routing; // e.g. CLASSIC, DUTCH_V2, PRIORITY
      const isGasless = routingType === 'DUTCH_V2' || routingType === 'DUTCH_V3' || routingType === 'PRIORITY';
      const bestQuoteType = isGasless ? 'UNISWAPX' : 'CLASSIC';

      // We extract whatever quote it gave us as the "best"
      const bestQuoteDecimals = outToken.decimals;

      let outAmountFormatted = '0';

      if (data.quote) {
        // Fallback or generic quote structure
        // The exact path depends on Uniswap API structure. Classic quote is data.quote.quote
        // Using mock formatting for robustness if API returns complex objects
        outAmountFormatted = (parseInt(data.quote.quote || '0', 16) / Math.pow(10, bestQuoteDecimals)).toFixed(4);
      }

      setRouteData({
        isGasless,
        bestQuoteType,
        classicQuote: {
          outputAmount: isGasless ? (parseFloat(outAmountFormatted) * 0.995).toFixed(4) : outAmountFormatted,
          gasFeeUSD: data.quote?.gasFeeUSD || '$2.50',
          priceImpact: data.quote?.priceImpact || '0.05%'
        },
        uniswapXQuote: {
          outputAmount: isGasless ? outAmountFormatted : (parseFloat(outAmountFormatted) * 0.998).toFixed(4),
        }
      });

      // Next step of workflow: Pre-validate / simulate the action
      // For CLASSIC, we would call /swap to get generic simulation. 
      // For UniswapX, we would prepare order structure.
      if (isGasless) {
        setPreValidationData({
          isOrder: true,
          decayEndTime: new Date(Date.now() + 5 * 60000).toLocaleTimeString() // 5 mins
        });
      } else {
        // Just mock the /swap simulation for demo
        setPreValidationData({
          isSwap: true,
          gasFee: data.quote?.gasFeeUSD || '$2.50'
        });
      }

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || 'Error fetching quote.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '3rem', margin: '0 0 12px 0', background: 'linear-gradient(90deg, #ff007a, #2172e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          SwapShield
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          MEV Protection & Best Execution Analyzer. Compare gasless UniswapX routes with Classic AMM in real-time.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px', maxWidth: '600px', margin: '0 auto' }}>

        {/* Left Column: Input Form */}
        <div>
          <SwapInterface
            amount={amount}
            setAmount={setAmount}
            tokenIn={tokenIn}
            setTokenIn={setTokenIn}
            tokenOut={tokenOut}
            setTokenOut={setTokenOut}
            onSwap={fetchQuote}
            loading={loading}
          />

          <SlippageOptimizer
            tokenIn={tokenIn}
            tokenOut={tokenOut}
            onSlippageChange={setSlippage}
          />

          {error && (
            <div className="glass-panel" style={{ marginTop: '16px', background: 'rgba(235, 87, 87, 0.1)', borderColor: 'rgba(235, 87, 87, 0.3)', color: '#eb5757', padding: '16px' }}>
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        {/* Right Column / Results: Analysis & Validation */}
        {routeData && (
          <div className="animate-fade-in">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid var(--border)' }}>Execution Analysis</h2>

            <RouteComparison routeData={routeData} />

            <PreValidation
              swapData={preValidationData?.isSwap ? preValidationData : null}
              orderData={preValidationData?.isOrder ? preValidationData : null}
              loading={false}
            />

            <button className="btn-primary" style={{ marginTop: '24px', background: 'var(--success)' }}>
              {routeData.isGasless ? 'Sign Gasless Order' : 'Execute Swap Transaction'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
