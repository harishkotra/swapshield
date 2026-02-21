# 🛡️ SwapShield

**MEV Protection & Best Execution Analyzer** built with the [Uniswap Trading API](https://docs.uniswap.org/).

SwapShield is a unified full-stack React & Node.js application that empowers users with intelligent routing data. By comparing Classic AMM execution against zero-gas UniswapX intents in real-time, it guarantees the best price execution while protecting against MEV front-running and failed transactions.

<img width="1589" height="1529" alt="screencapture-localhost-5173-2026-02-21-18_43_59" src="https://github.com/user-attachments/assets/d2cade52-f001-4e7e-99b2-f02126f1d5e5" />


## ✨ Key Features

* **Route Comparison Dashboard**: A side-by-side view of Classic AMM vs UniswapX quotes, giving users transparent visibility into expected execution quality and network fees.
* **Gasless Swap Aggregator**: Automatically identifies when routing through UniswapX saves gas (especially valuable for L2s) and eliminates ETH gas requirements.
* **Slippage Shield Automator**: Dynamically recommends optimal slippage based on pair volatility (e.g., 0.1% for stablecoins, higher for volatile pairs) to prevent unnecessary transaction reverts.
* **Pre-Validation Engine**: Simulates the transaction using the `/swap` endpoint to pre-validate routing before the user ever signs a transaction, providing confidence in execution.

## 🏗️ Architecture

SwapShield uses a unified monolithic architecture for simplicity. A Vite React frontend interfaces with a Node.js Express backend proxy. This proxy securely manages the `UNISWAP_API_KEY` and forwards requests to the live Uniswap API.

```mermaid
graph TD
    Client[User Browser / React Frontend] -->|1. Select Pair & Amount| UI[SwapShield UI]
    UI -->|2. Request Quote| Proxy[Node.js Express Proxy]
    Proxy -->|3. Add API Key Auth| API[Uniswap Trading API]
    API -->|4. Return Quote Data| Proxy
    Proxy -->|5. Forward Data| UI
    UI -->|6. Display Classic vs UniswapX| User((User))
    
    subgraph Frontend [React + Vite]
        UI
        Slippage[Slippage Optimizer]
        PreVal[Pre-Validation Simulator]
    end
    
    subgraph Backend [Node.js Server]
        Proxy
    end
    
    subgraph Uniswap Infrastructure
        API
    end
    
    UI <--> Slippage
    UI <--> PreVal
```

## 🔌 How It Leverages the Uniswap API

SwapShield relies heavily on the robust endpoints provided by the Uniswap Trading API `https://trade-api.uniswap.org/v1`:

1.  **`/quote`**: The core of the application. We pass `routingPreference: 'BEST_PRICE'` to force the API to search both Classic AMM and gasless UniswapX intents (like `DUTCH_V2`). We then parse the response to display a side-by-side comparison of `routing: CLASSIC` versus gasless execution.
2.  **`/swap`**: Used in our "Pre-Validation" step. We verify that the calldata generated for a Classic swap will not revert given current network conditions.
3.  **`/order`**: Used when a gasless route is selected. It prepares the UniswapX intent structure (including the `decayEndTime`) that the swapper can sign.
4.  **`/check_approval`**: *(Available)* Easily checks if Permit2 or direct ERC20 approvals are required before executing the swap.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- A [Uniswap API Key](https://developers.uniswap.org/dashboard)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/harishkotra/swapshield.git
   cd swapshield
   ```

2. Install dependencies (this installs for both frontend and backend):
   ```bash
   npm install
   ```

3. Configure your API key:
   - Copy `.env.example` to `.env`
   - Add your Uniswap API key:
     ```env
     UNISWAP_API_KEY=your_actual_key_here
     ```

4. Start the application:
   ```bash
   npm run dev
   ```
   This will concurrently start the Vite frontend (`http://localhost:5173`) and the Express Node.js proxy (`http://localhost:3001`).

## 🛠️ Built With
- **Frontend**: React, Vite, Vanilla CSS (Glassmorphism design)
- **Backend**: Node.js, Express, Axios
- **API Engine**: Uniswap V1 Trading API
