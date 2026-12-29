import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../public/bank.js', import.meta.url), 'utf8');
const context = {};
runInNewContext(source + '\n;globalThis.__utfprExam = exam;', context);
const questions = context.__utfprExam.filter(([number]) => number >= 1 && number <= 8);
const expectedAnswers = [2, 1, 1, 2, 4, 0, 3, 1];

test('UTFPR Verão 2027 contém as questões 1 a 8 com estrutura e gabarito', () => {
  assert.deepEqual(questions.map(([number]) => number), [1, 2, 3, 4, 5, 6, 7, 8]);
  questions.forEach((row, index) => {
    const [, subject, topic, prompt, choices, key, explanation, front, back, pairs, metadata] = row;
    assert.ok(subject && topic && prompt, 'enunciado e classificação da questão ' + (index + 1));
    assert.equal(choices.length, 5, 'cinco alternativas na questão ' + (index + 1));
    assert.equal(key, expectedAnswers[index], 'gabarito oficial da questão ' + (index + 1));
    assert.ok(explanation && front && back, 'resolução e flashcard da questão ' + (index + 1));
    assert.deepEqual(pairs, []);
    assert.deepEqual(metadata.slice(0, 2), ['UTFPR', '2027']);
  });
});
