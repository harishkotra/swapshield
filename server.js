import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
const PORT = process.env.PORT || 3001;
const UNISWAP_API_URL = 'https://trade-api.uniswap.org/v1';

app.use(cors());
app.use(express.json());

// Middleware to check API key configuration
const checkApiKey = (req, res, next) => {
  if (!process.env.UNISWAP_API_KEY) {
    console.warn("WARNING: UNISWAP_API_KEY is not set in backend/.env");
  }
  next();
};

app.use(checkApiKey);

// Helper function to forward requests to Uniswap API
const proxyToUniswap = async (req, res, endpoint) => {
  try {
    const url = `${UNISWAP_API_URL}${endpoint}`;

    // Some endpoints use URL params instead of body
    const config = {
      headers: {
        'x-api-key': process.env.UNISWAP_API_KEY || 'MISSING_API_KEY',
        'Content-Type': 'application/json'
      }
    };

    // For GET requests we use params, for POST we use body
    let response;
    if (req.method === 'GET') {
      response = await axios.get(url, { ...config, params: req.query });
    } else {
      // Support specific headers like x-erc20eth-enabled if passed from frontend
      if (req.headers['x-erc20eth-enabled']) {
        config.headers['x-erc20eth-enabled'] = req.headers['x-erc20eth-enabled'];
      }
      if (req.headers['x-chained-actions-enabled']) {
        config.headers['x-chained-actions-enabled'] = req.headers['x-chained-actions-enabled'];
      }
      response = await axios.post(url, req.body, config);
    }

    res.json(response.data);
  } catch (error) {
    console.error(`Error proxying to ${endpoint}:`, error.message);
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
  }
};

// Routes
app.post('/api/quote', (req, res) => proxyToUniswap(req, res, '/quote'));
app.post('/api/swap', (req, res) => proxyToUniswap(req, res, '/swap'));
app.post('/api/order', (req, res) => proxyToUniswap(req, res, '/order'));
app.post('/api/check_approval', (req, res) => proxyToUniswap(req, res, '/check_approval'));

// Test route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SwapShield Backend is running' });
});

app.listen(PORT, () => {
  console.log(`SwapShield backend running on http://localhost:${PORT}`);
  if (!process.env.UNISWAP_API_KEY) {
    console.warn("⚠️  WARNING: UNISWAP_API_KEY not found in .env file!");
  }
});
