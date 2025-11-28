const express = require('express');
const router = express.Router();
const authController = require('./controller/authController');
const produtoController = require('./controller/produtoController');
const movimentacaoController = require('./controller/movimentacaoController');
const requireAuth = require('./middlewares/requireAuth');

router.post('/register', authController.register);
router.post('/login', authController.login);

router.get('/produtos', requireAuth, produtoController.listar);
router.get('/produtos/:id', requireAuth, produtoController.buscarPorId);
router.post('/produtos', requireAuth, produtoController.criar);
router.put('/produtos/:id', requireAuth, produtoController.atualizar);
router.delete('/produtos/:id', requireAuth, produtoController.remover);

// Movimentações
router.get('/movimentacoes', requireAuth, movimentacaoController.listar);
router.post('/movimentacoes', requireAuth, movimentacaoController.criar);

module.exports = router;