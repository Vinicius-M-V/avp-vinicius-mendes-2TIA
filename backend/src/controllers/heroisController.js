import * as heroisModel from "../models/heroisModel.js";
import { validarDadosHeroi } from "../validators/heroiValidator.js";

export async function listarHerois(req, res) {
    try {
        const herois = await heroisModel.listarTodos();
        return res.json(herois);
    } catch (error) {
        console.error("Erro ao listar heróis:", error);
        return res.status(500).json({ message: "Erro ao listar heróis" });
    }
}

export async function buscarHeroiporId(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "ID inválido" });
    }

    try {
        const heroi = await heroisModel.buscarPorId(id);

        if (!heroi) {
            return res.status(404).json({ message: "Herói não encontrado" });
        }

        return res.json(heroi);
    } catch (error) {
        console.error("Erro ao buscar herói:", error);
        return res.status(500).json({ message: "Erro ao buscar herói" });
    }
}

export async function criarHeroi(req, res) {
    const validacao = validarDadosHeroi(req.body);
    if (validacao.error) {
        return res.status(400).json({ message: validacao.error });
    }

    try {
        const heroiExistente = await heroisModel.buscarPorNome(validacao.data.nome);
        if (heroiExistente) {
            return res.status(409).json({ message: "Já existe um herói com este nome" });
        }

        const heroi = await heroisModel.criar(validacao.data);
        return res.status(201).json({
            message: "Herói cadastrado com sucesso",
            heroi
        });
    } catch (error) {
        console.error("Erro ao cadastrar herói:", error);
        return res.status(500).json({ message: "Erro ao cadastrar herói" });
    }
}

export async function editarHeroi(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "ID inválido" });
    }

    const validacao = validarDadosHeroi(req.body, { parcial: true });
    if (validacao.error) {
        return res.status(400).json({ message: validacao.error });
    }

    try {
        const heroiExistente = await heroisModel.buscarPorId(id);
        if (!heroiExistente) {
            return res.status(404).json({ message: "Herói não encontrado" });
        }

        if (validacao.data.nome !== undefined) {
            const heroiComMesmoNome = await heroisModel.buscarPorNome(validacao.data.nome);
            if (heroiComMesmoNome && heroiComMesmoNome.id !== id) {
                return res.status(409).json({ message: "Já existe um herói com este nome" });
            }
        }

        const heroi = await heroisModel.atualizar(id, validacao.data);
        return res.json(heroi);
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ message: "Herói não encontrado" });
        }

        console.error("Erro ao atualizar herói:", error);
        return res.status(500).json({ message: "Erro ao atualizar herói" });
    }
}

export async function deletarHeroi(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "ID inválido" });
    }

    try {
        const heroiExistente = await heroisModel.buscarPorId(id);
        if (!heroiExistente) {
            return res.status(404).json({ message: "Herói não encontrado" });
        }

        await heroisModel.deletar(id);
        return res.json({ message: "Herói removido com sucesso" });
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ message: "Herói não encontrado" });
        }

        console.error("Erro ao remover herói:", error);
        return res.status(500).json({ message: "Erro ao remover herói" });
    }
}
