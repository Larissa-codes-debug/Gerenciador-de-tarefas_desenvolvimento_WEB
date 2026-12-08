const test = require('node:test');
const assert = require('node:assert/strict');
const { validarAmbiente } = require('../config/env');

function ambienteValido() {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'a'.repeat(64);
  process.env.POSTGRES_PASSWORD = 'senha-postgres-forte';
  process.env.MONGODB_URI = 'mongodb://localhost:27017/gerenciador_tarefas';
  process.env.ACCESS_TOKEN_ISSUER = 'gerenciador-tarefas';
  process.env.ACCESS_TOKEN_AUDIENCE = 'gerenciador-tarefas-client';
}

test('aceita ambiente com segredos e conexões configurados', () => {
  ambienteValido();
  assert.doesNotThrow(() => validarAmbiente());
});

test('rejeita JWT_SECRET curto', () => {
  ambienteValido();
  process.env.JWT_SECRET = 'curto';
  assert.throws(() => validarAmbiente(), /JWT_SECRET/);
});

test('rejeita senha do PostgreSQL ausente', () => {
  ambienteValido();
  delete process.env.POSTGRES_PASSWORD;
  assert.throws(() => validarAmbiente(), /POSTGRES_PASSWORD/);
});

test('rejeita URI do MongoDB ausente', () => {
  ambienteValido();
  delete process.env.MONGODB_URI;
  assert.throws(() => validarAmbiente(), /MONGODB_URI/);
});

test('exige CORS_ORIGINS em produção', () => {
  ambienteValido();
  process.env.NODE_ENV = 'production';
  delete process.env.CORS_ORIGINS;
  assert.throws(() => validarAmbiente(), /CORS_ORIGINS/);
});

test('rejeita segredo JWT de exemplo mesmo quando tem comprimento suficiente', () => {
  ambienteValido();
  process.env.JWT_SECRET = 'SUBSTITUA_POR_UMA_CHAVE_ALEATORIA_FORTE_123456';
  assert.throws(() => validarAmbiente(), /JWT_SECRET/);
});
