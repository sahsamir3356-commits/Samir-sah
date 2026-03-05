import express from 'express';
import { createServer as createViteServer } from 'vite';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // eSewa Configuration (Defaults to Test Credentials)
  const ESEWA_SECRET_KEY = process.env.ESEWA_SECRET_KEY || '8g8M9DGZ673df78';
  const ESEWA_MERCHANT_CODE = process.env.ESEWA_MERCHANT_CODE || 'EPAYTEST';
  const ESEWA_URL = process.env.ESEWA_URL || 'https://rc-epay.esewa.com.np/api/epay/main/v2/form';

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Initiate eSewa Payment
  app.post('/api/payment/esewa/initiate', (req, res) => {
    try {
      const { amount, transaction_uuid, product_code = ESEWA_MERCHANT_CODE } = req.body;
      
      if (!amount || !transaction_uuid) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      // eSewa v2 Signature Message Format: total_amount,transaction_uuid,product_code
      const message = `total_amount=${amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
      
      const signature = crypto
        .createHmac('sha256', ESEWA_SECRET_KEY)
        .update(message)
        .digest('base64');

      res.json({
        url: ESEWA_URL,
        params: {
          amount: amount,
          tax_amount: "0",
          total_amount: amount,
          transaction_uuid: transaction_uuid,
          product_code: product_code,
          product_service_charge: "0",
          product_delivery_charge: "0",
          success_url: `${req.headers.origin}/checkout/success?gateway=esewa`,
          failure_url: `${req.headers.origin}/checkout/failure?gateway=esewa`,
          signed_field_names: "total_amount,transaction_uuid,product_code",
          signature: signature
        }
      });
    } catch (error) {
      console.error('eSewa Initiation Error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile('dist/index.html', { root: '.' });
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
