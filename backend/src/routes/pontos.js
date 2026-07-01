const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/pontos
router.get('/', async (req, res) => {
  try {
    const { cidade, categoriaId, ativo } = req.query;
    const where = {};
    if (cidade) where.cidade = { contains: cidade };
    if (categoriaId) where.categoriaId = Number(categoriaId);
    if (ativo !== undefined) where.ativo = ativo === 'true';

    const pontos = await prisma.pontoColeta.findMany({
      where,
      include: { categoria: true, _count: { select: { descartes: true } } },
      orderBy: { nome: 'asc' },
    });
    res.json(pontos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/pontos/:id
router.get('/:id', async (req, res) => {
  try {
    const ponto = await prisma.pontoColeta.findUnique({
      where: { id: Number(req.params.id) },
      include: { categoria: true, descartes: { orderBy: { createdAt: 'desc' }, take: 10 } },
    });
    if (!ponto) return res.status(404).json({ error: 'Ponto não encontrado' });
    res.json(ponto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/pontos
router.post('/', async (req, res) => {
  try {
    const { nome, endereco, cidade, estado, cep, telefone, email, horario, latitude, longitude, descricao, categoriaId } = req.body;
    if (!nome || !endereco || !cidade || !estado || !categoriaId) {
      return res.status(400).json({ error: 'Campos obrigatórios: nome, endereco, cidade, estado, categoriaId' });
    }
    const ponto = await prisma.pontoColeta.create({
      data: { nome, endereco, cidade, estado, cep, telefone, email, horario, latitude, longitude, descricao, categoriaId: Number(categoriaId) },
      include: { categoria: true },
    });
    res.status(201).json(ponto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/pontos/:id
router.put('/:id', async (req, res) => {
  try {
    const { nome, endereco, cidade, estado, cep, telefone, email, horario, latitude, longitude, descricao, ativo, categoriaId } = req.body;
    const ponto = await prisma.pontoColeta.update({
      where: { id: Number(req.params.id) },
      data: { nome, endereco, cidade, estado, cep, telefone, email, horario, latitude, longitude, descricao, ativo, categoriaId: categoriaId ? Number(categoriaId) : undefined },
      include: { categoria: true },
    });
    res.json(ponto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/pontos/:id
router.delete('/:id', async (req, res) => {
  try {
    await prisma.pontoColeta.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: 'Ponto removido' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
