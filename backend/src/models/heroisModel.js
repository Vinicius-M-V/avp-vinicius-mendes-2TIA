import prisma from '../config/prisma.js';

export async function criar({ nome, primeiraAparicao }) {
    return prisma.heroi.create({
        data: {
            nome,
            primeiraAparicao
        }
    });
}

export async function listarTodos() {
    return prisma.heroi.findMany({
        orderBy: {
            id: 'asc'
        }
    });
}

export async function buscarPorId(id) {
    return prisma.heroi.findUnique({
        where: { id }
    });
}

export async function buscarPorNome(nome) {
    return prisma.heroi.findFirst({
        where: { nome }
    });
}

export async function atualizar(id, { nome, primeiraAparicao }) {
    return prisma.heroi.update({
        where: { id },
        data: {
            nome,
            primeiraAparicao
        }
    });
}

export async function deletar(id) {
    return prisma.heroi.delete({
        where: { id }
    });
}