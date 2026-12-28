// =====================================================================
// MAPA ÚNICO DOS PRESENTES — usado pelo servidor (server.js) E pelo jogo
// (src/presentes.js e src/jogo.js), para os dois nunca discordarem sobre
// qual presente aciona qual cena/evento, nem sobre a imagem de reserva.
//
// Modo jogo (fase do jornal):
//   Finger Heart .... cafe (pastilha turbo)
//   Tiny Dino ....... vento (ventania)
//   Slow Motion ..... passaros (passarada)   [também "caracol"/"snail"]
//   Capivara ........ empilhadeira (a cena do carrinho de mão saiu; o Chapéu e Bigode virou ajudante normal)
//   Rosa e o resto .. ajudante
// Fora do modo jogo:
//   Finger Heart .... garca (garça faz cocô na farda)
//   Tiny Dino ....... patrao (caminhão do patrão)
//   Capivara ........ touro
//   Slow Motion ..... diva (peruca e vestido)
// =====================================================================

const RE_ROSA = /^(rose|rosa)$/i;
const RE_FINGER = /finger\s*heart|cora[çc][aã]o com os dedos/i;
const RE_DINO = /tiny\s*din[oy]|mini\s*din[oy]/i;
const RE_SLOW = /s(l|h)ow\s*-?\s*mo(tion)?|c[âa]mera\s*lenta|snail|caracol|lesma/i;
const RE_CAPIVARA = /capybara|capivara/i;

// cenas do modo jogo (as que interrompem a fala e têm agradecimento no fim)
export const CENAS_JOGO = new Set(['cafe', 'vento', 'passaros', 'empilhadeira']);

// presente -> cena do modo jogo (pelo nome; o que não tem cena vira ajudante)
export function tipoJogoPresente(gift) {
  const g = String(gift || '');
  if (RE_ROSA.test(g.trim())) return 'ajudante';
  if (RE_FINGER.test(g)) return 'cafe';
  if (RE_DINO.test(g)) return 'vento';
  if (RE_SLOW.test(g)) return 'passaros';
  if (RE_CAPIVARA.test(g)) return 'empilhadeira';
  return 'ajudante';
}

// presente -> evento fora do modo jogo (null = agradecimento normal)
export function eventoForaJogo(gift) {
  const g = String(gift || '');
  if (RE_FINGER.test(g)) return 'garca';
  if (RE_DINO.test(g)) return 'patrao';
  if (RE_CAPIVARA.test(g)) return 'touro';
  if (RE_SLOW.test(g)) return 'diva';
  return null;
}

// imagem de reserva de cada cena do modo jogo (quando o TikTok não manda a
// imagem do presente): cada cena com a SUA figura — nunca cair no coração
// (Finger Heart) para um Tiny Dino, por exemplo.
export const IMG_CENA_JOGO = {
  cafe: 'img/coracao.png',        // Finger Heart
  vento: 'img/dino.png',          // Tiny Dino
  passaros: 'img/caracol.png',    // Slow Motion
  empilhadeira: 'img/capivara.png', // Capivara
  ajudante: 'img/rosa.png',       // Rosa e os demais
};

// imagem de reserva de cada evento fora do modo jogo
export const IMG_EVENTO = {
  garca: 'img/coracao.png',   // Finger Heart
  patrao: 'img/dino.png',     // Tiny Dino
  touro: 'img/capivara.png',  // Capivara
  diva: 'img/caracol.png',    // Slow Motion
};

// imagem de reserva a partir do nome do presente (modo jogo)
export function imgDoPresente(gift) {
  return IMG_CENA_JOGO[tipoJogoPresente(gift)] || IMG_CENA_JOGO.ajudante;
}
