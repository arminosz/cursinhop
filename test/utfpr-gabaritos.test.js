import test from 'node:test';
import assert from 'node:assert/strict';
import { utfprAnswerKeys, utfprAnswerFor } from '../public/utfpr-gabaritos.js';

const expected = {
  'inverno-2023': { count: 60, languageStart: 13, languageEnd: 18, duration: 300 },
  'verao-2024': { count: 60, languageStart: 13, languageEnd: 18, duration: 300 },
  'inverno-2024': { count: 60, languageStart: 13, languageEnd: 18, duration: 300 },
  'verao-2025': { count: 60, languageStart: 13, languageEnd: 18, duration: 300 },
  'verao-2027': { count: 40, languageStart: 9, languageEnd: 12, duration: 240 }
};

test('todas as edições UTFPR têm cobertura integral de questões', () => {
  assert.deepEqual(Object.keys(utfprAnswerKeys).sort(), Object.keys(expected).sort());

  for (const [edition, spec] of Object.entries(expected)) {
    const exam = utfprAnswerKeys[edition];
    assert.equal(exam.questionCount, spec.count, edition);
    assert.equal(exam.durationMinutes, spec.duration, edition);

    const languageNumbers = Array.from(
      { length: spec.languageEnd - spec.languageStart + 1 },
      (_, i) => spec.languageStart + i
    );
    assert.deepEqual(
      Object.keys(exam.languages).map(Number).sort((a, b) => a - b),
      languageNumbers,
      edition + ' — questões de língua estrangeira'
    );

    const regularNumbers = Object.keys(exam.answers).map(Number).sort((a, b) => a - b);
    const allNumbers = [...regularNumbers, ...languageNumbers].sort((a, b) => a - b);
    assert.deepEqual(
      allNumbers,
      Array.from({ length: spec.count }, (_, i) => i + 1),
      edition + ' — numeração completa, sem lacunas ou duplicações'
    );

    for (const [number, answer] of Object.entries(exam.answers)) {
      assert.ok(Number.isInteger(answer) && answer >= -1 && answer <= 4,
        edition + ' — gabarito inválido na questão ' + number);
    }
    for (const [number, pair] of Object.entries(exam.languages)) {
      assert.deepEqual(Object.keys(pair).sort(), ['espanhol', 'ingles'],
        edition + ' — idiomas incompletos na questão ' + number);
      for (const [language, answer] of Object.entries(pair)) {
        assert.ok(Number.isInteger(answer) && answer >= -1 && answer <= 4,
          edition + ' — gabarito inválido em ' + language + ', questão ' + number);
      }
    }
  }
});

test('questões de língua estrangeira exigem idioma explícito', () => {
  assert.equal(utfprAnswerFor('verao-2027', 9), undefined);
  assert.equal(utfprAnswerFor('verao-2027', 9, 'ingles'), 1);
  assert.equal(utfprAnswerFor('verao-2027', 9, 'espanhol'), 2);
  assert.equal(utfprAnswerFor('inverno-2023', 13, 'ingles'), 1);
  assert.equal(utfprAnswerFor('inverno-2023', 13, 'espanhol'), 4);
});

test('questões anuladas são representadas por -1', () => {
  assert.equal(utfprAnswerFor('inverno-2023', 58), -1);
  assert.equal(utfprAnswerFor('verao-2024', 52), -1);
  assert.equal(utfprAnswerFor('inverno-2024', 22), -1);
  assert.equal(utfprAnswerFor('verao-2025', 51), -1);
  assert.equal(utfprAnswerFor('verao-2027', 15), -1);
});
