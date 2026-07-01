require('dotenv').config();
const express = require('express');
const cors = require('cors');

const categoriasRouter = require('./routes/categorias');
const pontosRouter = require('./routes/pontos');
const descartesRouter = require('./routes/descartes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Rotas
app.use('/api/categorias', categoriasRouter);
app.use('/api/pontos', pontosRouter);
app.use('/api/descartes', descartesRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Descarte Fácil API rodando!' });
});

app.listen(PORT, () => {
  console.log(`🟢 Servidor rodando em http://localhost:${PORT}`);
});
