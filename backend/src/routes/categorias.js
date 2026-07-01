const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/categorias
router.get('/', async (req, res) => {
  try {
    const categorias = await prisma.categoria.findMany({
      include: { _count: { select: { pontos: true } } },
      orderBy: { nome: 'asc' },
    });
    res.json(categorias);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/categorias/:id
router.get('/:id', async (req, res) => {
  try {
    const categoria = await prisma.categoria.findUnique({
      where: { id: Number(req.params.id) },
      include: { pontos: true },
    });
    if (!categoria) return res.status(404).json({ error: 'Categoria não encontrada' });
    res.json(categoria);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/categorias
router.post('/', async (req, res) => {
  try {
    const { nome, descricao, icone } = req.body;
    if (!nome) return res.status(400).json({ error: 'Nome é obrigatório' });
    const categoria = await prisma.categoria.create({
      data: { nome, descricao, icone },
    });
    res.status(201).json(categoria);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/categorias/:id
router.put('/:id', async (req, res) => {
  try {
    const { nome, descricao, icone } = req.body;
    const categoria = await prisma.categoria.update({
      where: { id: Number(req.params.id) },
      data: { nome, descricao, icone },
    });
    res.json(categoria);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/categorias/:id
router.delete('/:id', async (req, res) => {
  try {
    await prisma.categoria.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: 'Categoria removida' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
