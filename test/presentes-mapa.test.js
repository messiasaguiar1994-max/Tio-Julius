// Testes do mapa de presentes (rode: node --test test/presentes-mapa.test.js)
// Garante que cada presente aciona a sua cena/evento e que a imagem de
// reserva é a do presente certo (Tiny Dino nunca vira Finger Heart).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tipoJogoPresente, eventoForaJogo, IMG_CENA_JOGO, IMG_EVENTO, imgDoPresente, CENAS_JOGO } from '../presentes-mapa.js';

const JOGO = [
  ['Finger Heart', 'cafe'],
  ['Coração com os Dedos', 'cafe'],
  ['Tiny Dino', 'vento'],
  ['Mini Dino', 'vento'],
  ['Slow Motion', 'passaros'],
  ['Show Motion', 'passaros'],
  ['Câmera Lenta', 'passaros'],
  ['Snail', 'passaros'],
  ['Caracol', 'passaros'],
  ['Capybara', 'carrinho'],
  ['Capivara', 'carrinho'],
  ['Hat and Mustache', 'empilhadeira'],
  ['Hat & Mustache', 'empilhadeira'],
  ['Chapéu e Bigode', 'empilhadeira'],
  ['Rose', 'ajudante'],
  ['Rosa', 'ajudante'],
  ['GG', 'ajudante'],
  ['Galaxy', 'ajudante'],
  ['', 'ajudante'],
  [null, 'ajudante'],
];

const FORA = [
  ['Finger Heart', 'garca'],
  ['Tiny Dino', 'patrao'],
  ['Mini Dino', 'patrao'],
  ['Capybara', 'touro'],
  ['Capivara', 'touro'],
  ['Slow Motion', 'diva'],
  ['Caracol', 'diva'],
  ['Rose', null],
  ['Hat and Mustache', null],
  ['GG', null],
  ['', null],
];

test('modo jogo: cada presente aciona a sua cena', () => {
  for (const [gift, esperado] of JOGO) assert.equal(tipoJogoPresente(gift), esperado, gift);
});

test('fora do modo jogo: cada presente aciona o seu evento', () => {
  for (const [gift, esperado] of FORA) assert.equal(eventoForaJogo(gift), esperado, gift);
});

test('toda cena do modo jogo está em CENAS_JOGO (e ajudante não)', () => {
  for (const [, tipo] of JOGO) {
    if (tipo === 'ajudante') assert.equal(CENAS_JOGO.has(tipo), false);
    else assert.equal(CENAS_JOGO.has(tipo), true, tipo);
  }
});

test('imagem de reserva é a do presente certo (Tiny Dino != Finger Heart)', () => {
  assert.equal(imgDoPresente('Tiny Dino'), 'img/dino.png');
  assert.equal(imgDoPresente('Finger Heart'), 'img/coracao.png');
  assert.notEqual(imgDoPresente('Tiny Dino'), imgDoPresente('Finger Heart'));
  assert.equal(imgDoPresente('Slow Motion'), 'img/caracol.png');
  assert.equal(imgDoPresente('Capybara'), 'img/capivara.png');
  assert.equal(imgDoPresente('Hat and Mustache'), 'img/g_chapeu.png');
  assert.equal(imgDoPresente('Rose'), 'img/rosa.png');
  // nenhuma cena fica sem imagem, e as imagens das cenas são todas distintas
  const imgs = [...CENAS_JOGO].map(t => IMG_CENA_JOGO[t]);
  assert.ok(imgs.every(Boolean));
  assert.equal(new Set(imgs).size, imgs.length);
  const evs = Object.values(IMG_EVENTO);
  assert.equal(new Set(evs).size, evs.length);
  assert.equal(IMG_EVENTO.patrao, 'img/dino.png');
  assert.equal(IMG_EVENTO.garca, 'img/coracao.png');
});

test('servidor e cliente usam o mesmo mapa (sem cópia das regex)', () => {
  const server = readFileSync(new URL('../server.js', import.meta.url), 'utf8');
  const presentes = readFileSync(new URL('../src/presentes.js', import.meta.url), 'utf8');
  const jogo = readFileSync(new URL('../src/jogo.js', import.meta.url), 'utf8');
  assert.match(server, /from '\.\/presentes-mapa\.js'/);
  assert.match(presentes, /from '\.\.\/presentes-mapa\.js'/);
  assert.match(jogo, /from '\.\.\/presentes-mapa\.js'/);
  // as regex de presente só vivem no mapa: nada de cópia divergente
  for (const src of [server, presentes]) {
    assert.doesNotMatch(src, /finger\\s\*heart\|cora/);
    assert.doesNotMatch(src, /tiny\\s\*din/);
  }
  // modo teste do servidor não força mais 'ajudante' para presente de cena
  assert.doesNotMatch(server, /evJogo: 'ajudante'/);
});
