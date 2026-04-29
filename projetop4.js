const express = require('express');
const fs = require('fs');
const router = express.Router();
const path = './data/categorias.json';

function lerDados() {
  return JSON.parse(fs.readFileSync(path));
}

function salvarDados(dados) {
  fs.writeFileSync(path, JSON.stringify(dados, null, 2));
}

// GET
router.get('/', (req, res) => {
  res.json(lerDados());
});

// POST
router.post('/', (req, res) => {
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ erro: 'Nome é obrigatório' });
  }

  const dados = lerDados();
  const novo = { id: Date.now(), nome };

  dados.push(novo);
  salvarDados(dados);

  res.status(201).json(novo);
});

module.exports = router;