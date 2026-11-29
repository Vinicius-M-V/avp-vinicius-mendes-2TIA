import assert from "node:assert/strict";
import test from "node:test";
import { validarDadosHeroi } from "../src/validators/heroiValidator.js";

test("valida e normaliza os campos obrigatórios do cadastro", () => {
    assert.deepEqual(
        validarDadosHeroi({ nome: "  Batman  ", primeiraAparicao: " 1939 " }),
        { data: { nome: "Batman", primeiraAparicao: "1939" } }
    );
});

test("rejeita corpo ausente, campos vazios e valores que não sejam texto", () => {
    assert.equal(validarDadosHeroi(null).error, "Envie os dados do herói em um objeto JSON");
    assert.equal(validarDadosHeroi({ nome: " ", primeiraAparicao: "1939" }).error, "Nome deve ser um texto não vazio");
    assert.equal(validarDadosHeroi({ nome: "Batman", primeiraAparicao: 1939 }).error, "Primeira aparição deve ser um texto não vazio");
});

test("rejeita campos que excedem os limites do schema", () => {
    assert.match(
        validarDadosHeroi({ nome: "B".repeat(256), primeiraAparicao: "1939" }).error,
        /no máximo 255 caracteres/
    );
    assert.match(
        validarDadosHeroi({ nome: "Batman", primeiraAparicao: "1".repeat(11) }).error,
        /no máximo 10 caracteres/
    );
});

test("permite atualização parcial, mas exige ao menos um campo válido", () => {
    assert.deepEqual(
        validarDadosHeroi({ nome: "  Batman  " }, { parcial: true }),
        { data: { nome: "Batman" } }
    );
    assert.match(validarDadosHeroi({}, { parcial: true }).error, /ao menos um dado/);
    assert.match(validarDadosHeroi({ nome: null }, { parcial: true }).error, /texto não vazio/);
});
