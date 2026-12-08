const test = require('node:test');
const assert = require('node:assert/strict');
const { hashSenha, compararSenha } = require('../utils/password');

test('armazena senha em hash e valida a senha original', async () => {
  const senha = 'Senha-Forte-2026!#';
  const hash = await hashSenha(senha);
  assert.notEqual(hash, senha);
  assert.match(hash, /^\$2[aby]\$/);
  assert.equal(await compararSenha(senha, hash), true);
  assert.equal(await compararSenha('senha-incorreta', hash), false);
});
