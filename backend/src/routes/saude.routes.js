// Rota do desafio: /api/saude-financeira (protegida pelo middleware autenticar)
const express = require('express');
const SaudeFinanceira = require('../models/SaudeFinanceira');
const v = require('../models/financeiroValidacoes');
const { hojeISO } = require('../models/periodos');

const router = express.Router();

// GET /api/saude-financeira?meses=3&projecao=6
// meses: meses completos usados como base (1 a 12); projecao: meses projetados a partir do atual (1 a 12)
router.get('/', async (req, res) => {
  const meses = v.inteiro(req.query.meses ?? 3, 'meses', 1, 12);
  const projecao = v.inteiro(req.query.projecao ?? 6, 'projecao', 1, 12);
  res.json(await SaudeFinanceira.analisar(req.usuarioId, hojeISO(), meses, projecao));
});

module.exports = router;
