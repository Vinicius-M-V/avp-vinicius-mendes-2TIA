import * as usuariosModel from "../models/usuariosModel.js";
import bcrypt from "bcrypt";

export async function cadastrarUsuario(req, res) {
    const { nome, email, senha } = req.body ?? {};

    if (typeof nome !== "string" || !nome.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof senha !== "string" || !senha) {
        return res.status(400).json({ message: "Nome, e-mail e senha são obrigatórios" });
    }

    const nomeNormalizado = nome.trim();
    const emailNormalizado = email.trim().toLowerCase();

    if (nomeNormalizado.length > 100 ||
        emailNormalizado.length > 191 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
        return res.status(400).json({ message: "Nome ou e-mail inválido" });
    }

    if (senha.trim().length === 0 || senha.length < 8 || Buffer.byteLength(senha, "utf8") > 72) {
        return res.status(400).json({ message: "A senha deve ter pelo menos 8 caracteres e no máximo 72 bytes" });
    }

    try {
        const senhaHash = await bcrypt.hash(senha, 10);
        const novoUsuario = await usuariosModel.criar({
            nome: nomeNormalizado,
            email: emailNormalizado,
            senhaHash
        });

        return res.status(201).json({
            message: "Usuário cadastrado com sucesso",
            usuario: novoUsuario
        });
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({ message: "Já existe um usuário com este e-mail" });
        }

        console.error("Erro ao cadastrar usuário:", error);
        return res.status(500).json({ message: "Não foi possível cadastrar o usuário" });
    }
}

export async function login(req, res) {
    const { email, senha } = req.body ?? {};

    if (typeof email !== "string" || !email.trim() ||
        typeof senha !== "string" || !senha ||
        Buffer.byteLength(senha, "utf8") > 72) {
        return res.status(400).json({ message: "E-mail e senha válidos são obrigatórios" });
    }

    try {
        const usuario = await usuariosModel.buscarPorEmail(email.trim().toLowerCase());

        if (!usuario || !(await bcrypt.compare(senha, usuario.senhaHash))) {
            return res.status(401).json({ message: "Credenciais inválidas" });
        }

        const usuarioSeguro = {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email
        };

        return res.json({
            message: "Login bem-sucedido",
            usuario: usuarioSeguro
        });
    } catch (error) {
        console.error("Erro ao autenticar usuário:", error);
        return res.status(500).json({ message: "Não foi possível realizar o login" });
    }
}