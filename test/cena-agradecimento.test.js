// Testes dos ajustes: Eye of the Tiger na empilhadeira e agradecimento/
// reclamação garantido ao fim de cada cena (rode: node --test test/)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const server = readFileSync(new URL('../server.js', import.meta.url), 'utf8');
const presentes = readFileSync(new URL('../src/presentes.js', import.meta.url), 'utf8');
const jogo = readFileSync(new URL('../src/jogo.js', import.meta.url), 'utf8');
const trabalho = readFileSync(new URL('../src/trabalho.js', import.meta.url), 'utf8');

test('empilhadeira: Eye of the Tiger de fundo, BC só na pausa do motorista', () => {
  const cena = presentes.slice(presentes.indexOf('function cenaEmpilhadeira'), presentes.indexOf('FESTA DO CAMINHÃO'));
  assert.match(cena, /est = 'vem'; te = 0; musica\('acao'\)/); // vem: Eye of the Tiger
  assert.match(cena, /est = 'pausa'; te = 0; musica\('bc'\)/); // pausa: Descer pra BC
  assert.match(cena, /est = 'ataca'; te = 0; musica\('acao'\)/); // ataca em diante: volta o Eye
  assert.equal((cena.match(/musica\('bc'\)/g) || []).length, 1); // BC não volta depois
  assert.doesNotMatch(cena, /musica\('tensao'\)/); // sem duas músicas brigando
  // mesma faixa do carrinho, pré-carregada
  assert.match(jogo, /nome: 'acao', url: 'sons\/acao_touro\.mp3', vol: \.38/);
  assert.match(jogo, /m\.nome === 'cafe' \|\| m\.nome === 'bc' \|\| m\.nome === 'acao'/);
});

test('fila de cenas espera o agradecimento (com timeout de segurança)', () => {
  assert.match(presentes, /esperandoAgradecimento/);
  assert.match(presentes, /function poeNaFila\(c\) \{ fila\.push\(c\); if \(!cena && !esperandoAgradecimento\) proxima\(\); \}/);
  assert.match(presentes, /Math\.min\(75000, 35000 \+ 10000 \* \(ids\.length - 1\)\)/); // timeout nunca trava
  assert.match(presentes, /function agradecimentoFim\(id\)/);
  // café que estende o turbo: todos os remetentes entram na espera
  assert.match(presentes, /\[c\.presente\]\.concat\(c\.mais \|\| \[\]\)/);
  // fim da fala pós-cena libera a próxima cena; presente novo não corta o agradecimento
  assert.match(jogo, /f\.prioridadeCena && f\.cenaId && trabalho && trabalho\.agradecimentoFim/);
  assert.match(jogo, /if \(!forca && falaAtual && falaAtual\.prioridadeCena\) return;/);
  assert.match(trabalho, /agradecimentoFim: \(id\) => pres\.agradecimentoFim\(id\)/);
});

test('modo teste agradece/reclama só na tela de teste, com presente canônico', () => {
  for (const gift of ['Finger Heart', 'Slow Motion', 'Tiny Dino', 'Capybara', 'Hat and Mustache']) {
    assert.match(jogo, new RegExp(`gift: '${gift}', qtd: 1, moedas: \\d+, teste: true`));
  }
  assert.match(presentes, /f\.cenaId = 'teste-'/); // id local p/ trava do agradecimento
  assert.match(server, /s\.data\.teste && it && it\.teste && PRESENTE_TESTE_CENA\[d\.tipo\]/);
  assert.match(server, /nome: 'teste', arroba: 'teste'/); // nome fixo, nunca arbitrário da tela
  assert.match(server, /if \(destino\) destino\.emit\('fala', fala\); else io\.emit\('fala', fala\);/);
  assert.match(jogo, /if \(f\.teste\) f\.forcaSom = true;/); // som só nesta tela
});

test('caminhão cheio agradece na hora (cena mínima), sem esperar 3 min', () => {
  assert.match(presentes, /function cenaSemCaminhao\(f, tipo\)/);
  assert.match(presentes, /if \(n <= 0\) \{ cenaSemCaminhao\(f, 'carrinho'\); return; \}/);
  assert.match(presentes, /if \(n <= 0\) \{ cenaSemCaminhao\(f, 'empilhadeira'\); return; \}/);
});

test('fala pós-cena nomeia quem mandou, com presente e cenaId certos', () => {
  assert.match(server, /item\.cenaId = id;/);
  assert.match(server, /cenaId: it\.cenaId \|\| null/);
  assert.match(server, /prioridadeCena: !!it\.depoisDoTurbo/);
  // voz com prazo: agradecimento não fica preso em Fish/Edge travado
  assert.match(server, /Promise\.race\(\[geraVoz, new Promise\(r => setTimeout\(\(\) => r\(null\), 12000\)\)\]\)/);
  for (const lista of ['AGRADECE_CAFE', 'RECLAMA_VENTO', 'RECLAMA_PASSARO', 'AGRADECE_CARRINHO', 'AGRADECE_EMPILHADEIRA']) {
    const trecho = server.slice(server.indexOf(`const ${lista}`), server.indexOf('];', server.indexOf(`const ${lista}`)));
    assert.ok(trecho.includes('${n}'), lista + ' nomeia o remetente');
  }
});
