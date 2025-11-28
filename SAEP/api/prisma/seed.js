const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  const senha = await bcrypt.hash('senha123', 10);

  const u1 = await prisma.usuario.create({ data: { nome: 'Admin', email: 'admin@ex.com', senha }});
  const u2 = await prisma.usuario.create({ data: { nome: 'Vendedor', email: 'vend@ex.com', senha }});
  const u3 = await prisma.usuario.create({ data: { nome: 'Operador', email: 'opr@ex.com', senha }});

  const p1 = await prisma.produto.create({ data: { nome: 'Prateleira', descricao: 'MDF 80x30', custo: 50.0, quantidade: 10, minimoEstoque: 3 }});
  const p2 = await prisma.produto.create({ data: { nome: 'Armario', descricao: 'MDF 2 portas', custo: 150.0, quantidade: 5, minimoEstoque: 2 }});
  const p3 = await prisma.produto.create({ data: { nome: 'Painel TV', descricao: '120cm', custo: 200.0, quantidade: 2, minimoEstoque: 1 }});

  await prisma.movimentacao.create({
    data: {
      produtoId: p1.id,
      usuarioId: u2.id,
      tipo: 'PEDIDO',
      quantidade: 2,
      data: new Date('2025-01-10T10:00:00Z')
    }
  });
  await prisma.movimentacao.create({
    data: {
      produtoId: p2.id,
      usuarioId: u3.id,
      tipo: 'FABRICACAO',
      quantidade: 5,
      data: new Date('2025-01-11T09:30:00Z')
    }
  });
  await prisma.movimentacao.create({
    data: {
      produtoId: p3.id,
      usuarioId: u1.id,
      tipo: 'PEDIDO',
      quantidade: 1,
      data: new Date('2025-01-12T14:00:00Z')
    }
  });

  console.log('Seed finalizado');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
