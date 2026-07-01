const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/descartes/stats/resumo  ← deve vir ANTES de /:id
router.get('/stats/resumo', async (req, res) => {
  try {
    const totalDescartes  = await prisma.descarte.count();
    const totalPontos     = await prisma.pontoColeta.count({ where: { ativo: true } });
    const totalCategorias = await prisma.categoria.count();
    res.json({ totalDescartes, totalPontos, totalCategorias });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/descartes
router.get('/', async (req, res) => {
  try {
    const { pontoColetaId } = req.query;
    const where = {};
    if (pontoColetaId) where.pontoColetaId = Number(pontoColetaId);

    const descartes = await prisma.descarte.findMany({
      where,
      include: { pontoColeta: { include: { categoria: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(descartes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/descartes/:id
router.get('/:id', async (req, res) => {
  try {
    const descarte = await prisma.descarte.findUnique({
      where: { id: Number(req.params.id) },
      include: { pontoColeta: { include: { categoria: true } } },
    });
    if (!descarte) return res.status(404).json({ error: 'Descarte não encontrado' });
    res.json(descarte);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/descartes
router.post('/', async (req, res) => {
  try {
    const { nomeUsuario, emailUsuario, item, quantidade, observacao, pontoColetaId } = req.body;
    if (!nomeUsuario || !item || !pontoColetaId) {
      return res.status(400).json({ error: 'Campos obrigatórios: nomeUsuario, item, pontoColetaId' });
    }
    const descarte = await prisma.descarte.create({
      data: { nomeUsuario, emailUsuario, item, quantidade: quantidade || 1, observacao, pontoColetaId: Number(pontoColetaId) },
      include: { pontoColeta: true },
    });
    res.status(201).json(descarte);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/descartes/:id
router.put('/:id', async (req, res) => {
  try {
    const { nomeUsuario, emailUsuario, item, quantidade, observacao, pontoColetaId } = req.body;
    const descarte = await prisma.descarte.update({
      where: { id: Number(req.params.id) },
      data: { nomeUsuario, emailUsuario, item, quantidade, observacao, pontoColetaId: pontoColetaId ? Number(pontoColetaId) : undefined },
      include: { pontoColeta: true },
    });
    res.json(descarte);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/descartes/:id
router.delete('/:id', async (req, res) => {
  try {
    await prisma.descarte.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: 'Registro removido' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
