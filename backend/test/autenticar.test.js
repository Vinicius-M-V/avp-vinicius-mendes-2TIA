import assert from "node:assert/strict";
import test from "node:test";

process.env.TOKEN_SECRETO = "to_sem_ideia_do_que_colocar_aqui";
const autenticar = (await import("../src/middlewares/autenticar.js")).default;

function executarMiddleware(authorization) {
    const resultado = { status: 200, body: null, chamouNext: false };
    const req = { headers: { authorization } };
    const res = {
        status(status) {
            resultado.status = status;
            return this;
        },
        json(body) {
            resultado.body = body;
            return this;
        }
    };

    autenticar(req, res, () => {
        resultado.chamouNext = true;
    });

    return resultado;
}

test("autoriza o Bearer token compartilhado correto", () => {
    const resultado = executarMiddleware("Bearer to_sem_ideia_do_que_colocar_aqui");
    assert.equal(resultado.chamouNext, true);
    assert.equal(resultado.status, 200);
});

test("rejeita token ausente ou diferente", () => {
    assert.equal(executarMiddleware(undefined).status, 401);
    assert.equal(executarMiddleware("Bearer incorreto").status, 401);
});
