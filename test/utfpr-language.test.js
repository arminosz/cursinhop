import test from 'node:test';
import assert from 'node:assert/strict';
import { validRecord } from '../server/validation.js';

const uuid = '123e4567-e89b-42d3-a456-426614174000';
const common = [
  'Inglês', 'Compreensão textual', 'Enunciado-base da questão.',
  ['Alternativa A', 'Alternativa B', 'Alternativa C', 'Alternativa D', 'Alternativa E'],
  1, 'Resolução da questão.', '', '', [],
  ['UTFPR', '2027', 'Vestibular de Verão 2027'],
  {
    ingles: {
      prompt: 'Read the text and answer the question.',
      choices: ['Option A', 'Option B', 'Option C', 'Option D', 'Option E'],
      key: 2,
      explanation: 'The English-language answer is C.'
    },
    espanhol: {
      prompt: 'Lea el texto y responda la pregunta.',
      choices: ['Opción A', 'Opción B', 'Opción C', 'Opción D', 'Opción E'],
      key: 3,
      explanation: 'La respuesta en español es D.'
    }
  }
];

test('aceita questão UTFPR com versões independentes de inglês e espanhol', () => {
  assert.equal(validRecord({ id: uuid, type: 'questao', data: common }), true);
});

test('rejeita questão UTFPR se faltar uma versão de idioma', () => {
  const data = structuredClone(common);
  delete data[10].espanhol;
  assert.equal(validRecord({ id: uuid, type: 'questao', data }), false);
});

test('rejeita gabarito fora do intervalo das alternativas em uma versão de idioma', () => {
  const data = structuredClone(common);
  data[10].ingles.key = 5;
  assert.equal(validRecord({ id: uuid, type: 'questao', data }), false);
});
