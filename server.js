const express = require('express');
const cors = require('cors');
const StellarSdk = require('@stellar/stellar-sdk');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const horizon = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
const networkPassphrase = StellarSdk.Networks.TESTNET;

app.get('/api/claimable/:publicKey', async (req, res) => {
  try {
    const data = await horizon.claimableBalances().claimant(req.params.publicKey).call();
    res.json(data.records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/gift/create', async (req, res) => {
  const { senderSecret, recipientPublicKey, amountXLM, unlockAfterSeconds = 0 } = req.body || {};
  if (!senderSecret || !recipientPublicKey || !amountXLM) {
    return res.status(400).json({ error: 'senderSecret, recipientPublicKey, amountXLM required' });
  }

  try {
    const sender = StellarSdk.Keypair.fromSecret(senderSecret);
    const acc = await horizon.loadAccount(sender.publicKey());
    const unlockAt = Math.floor(Date.now() / 1000) + Number(unlockAfterSeconds);

    const recipientPredicate = Number(unlockAfterSeconds) > 0
      ? StellarSdk.Claimant.predicateNot(StellarSdk.Claimant.predicateBeforeAbsoluteTime(String(unlockAt)))
      : StellarSdk.Claimant.predicateUnconditional();

    const claimants = [
      new StellarSdk.Claimant(recipientPublicKey, recipientPredicate),
      new StellarSdk.Claimant(sender.publicKey(), StellarSdk.Claimant.predicateUnconditional())
    ];

    const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
      .addOperation(StellarSdk.Operation.createClaimableBalance({
        claimants,
        asset: StellarSdk.Asset.native(),
        amount: String(amountXLM)
      }))
      .setTimeout(180)
      .build();

    tx.sign(sender);
    const result = await horizon.submitTransaction(tx);
    res.json({ ok: true, txHash: result.hash, unlockAt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/gift/claim', async (req, res) => {
  const { recipientSecret, balanceId } = req.body || {};
  if (!recipientSecret || !balanceId) {
    return res.status(400).json({ error: 'recipientSecret and balanceId required' });
  }

  try {
    const recipient = StellarSdk.Keypair.fromSecret(recipientSecret);
    const acc = await horizon.loadAccount(recipient.publicKey());

    const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
      .addOperation(StellarSdk.Operation.claimClaimableBalance({ balanceId }))
      .setTimeout(180)
      .build();

    tx.sign(recipient);
    const result = await horizon.submitTransaction(tx);
    res.json({ ok: true, txHash: result.hash, balanceId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3107, () => console.log('Claimable Balance Gifts running on http://localhost:3107'));
