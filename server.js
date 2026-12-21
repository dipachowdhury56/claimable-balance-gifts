const express = require('express');
const cors = require('cors');
const StellarSdk = require('@stellar/stellar-sdk');

const app = express();
app.use(cors());
app.use(express.json());

const horizon = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');

app.get('/api/claimable/:publicKey', async (req, res) => {
  try {
    const data = await horizon.claimableBalances().claimant(req.params.publicKey).call();
    res.json(data.records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/gift/create', async (req, res) => {
  // TODO(1): Accept senderSecret, recipientPublicKey, amountXLM, unlockAfterSeconds
  // TODO(2): Build Operation.createClaimableBalance with a Claimant predicate (notBefore / beforeAbsoluteTime)
  // TODO(3): Sign and submit to Stellar Testnet Horizon
  res.status(501).json({ error: 'createClaimableBalance not implemented yet' });
});

app.post('/api/gift/claim', async (req, res) => {
  // TODO(4): Accept recipientSecret and balanceId, then submit Operation.claimClaimableBalance
  res.status(501).json({ error: 'claimClaimableBalance not implemented yet' });
});

app.listen(3107, () => console.log('Claimable Balance Gifts running on http://localhost:3107'));
