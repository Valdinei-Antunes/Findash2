require('dotenv').config();
 
const express = require('express');
const cors    = require('cors');
const app     = express();
 
app.use(cors());
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500'],
  credentials: true
}));

const autenticar = require('./js/middleware/auth');
 
const userRoutes     = require('./js/features/user/user.routes');
const accountsRoutes = require('./js/features/accounts/accounts.routes');

app.use('/api/users',  userRoutes);
app.use('/api/contas', autenticar, accountsRoutes);
 
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`FinDash API rodando em http://localhost:${PORT}`);
});