const test = require('node:test');
const assert = require('node:assert/strict');
const { cabecalhosSeguros, limitarRequisicoes } = require('../src/middlewares/securityMiddleware');

function respostaFake() {
  const headers = {};
  return {
    headers,
    statusCode: 200,
    body: undefined,
    setHeader(nome, valor) { headers[nome] = valor; return this; },
    status(codigo) { this.statusCode = codigo; return this; },
    json(valor) { this.body = valor; return this; }
  };
}

test('adiciona cabeçalhos HTTP de proteção', () => {
  const res = respostaFake();
  cabecalhosSeguros({}, res, () => {});
  assert.equal(res.headers['X-Content-Type-Options'], 'nosniff');
  assert.equal(res.headers['X-Frame-Options'], 'DENY');
  assert.equal(res.headers['Cache-Control'], 'no-store');
});

test('limita requisições acima do máximo configurado', () => {
  const middleware = limitarRequisicoes({ janelaMs: 60000, max: 1 });
  const req = { ip: '192.0.2.10', baseUrl: '/teste-unico', path: '/recurso' };
  const primeira = respostaFake();
  let chamadaNext = false;
  middleware(req, primeira, () => { chamadaNext = true; });
  assert.equal(chamadaNext, true);

  const segunda = respostaFake();
  middleware(req, segunda, () => { throw new Error('next não deveria ser chamado'); });
  assert.equal(segunda.statusCode, 429);
});
