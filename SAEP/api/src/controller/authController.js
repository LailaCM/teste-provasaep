const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = new PrismaClient();

module.exports = {
  register: async (req, res) => {
    const { nome, email, senha, role } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ error: "Nome, e-mail e senha são obrigatórios." });
    }

    const existente = await prisma.usuario.findUnique({ where: { email } });
    if (existente) {
      return res.status(400).json({ error: "E-mail já cadastrado." });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const novoUsuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash
      }
    });

    const token = jwt.sign(
      { userId: novoUsuario.id, nome: novoUsuario.nome, role: novoUsuario.role },
      process.env.SECRET_JWT,
      { expiresIn: '1h' }
    );

    res.status(201).json({ message: "Usuário registrado com sucesso", token });
  },

  login: async (req, res) => {
    const { email, senha } = req.body;

    const user = await prisma.usuario.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Usuário não encontrado' });

    const valid = await bcrypt.compare(senha, user.senha);
    if (!valid) return res.status(401).json({ error: 'Senha inválida' });

    const token = jwt.sign(
      { userId: user.id, nome: user.nome, role: user.role },
      process.env.SECRET_JWT,
      { expiresIn: '1h' }
    );

    res.json({ token });
  }
};
