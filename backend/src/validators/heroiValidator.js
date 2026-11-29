const CAMPOS = {
    nome: { maxLength: 255, label: "Nome" },
    primeiraAparicao: { maxLength: 10, label: "Primeira aparição" }
};

export function validarDadosHeroi(body, { parcial = false } = {}) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return { error: "Envie os dados do herói em um objeto JSON" };
    }

    const data = {};

    for (const [campo, configuracao] of Object.entries(CAMPOS)) {
        const valor = body[campo];

        if (valor === undefined) {
            if (!parcial) {
                return { error: `${configuracao.label} é obrigatório` };
            }
            continue;
        }

        if (typeof valor !== "string" || !valor.trim()) {
            return { error: `${configuracao.label} deve ser um texto não vazio` };
        }

        const valorNormalizado = valor.trim();
        if (valorNormalizado.length > configuracao.maxLength) {
            return { error: `${configuracao.label} deve ter no máximo ${configuracao.maxLength} caracteres` };
        }

        data[campo] = valorNormalizado;
    }

    if (parcial && Object.keys(data).length === 0) {
        return { error: "Informe ao menos um dado para atualizar" };
    }

    return { data };
}
