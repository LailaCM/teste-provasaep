const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  listar: async (req, res) => {
    const mov = await prisma.movimentacao.findMany({ include: { produto: true, usuario: true } });
    res.json(mov);
  },
  criar: async (req, res) => {
    const { produtoId, tipo, quantidade } = req.body;
    if (!produtoId || !tipo || !quantidade) return res.status(400).json({ error: 'Dados incompletos' });
    const multiplicador = tipo === 'pedido' ? -1 : 1;
    const mov = await prisma.movimentacao.create({
      data: { produtoId, usuarioId: req.user.userId, tipo, quantidade, data: new Date() }
    });
    const produto = await prisma.produto.findUnique({ where: { id: produtoId } });
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
    const novaQuantidade = produto.quantidade + quantidade * multiplicador;
    await prisma.produto.update({ where: { id: produtoId }, data: { quantidade: novaQuantidade } });
    const alertaAbaixoMinimo = novaQuantidade < produto.minimo;
    res.status(201).json({ ...mov, alertaAbaixoMinimo });
  }
};

