import * as heroisModel from "../models/heroisModel.js";

export async function listarHerois(req, res) {
    try {
        const herois = await heroisModel.listarTodos();
        return res.json(herois);
    } catch (error) {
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
        return res.status(500).json({ message: "Erro ao buscar herói" });
    }
}

export async function criarHeroi(req, res) {
    const { nome, primeiraAparicao } = req.body;

    if (!nome || !primeiraAparicao) {
        return res.status(400).json({ message: "Nome e primeira aparição são obrigatórios" });
    }

    try {
        const heroi = await heroisModel.criar({ nome, primeiraAparicao });

        return res.status(201).json({
            mensagem: "Herói cadastrado com sucesso",
            heroi
        });
    } catch (error) {
        return res.status(500).json({ message: "Erro ao cadastrar herói" });
    }
}

export async function editarHeroi(req, res) {
    const id = Number(req.params.id);
    const { nome, primeiraAparicao } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "ID inválido" });
    }

    if (nome === undefined && primeiraAparicao === undefined) {
        return res.status(400).json({ message: "Informe ao menos um dado para atualizar" });
    }

    try {
        const heroiExistente = await heroisModel.buscarPorId(id);

        if (!heroiExistente) {
            return res.status(404).json({ message: "Herói não encontrado" });
        }

        const heroi = await heroisModel.atualizar(id, { nome, primeiraAparicao });
        return res.json(heroi);
    } catch (error) {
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
        return res.status(500).json({ message: "Erro ao remover herói" });
    }
}