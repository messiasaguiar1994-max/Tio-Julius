// =====================================================================
// RUA DE COMÉRCIO (modo jogo): o quarteirão do trabalho vira uma rua de lojinhas
// anos 80 — vitrines, toldos listrados, placas, banca de frutas, carrinho de
// cachorro-quente, banco e vasos. À noite as placas e vitrines acendem.
// Tudo mesclado em poucas malhas (leve para o PC).
// =====================================================================
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const LOJAS_DIR = [ // lado da banca (o que aparece atrás do tio quase o tempo todo)
  ['BAKERY', '#b45309', 'pao'], ['GROCERY', '#15803d', 'lata'], ['BARBER SHOP', '#1d4ed8', 'barbeiro'],
  ['RECORDS', '#7c3aed', 'disco'], ['PIZZA', '#b91c1c', 'pizza'], ['SHOES', '#92400e', 'sapato'],
];
const LOJAS_ESQ = [ // do outro lado da rua
  ['LAUNDROMAT', '#0e7490', 'maquina'], ['DINER', '#be123c', 'xicara'], ['CANDY', '#db2777', 'doce'],
  ['HARDWARE', '#4d7c0f', 'lata'], ['VIDEO', '#6d28d9', 'fita'], ['DELI', '#c2410c', 'pao'],
];
const NEON = ['OPEN', 'EAT', '24H', 'SALE', 'OPEN', 'HOT'];

function tela(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const escurece = (hex, k) => { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return '#' + c.getHexString(); };
function rnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

// desenha os produtos da vitrine
function produtos(g, tipo, x0, y0, w, h, r) {
  const cores = ['#e74c3c', '#f1c40f', '#2ecc71', '#3498db', '#ecf0f1', '#e67e22', '#9b59b6'];
  const pc = () => cores[Math.floor(r() * cores.length)];
  g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
  // prateleiras
  g.fillStyle = 'rgba(70,45,25,.85)'; for (let k = 1; k <= 2; k++) g.fillRect(x0, y0 + h * k / 3 - 3, w, 5);
  for (let k = 0; k < 3; k++) {
    const yb = y0 + h * (k + 1) / 3 - 4;
    for (let x = x0 + 8; x < x0 + w - 18; x += 22 + r() * 10) {
      if (tipo === 'pao') { g.fillStyle = '#c98b45'; g.beginPath(); g.ellipse(x + 9, yb - 7, 10, 6, 0, 0, 7); g.fill(); g.fillStyle = '#e8b878'; g.fillRect(x + 4, yb - 9, 10, 2); }
      else if (tipo === 'lata') { g.fillStyle = pc(); g.fillRect(x, yb - 20, 13, 20); g.fillStyle = '#fff'; g.fillRect(x, yb - 14, 13, 5); }
      else if (tipo === 'disco') { g.fillStyle = pc(); g.fillRect(x, yb - 24, 22, 22); g.fillStyle = '#111'; g.beginPath(); g.arc(x + 11, yb - 13, 6, 0, 7); g.fill(); }
      else if (tipo === 'pizza') { g.fillStyle = '#e0a03a'; g.beginPath(); g.arc(x + 11, yb - 10, 10, 0, 7); g.fill(); g.fillStyle = '#c0392b'; for (let q = 0; q < 4; q++) { g.beginPath(); g.arc(x + 6 + (q % 2) * 9, yb - 14 + (q >> 1) * 7, 2, 0, 7); g.fill(); } }
      else if (tipo === 'sapato') { g.fillStyle = pc(); g.beginPath(); g.ellipse(x + 10, yb - 5, 11, 5, 0, 0, 7); g.fill(); g.fillRect(x, yb - 13, 8, 8); }
      else if (tipo === 'maquina') { g.fillStyle = '#e5e7eb'; g.fillRect(x, yb - 30, 26, 30); g.fillStyle = '#1f2937'; g.beginPath(); g.arc(x + 13, yb - 14, 9, 0, 7); g.fill(); g.fillStyle = '#60a5fa'; g.beginPath(); g.arc(x + 13, yb - 14, 6, 0, 7); g.fill(); x += 10; }
      else if (tipo === 'xicara') { g.fillStyle = '#f8fafc'; g.fillRect(x, yb - 12, 12, 12); g.strokeStyle = '#f8fafc'; g.lineWidth = 2; g.beginPath(); g.arc(x + 14, yb - 6, 4, -1.4, 1.4); g.stroke(); }
      else if (tipo === 'doce') { g.fillStyle = pc(); g.beginPath(); g.arc(x + 7, yb - 8, 7, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(x + 6, yb - 2, 2, 4); }
      else if (tipo === 'fita') { g.fillStyle = '#111827'; g.fillRect(x, yb - 22, 14, 22); g.fillStyle = pc(); g.fillRect(x + 2, yb - 19, 10, 8); }
      else if (tipo === 'barbeiro') { g.fillStyle = '#7c2d12'; g.fillRect(x, yb - 18, 20, 18); g.fillStyle = '#111'; g.fillRect(x + 3, yb - 30, 14, 12); }
    }
  }
  g.restore();
}
// fachada de uma loja (e o mapa de brilho dela, pra noite)
function fachada(nome, cor, tipo, W, H, seed) {
  const TW = 512, TH = Math.round(512 * H / W), r = rnd(seed);
  const placaH = TH * .2, vy = TH * .27, vh = TH * .58, vw = TW * .6, dx = TW * .69, dw = TW * .2;
  const mapa = tela(TW, TH, (g) => {
    g.fillStyle = escurece(cor, -.28); g.fillRect(0, 0, TW, TH); // moldura pintada
    // placa
    g.fillStyle = cor; g.fillRect(8, 6, TW - 16, placaH);
    g.strokeStyle = '#fef3c7'; g.lineWidth = 4; g.strokeRect(14, 11, TW - 28, placaH - 10);
    g.font = `bold ${Math.round(placaH * .58)}px Impact, Arial Black, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.45)'; g.strokeText(nome, TW / 2, 6 + placaH / 2 + 2); g.fillStyle = '#fff7e0'; g.fillText(nome, TW / 2, 6 + placaH / 2 + 2);
    // vitrine
    const gr = g.createLinearGradient(0, vy, 0, vy + vh); gr.addColorStop(0, '#3b4a57'); gr.addColorStop(1, '#5b4a35'); g.fillStyle = gr; g.fillRect(16, vy, vw, vh);
    g.fillStyle = 'rgba(255,214,150,.35)'; g.fillRect(16, vy, vw, vh);
    produtos(g, tipo, 16, vy, vw, vh, r);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(30, vy + 6); g.lineTo(80, vy + 6); g.lineTo(40, vy + vh - 6); g.lineTo(26, vy + vh - 6); g.fill(); // reflexo
    g.strokeStyle = '#e7dcc4'; g.lineWidth = 5; g.strokeRect(16, vy, vw, vh); g.beginPath(); g.moveTo(16 + vw / 2, vy); g.lineTo(16 + vw / 2, vy + vh); g.stroke();
    // placa "OPEN" pendurada na vitrine
    g.fillStyle = '#7f1d1d'; g.fillRect(16 + vw * .62, vy + 10, 56, 22); g.fillStyle = '#fecaca'; g.font = 'bold 15px Arial'; g.fillText('OPEN', 16 + vw * .62 + 28, vy + 22);
    // porta
    g.fillStyle = '#3b2416'; g.fillRect(dx, vy - 6, dw, TH - vy - 2);
    g.fillStyle = '#4b5d6b'; g.fillRect(dx + 8, vy + 4, dw - 16, vh * .55);
    g.fillStyle = '#d4a017'; g.beginPath(); g.arc(dx + dw - 14, vy + vh * .7, 4, 0, 7); g.fill();
    // rodapé
    g.fillStyle = escurece(cor, -.38); g.fillRect(0, TH - 18, TW, 18);
  });
  const brilho = tela(TW, TH, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, TW, TH);
    g.fillStyle = escurece(cor, .12); g.fillRect(8, 6, TW - 16, placaH);
    g.font = `bold ${Math.round(placaH * .58)}px Impact, Arial Black, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff4c8'; g.fillText(nome, TW / 2, 6 + placaH / 2 + 2);
    g.fillStyle = '#9a7344'; g.fillRect(16, vy, vw, vh); produtos(g, tipo, 16, vy, vw, vh, rnd(seed)); // vitrine acesa, com os produtos aparecendo
    g.fillStyle = '#ff4d4d'; g.fillRect(16 + vw * .62, vy + 10, 56, 22);
    g.fillStyle = '#b98a50'; g.fillRect(dx + 8, vy + 4, dw - 16, vh * .55);
  });
  return { mapa, brilho };
}
function listras(cor) {
  return tela(256, 64, (g, w, h) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f8f1e3' : cor; g.fillRect(i * 32, 0, 32, h); }
    g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, h - 8, w, 8);
  });
}
function neon(txt, cor) {
  const f = (g, w, h, aceso) => {
    g.fillStyle = aceso ? '#000' : '#141414'; g.fillRect(0, 0, w, h);
    g.strokeStyle = aceso ? cor : escurece(cor, -.25); g.lineWidth = 5; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = 'bold 54px Arial Black, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = aceso ? '#fff' : cor; g.fillText(txt, w / 2, h / 2 + 3);
  };
  return { mapa: tela(256, 128, (g, w, h) => f(g, w, h, false)), brilho: tela(256, 128, (g, w, h) => f(g, w, h, true)) };
}

// geometria com cor por vértice (vários objetos numa malha só)
function pinta(geo, hex) {
  const g = geo.index ? geo.toNonIndexed() : geo; for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k);
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
const caixa = (w, h, d, x, y, z, cor) => pinta(new THREE.BoxGeometry(w, h, d).translate(x, y, z), cor);
const cil = (rt, rb, h, x, y, z, cor, seg = 10) => pinta(new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y, z), cor);
const bola = (r, x, y, z, cor) => pinta(new THREE.IcosahedronGeometry(r, 1).translate(x, y, z), cor);

export function criaComercio({ scene, RUA, z0, z1 }) {
  const CALC = .16, H = 3.35, matsLoja = [], matsNeon = [], solidos = [];
  const props = []; // objetos da calçada, com cor por vértice
  // ---------- uma fileira de lojas numa parede (lado = +1: parede em RUA+10 virada pra rua; -1: em RUA-10)
  function fileira(lado, lojas, seed) {
    const xw = RUA + lado * 9.965, larg = z1 - z0, W = larg / lojas.length;
    lojas.forEach(([nome, cor, tipo], i) => {
      const zc = z0 + W * (i + .5);
      const { mapa, brilho } = fachada(nome, cor, tipo, W - .2, H, seed + i * 31);
      const m = new THREE.MeshLambertMaterial({ map: mapa, emissiveMap: brilho, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0 }); matsLoja.push(m);
      const pl = new THREE.PlaneGeometry(W - .2, H); pl.rotateY(-lado * Math.PI / 2); pl.translate(xw, CALC + H / 2, zc);
      const loja = new THREE.Mesh(pl, m); loja.matrixAutoUpdate = false; scene.add(loja);
      // toldo listrado (inclinado pra rua) + a franja da frente
      const D = 1.25, s = .36, Y0 = CALC + H - .05, wt = W - .5;
      const tx = listras(cor); const mt = new THREE.MeshLambertMaterial({ map: tx, side: THREE.DoubleSide });
      const t1 = new THREE.PlaneGeometry(wt, D); t1.rotateX(Math.PI / 2 + s); t1.translate(0, Y0 - D / 2 * Math.sin(s), D / 2 * Math.cos(s));
      const t2 = new THREE.PlaneGeometry(wt, .3); t2.translate(0, Y0 - D * Math.sin(s) - .15, D * Math.cos(s));
      const tg = mergeGeometries([t1, t2]); tg.rotateY(lado > 0 ? -Math.PI / 2 : Math.PI / 2); tg.translate(xw - lado * .02, 0, zc);
      const toldo = new THREE.Mesh(tg, mt); toldo.matrixAutoUpdate = false; scene.add(toldo);
      // placa de neon pendurada (perpendicular à parede), em lojas alternadas
      if (i % 2 === (lado > 0 ? 0 : 1)) {
        const nn = neon(NEON[(i + (lado > 0 ? 0 : 3)) % NEON.length], ['#f43f5e', '#22d3ee', '#a3e635', '#facc15'][i % 4]);
        const mn = new THREE.MeshLambertMaterial({ map: nn.mapa, emissiveMap: nn.brilho, emissive: new THREE.Color(0xffffff), emissiveIntensity: .25 }); matsNeon.push(mn);
        // duas faces de costas uma pra outra (o texto fica certo dos dois lados da rua)
        const pa = new THREE.PlaneGeometry(.95, .48), pb = new THREE.PlaneGeometry(.95, .48); pa.translate(0, 0, .012); pb.rotateY(Math.PI); pb.translate(0, 0, -.012);
        const pg = mergeGeometries([pa, pb]);
        const zz = zc + (W / 2 - .55) * (lado > 0 ? 1 : -1);
        pg.translate(xw - lado * .62, CALC + H + .45, zz); // afasta da parede
        const ne = new THREE.Mesh(pg, mn); ne.matrixAutoUpdate = false; scene.add(ne);
        props.push(caixa(.7, .04, .04, xw - lado * .38, CALC + H + .75, zz, 0x1f2937)); // suporte de ferro
      }
      // vasinho na porta
      if ((i + seed) % 3 !== 1) { const pz = zc + (W - .2) * .36 * (lado > 0 ? 1 : -1), px = xw - lado * .28;
        props.push(cil(.2, .15, .38, px, CALC + .19, pz, 0x9a3412), bola(.27, px, CALC + .58, pz, 0x2f7d32), bola(.18, px + .05, CALC + .78, pz - .06, 0x3f9142)); }
    });
  }
  fileira(1, LOJAS_DIR, 7);
  fileira(-1, LOJAS_ESQ, 91);

  // ---------- banca de frutas (na frente da pizzaria)
  const Wd = (z1 - z0) / LOJAS_DIR.length;
  const zFruta = z0 + Wd * 4.5, xFruta = RUA + 9.45; // (longe do cesto, que fica do lado do caminhão)
  for (let k = 0; k < 3; k++) {
    const zz = zFruta - .62 + k * .62;
    props.push(caixa(.62, .42, .55, xFruta, CALC + .21, zz, 0x8a6237), caixa(.62, .05, .55, xFruta, CALC + .44, zz, 0x6e4c2a));
    const cor = [0xd62828, 0xf77f00, 0xfcbf49][k];
    for (let q = 0; q < 9; q++) props.push(bola(.085, xFruta - .2 + (q % 3) * .2, CALC + .52 + (q % 2) * .03, zz - .17 + Math.floor(q / 3) * .17, cor));
  }
  props.push(caixa(.6, .55, .5, xFruta + .05, CALC + .7, zFruta, 0x8a6237)); // caixa de cima, encostada
  for (let q = 0; q < 6; q++) props.push(bola(.08, xFruta - .12 + (q % 3) * .14, CALC + 1.02, zFruta - .1 + Math.floor(q / 3) * .2, 0x7cb518));
  solidos.push({ x: xFruta, z: zFruta, r: .95 });
  // ---------- carrinho de cachorro-quente (entre a banca e o caminhão, encostado na parede)
  { const cx = RUA + 8.85, cz = z0 + Wd * 5.6;
    props.push(caixa(.75, .8, 1.5, cx, CALC + .78, cz, 0xd1d5db), caixa(.77, .14, 1.52, cx, CALC + .85, cz, 0xc1121f), caixa(.8, .05, 1.6, cx, CALC + 1.2, cz, 0x9ca3af));
    for (const s of [-1, 1]) props.push(cil(.2, .2, .07, cx - .4, CALC + .25, cz + s * .5, 0x111111, 14), cil(.2, .2, .07, cx + .4, CALC + .25, cz + s * .5, 0x111111, 14));
    props.push(cil(.025, .025, 1.4, cx, CALC + 1.9, cz, 0x6b7280, 6));
    const guarda = new THREE.ConeGeometry(1.15, .45, 8, 1, true); guarda.translate(cx, CALC + 2.75, cz); props.push(pinta(guarda, 0xfacc15));
    const g2 = new THREE.ConeGeometry(1.17, .46, 8, 1, true); g2.rotateY(Math.PI / 8); g2.translate(cx, CALC + 2.74, cz); const g2p = pinta(g2, 0xdc2626); props.push(g2p);
    props.push(caixa(.5, .32, .36, cx - .1, CALC + 1.38, cz - .35, 0xf59e0b), caixa(.36, .2, .36, cx - .1, CALC + 1.32, cz + .3, 0xfafafa)); // mostarda e pão
    solidos.push({ x: cx, z: cz, r: 1.0 }); }
  // ---------- banco de praça (depois do caminhão)
  { const bx = RUA + 9.45, bz = z0 + Wd * .45;
    for (let k = 0; k < 3; k++) props.push(caixa(.12, .05, 1.8, bx - .2 + k * .14, CALC + .48, bz, 0x7c4a21));
    for (let k = 0; k < 2; k++) props.push(caixa(.05, .12, 1.8, bx + .14, CALC + .7 + k * .18, bz, 0x7c4a21));
    for (const s of [-.8, .8]) props.push(caixa(.42, .46, .06, bx - .02, CALC + .23, bz + s, 0x1f2937));
    solidos.push({ x: bx, z: bz, r: .85 }); }
  // ---------- do outro lado da rua: mais uma banca e caixotes
  { const fx = RUA - 9.45, fz = z0 + Wd * 3.4;
    for (let k = 0; k < 2; k++) { const zz = fz - .32 + k * .64; props.push(caixa(.6, .42, .55, fx, CALC + .21, zz, 0x8a6237)); for (let q = 0; q < 9; q++) props.push(bola(.085, fx - .2 + (q % 3) * .2, CALC + .5, zz - .17 + Math.floor(q / 3) * .17, k ? 0x9d4edd : 0xffd166)); } }

  const mProps = new THREE.MeshLambertMaterial({ vertexColors: true });
  const malha = new THREE.Mesh(mergeGeometries(props), mProps); malha.matrixAutoUpdate = false; scene.add(malha);

  // dia/noite: as lojas acendem placa e vitrine; o neon fica forte
  function noite(k) {
    for (const m of matsLoja) m.emissiveIntensity = .9 * k;
    for (const m of matsNeon) m.emissiveIntensity = .25 + 1.3 * k;
  }
  noite(0);
  return { noite, solidos };
}
