const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  listar: async (req, res) => {
    const produtos = await prisma.produto.findMany();
    res.json(produtos);
  },
  buscarPorId: async (req, res) => {
    const produto = await prisma.produto.findUnique({ where: { id: Number(req.params.id) } });
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json(produto);
  },
  criar: async (req, res) => {
    const { nome, descricao, custo, quantidade, minimoEstoque } = req.body;
    if (!nome || custo == null) return res.status(400).json({ error: 'Nome e custo obrigatórios' });
    const produto = await prisma.produto.create({
      data: { nome, descricao, custo: parseFloat(custo), quantidade: parseInt(quantidade || 0), minimoEstoque: parseInt(minimoEstoque || 0) }
    });
    res.status(201).json(produto);
  },
  atualizar: async (req, res) => {
    const { nome, descricao, custo, quantidade, minimoEstoque } = req.body;
    const produto = await prisma.produto.update({
      where: { id: Number(req.params.id) },
      data: { nome, descricao, custo: parseFloat(custo), quantidade: parseInt(quantidade), minimoEstoque: parseInt(minimoEstoque) }
    });
    res.json(produto);
  },
  remover: async (req, res) => {
    await prisma.produto.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: 'Produto removido' });
  }
};
