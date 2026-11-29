import express from "express";
import { cadastrarUsuario, login } from "../controllers/usuariosController.js";

const router = express.Router();

/**
 * @swagger
 * /usuarios/cadastrar:
 *   post:
 *     summary: Cadastrar usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             nome: Vinicius
 *             email: vinicius@example.com
 *             senha: senha123
 *     responses:
 *       201:
 *         description: Usuário cadastrado sem expor o hash da senha.
 *       400:
 *         description: Dados ausentes ou inválidos.
 *       409:
 *         description: E-mail já cadastrado.
 */
router.post("/cadastrar", cadastrarUsuario);

/**
 * @swagger
 * /usuarios/login:
 *   post:
 *     summary: Entrar
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             email: vinicius@example.com
 *             senha: senha123
 *     responses:
 *       200:
 *         description: Retorna os dados públicos do usuário autenticado.
 *       400:
 *         description: Dados ausentes ou inválidos.
 *       401:
 *         description: Credenciais inválidas.
 */
router.post("/login", login);

export default router;
