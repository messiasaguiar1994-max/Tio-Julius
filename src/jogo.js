import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { montaBoca } from './boca.js';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { criaTrabalho } from './trabalho.js';
import { IMG_CENA_JOGO, tipoJogoPresente } from '../presentes-mapa.js';
import { criaComercio } from './comercio.js';
import { buildCity, buildCars, nodePos, N, P, STREET, ROAD_HALF, SIDEWALK_OUT, rnd, glowTex } from './cidade.js';

// ---------------- configuração (URL > localStorage)
const qs = new URLSearchParams(location.search);
let salvo = {}; try { salvo = JSON.parse(localStorage.getItem('tioJulius') || '{}'); } catch { }
const CFG = {
  usuario: (qs.get('user') || salvo.usuario || '').replace(/^@/, ''),
  voz: qs.get('voz') || salvo.voz || '',
  auto: qs.get('auto') === '1',
  demo: qs.get('demo') === '1',
  jogo: qs.get('jogo') === '1', // modo jogo: o dono controla o tio trabalhando (W A S D + espaço)
};
let trabalho = null, comercio = null;
// ---------------- dia e noite (modo jogo): a cada CICLO minutos o bairro escurece devagar e as lojas, janelas e postes acendem
const CICLO_MIN = Math.max(1, Number(new URLSearchParams(location.search).get('ciclo')) || 8);
const noite = { k: new URLSearchParams(location.search).get('noite') === '1' ? 1 : 0, alvo: 0, prox: 0, ultimoK: -1 };
noite.alvo = noite.k;
if (CFG.jogo) document.documentElement.classList.add('modo-jogo');

// ---------------- render
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
let escala = 1; renderer.setPixelRatio(escala);
// tela sempre vertical 9:16 (TikTok), centralizada; o resto fica preto
const palco = document.getElementById('palco');
let SW = 0, SH = 0;
function medePalco() {
  SH = innerHeight; SW = Math.round(SH * 9 / 16);
  if (SW > innerWidth) { SW = innerWidth; SH = Math.round(SW * 16 / 9); }
  palco.style.width = SW + 'px'; palco.style.height = SH + 'px'; palco.style.setProperty('--u', (SW / 100) + 'px');
}
medePalco();
renderer.setSize(SW, SH);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
document.getElementById('cena').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, .1, 130);
addEventListener('resize', () => { medePalco(); renderer.setSize(SW, SH); bw = 0; });

const hemi = new THREE.HemisphereLight(0xffe6c8, 0x5f5562, 1.75); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffc28a, 2.6); sun.position.set(-60, 45, -30); scene.add(sun);
// luz suave vinda da câmera: ilumina o rosto e a roupa dele (fica sempre de frente)
const luzFrente = new THREE.DirectionalLight(0xfff1e0, 1.0); scene.add(luzFrente); scene.add(luzFrente.target);
// reflexos suaves no personagem (deixa pele e tecido com mais volume)
{ const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .3; pm.dispose(); }

const city = buildCity(scene);

// ---------------- rotas (grafo das esquinas)
const OFF = 6.6; // distância do eixo da rua até onde o tio anda (meio da faixa livre da calçada larga)
const OFF_NPC = 4.9; // pedestres andam mais perto do meio-fio
const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function makeWalker(off, startI, startJ) {
  return { i: startI, j: startJ, d: [1, 0], pts: [], off };
}
function nextSegment(w, avoidBack = true) {
  const opts = dirs.filter(([dx, dz]) => {
    const ni = w.i + dx, nj = w.j + dz;
    if (ni < 0 || nj < 0 || ni > N || nj > N) return false;
    if (avoidBack && dx === -w.d[0] && dz === -w.d[1]) return false;
    return true;
  });
  let nd = opts.find(o => o[0] === w.d[0] && o[1] === w.d[1]);
  if (!nd || rnd() < .45) nd = opts[Math.floor(rnd() * opts.length)];
  const prev = w.d, off = w.off, ins = Math.abs(off);
  const A = new THREE.Vector2(nodePos(w.i), nodePos(w.j));
  const d = new THREE.Vector2(nd[0], nd[1]);
  const r = new THREE.Vector2(-d.y, d.x); // direita (x,z)
  const pr = new THREE.Vector2(-prev[1], prev[0]), pd = new THREE.Vector2(prev[0], prev[1]);
  const esquerda = prev[0] === -nd[1] && prev[1] === nd[0], direita = nd[0] === -prev[1] && nd[1] === prev[0];
  // virando para o lado oposto da calçada: atravessa primeiro em frente, depois para o lado
  if (w.pts.length && ((off > 0 && esquerda) || (off < 0 && direita))) w.pts.push(A.clone().addScaledVector(pr, off).addScaledVector(pd, ins));
  w.pts.push(A.clone().addScaledVector(r, off).addScaledVector(d, ins));
  w.i += nd[0]; w.j += nd[1]; w.d = nd;
  const B = new THREE.Vector2(nodePos(w.i), nodePos(w.j));
  w.pts.push(B.clone().addScaledVector(r, off).addScaledVector(d, -ins));
}

// ---------------- tio
const tio = { obj: null, mixer: null, acts: {}, pos: new THREE.Vector3(), yaw: 0, speed: 0, walker: makeWalker(OFF, 1, 1), estado: 'andar', fimDanca: 0, cabeca: null, falando: false, topo: 1.9 };
let pronto = false;
new GLTFLoader().load(window.MODELO || 'models/tio.glb', (g) => {
  const root = g.scene;
  tio.malhas = [];
  root.traverse(o => { if (o.isMesh) { o.frustumCulled = false; tio.malhas.push(o); if (o.material) { o.material.metalness = 0; o.material.roughness = .72; } } if (o.isBone && /Head$/.test(o.name)) tio.cabeca = o; if (o.isBone && /Spine2$/.test(o.name)) tio.peito = o; if (o.isBone && /(Spine2|Spine1|Spine|Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftArm|RightArm)$/.test(o.name)) (tio.ossosMancha = tio.ossosMancha || []).push(o); });
  // boca: o modelo não tem osso de queixo, então o queixo é girado no próprio desenho (ver boca.js)
  try { const m = tio.malhas.find(m => m.isSkinnedMesh); tio.boca = m && montaBoca(m); } catch (e) { console.warn('boca: ' + e.message); }
  // escala para 1,78 m
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root, true);
  const h = box.max.y - box.min.y; const s = 1.78 / h;
  const holder = new THREE.Group(); root.scale.multiplyScalar(s); root.position.y = -box.min.y * s; holder.add(root);
  scene.add(holder); tio.obj = holder;
  tio.mixer = new THREE.AnimationMixer(root);
  let armScale = 1; root.traverse(o => { if (o.name === 'Armature') armScale = o.scale.x; });
  for (const clip of g.animations) {
    // andar no lugar: o quadril anda para a frente no eixo 1 (e de lado no 0) — trava os dois e deixa só o sobe-e-desce (eixo 2)
    if (/^(andar|virar|cambalhota|saltando|levantando|cancan|silly|salsa|maraschino)/.test(clip.name)) for (const tr of clip.tracks) if (/Hips\.position$/.test(tr.name)) {
      const v = tr.values, n = v.length;
      if (clip.name === 'andar') tio.passo = Math.abs(v[n - 2] - v[1]) * armScale * s / clip.duration; // metros por segundo dos pés
      for (let k = 0; k < n; k += 3) { v[k] = v[0]; v[k + 1] = v[1]; }
    }
    // carregado: o quadril fica parado no lugar de sempre (o arquivo dessa animação veio em outra escala)
    if (clip.name === 'debatendo') { const ref = g.animations.find(c => c.name === 'bravo')?.tracks.find(t => /Hips\.position$/.test(t.name));
      for (const tr of clip.tracks) if (/Hips\.position$/.test(tr.name)) { const v = tr.values, r0 = ref ? ref.values : v; for (let k = 0; k < v.length; k += 3) { v[k] = r0[0]; v[k + 1] = r0[1]; v[k + 2] = r0[2]; } } }
    const a = tio.mixer.clipAction(clip); tio.acts[clip.name] = a;
    if (ACOES[clip.name]?.once || /^(saltando|levantando)$/.test(clip.name)) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
  }
  tio.clips = g.animations;
  // caixote de madeira para ele sentar: mede a altura do quadril sentado
  let hips = null; root.traverse(o => { if (o.isBone && /Hips$/.test(o.name)) hips = o; });
  // ossos que nunca podem entrar no chão (com a folga de cada um até a pele)
  { const folga = [[/(Left|Right)ToeBase$/, 0], [/(Left|Right)Foot$/, 0], [/(Left|Right)Leg$/, .06], [/(Left|Right)Hand$/, .03], [/Head$/, .13], [/Spine2$/, .11], [/Hips$/, .1]];
    tio.ossosChao = []; root.traverse(o => { if (!o.isBone) return; const f = folga.find(([re]) => re.test(o.name)); if (f) tio.ossosChao.push({ o, f: f[1], pe: f[1] === 0 }); });
    // altura dos pés em pé (pose parada): os pés nunca descem abaixo disso
    const ref = tio.acts.bravo || tio.acts.andar; if (ref) { ref.reset().play(); tio.mixer.update(.1); holder.updateMatrixWorld(true); }
    const v = new THREE.Vector3(); let m = 9; for (const b of tio.ossosChao) if (b.pe) m = Math.min(m, holder.worldToLocal(b.o.getWorldPosition(v)).y);
    tio.peChao = m < 9 ? m : 0; if (ref) { ref.stop(); tio.mixer.update(0); }
    for (const b of tio.ossosChao) if (b.pe) b.f = tio.peChao - .01; }
  if (tio.acts.sentar && hips) {
    tio.acts.sentar.reset().play(); tio.mixer.update(1.2); holder.updateMatrixWorld(true);
    const hp = holder.worldToLocal(hips.getWorldPosition(new THREE.Vector3()));
    tio.acts.sentar.stop(); tio.mixer.update(0);
    const alt = Math.max(.25, hp.y - .13);
    caixote = criaCaixote(alt); caixote.position.set(hp.x, alt / 2, hp.z - .06); caixote.visible = false; holder.add(caixote);
    console.log('altura do caixote', alt.toFixed(2));
  }
  { holder.updateMatrixWorld(true); const v = new THREE.Vector3(); let zf = -9, zb = 9;
    for (const m of tio.malhas) { const pa = m.geometry.attributes.position; for (let k = 0; k < pa.count; k += 3) { v.fromBufferAttribute(pa, k); m.boneTransform ? m.boneTransform(k, v) : m.applyBoneTransform && m.applyBoneTransform(k, v); v.applyMatrix4(m.matrixWorld); holder.worldToLocal(v); if (v.y > 1.22 && v.y < 1.42 && Math.abs(v.x) < .12) { zf = Math.max(zf, v.z); zb = Math.min(zb, v.z); } } }
    tio.peitoZ = zf > -9 ? zf : .18; console.log('frente do peito', zf.toFixed(3), 'costas', zb.toFixed(3));
    // mapa da frente do macacão (para as manchas de cocô se espalharem pelo corpo todo sem afundar nem flutuar)
    const fr = new Map();
    for (const m of tio.malhas) { const pa = m.geometry.attributes.position; for (let k = 0; k < pa.count; k += 2) { v.fromBufferAttribute(pa, k); m.boneTransform ? m.boneTransform(k, v) : m.applyBoneTransform && m.applyBoneTransform(k, v); v.applyMatrix4(m.matrixWorld); holder.worldToLocal(v);
      if (v.y < .5 || v.y > 1.47 || Math.abs(v.x) > .3) continue; const key = Math.round(v.y / .05) + ':' + Math.round(v.x / .04); if (!fr.has(key) || fr.get(key) < v.z) fr.set(key, v.z); } }
    tio.frenteCorpo = fr;
    // ponto mais alto da careca (para o cocô que cai na cabeça)
    if (tio.cabeca) { let topo = null;
      for (const m of tio.malhas) { const pa = m.geometry.attributes.position; for (let k = 0; k < pa.count; k += 3) { v.fromBufferAttribute(pa, k); m.boneTransform ? m.boneTransform(k, v) : m.applyBoneTransform && m.applyBoneTransform(k, v); v.applyMatrix4(m.matrixWorld); if (!topo || v.y > topo.y) topo = v.clone(); } }
      if (topo) tio.topoCabeca = tio.cabeca.worldToLocal(topo.clone()); } }
  console.log('velocidade dos pés', tio.passo);
  tio.acts.andar.play();
  // sombra redonda
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.55, 20), new THREE.MeshBasicMaterial({ map: glowTex(), color: 0x000000, transparent: true, opacity: .45, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = .18; holder.add(sh);
  // começa
  nextSegment(tio.walker, false); nextSegment(tio.walker);
  const p0 = tio.walker.pts.shift(); tio.pos.set(p0.x, .16, p0.y);
  const p1 = tio.walker.pts[0]; tio.yaw = Math.atan2(p1.x - p0.x, p1.y - p0.y);
  pronto = true;
  if (CFG.jogo) try {
    trabalho = criaTrabalho({ efeito: (n, v) => efeito(n, v), gritoForte: (t) => gritoJogo(t, true), interrompeFala: () => interrompeFalaAtual(), cenaComecou: (f) => mostraBalaoCena(f), cenaAcabou: () => { seguraFilaAte = performance.now() + 15000; }, agradecimentoFim: (id) => { if (trabalho && trabalho.agradecimentoFim) trabalho.agradecimentoFim(id); }, criaAve: () => criaGarca(), turma: () => turmaKit, clonaPessoa, ossosBraco, ikBraco, grito: gritoJogo, scene, tio, trocar, nodePos, texturaJornal, criaCaminhao, batida, ctxSom, saida: () => saida(), relata, poeira, qs, anima });
    window.__jogo = trabalho;
    // a rua do trabalho vira rua de comércio (lojinhas, toldos, banca de frutas, carrinho de cachorro-quente)
    try { comercio = criaComercio({ scene, RUA: trabalho.RUA, z0: nodePos(1) + STREET / 2 + .4, z1: nodePos(2) - STREET / 2 - .4 }); for (const o of comercio.solidos) trabalho.solido(o.x, o.z, o.r); } catch (e) { relata('rua de comércio falhou: ' + e.message); }
    // carros estacionados na rua do trabalho saem (o caminhão do jornal fica ali)
    for (const [i, X, Z] of parados) if (Math.abs(X - trabalho.RUA) < 7 && Z > trabalho.AZ0 - 14 && Z < trabalho.AZ1 + 26) cars.set(i, 999, 999, 0);
  } catch (e) { relata('modo jogo falhou: ' + e.message); }
  { const [cp, cl] = alvoCamera('frente'); camPos.copy(cp); camLook.copy(cl); }
  document.getElementById('carregando').style.display = 'none';
});

// movimentos especiais (o servidor escolhe; a câmera continua de frente)
const ACOES = {
  danca: { dur: 9 }, capoeira: { dur: 6.9 }, flutuar: { dur: 7.2 },
  cambalhota: { dur: 3.4, once: true }, alongar: { dur: 8.6, once: true }, sentar: { dur: 8.2, once: true }, bravo: { dur: 7.8, once: true },
};
let caixote = null;
function criaCaixote(alt) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#9a6b3f'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#a87648' : '#8f6038'; x.fillRect(4, 6 + i * 30, 120, 24); }
  x.strokeStyle = 'rgba(60,35,15,.55)'; x.lineWidth = 3; for (let i = 0; i < 40; i++) { x.beginPath(); const yy = Math.random() * 128; x.moveTo(Math.random() * 128, yy); x.lineTo(Math.random() * 128, yy + Math.random() * 3); x.stroke(); }
  x.strokeStyle = '#5a3a1e'; x.lineWidth = 8; x.strokeRect(4, 4, 120, 120);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.BoxGeometry(.5, alt, .44), new THREE.MeshStandardMaterial({ map: t, roughness: .9 }));
}
export function acao(nome) {
  const cfg = ACOES[nome];
  if (!pronto || !cfg || tio.estado === 'evento') return; // se já estiver num movimento, troca pro novo (todo presente ganha o seu)
  const clip = nome === 'danca' ? ['danca1', 'danca2', 'robo'][Math.floor(rnd() * 3)] : nome;
  if (!tio.acts[clip]) return;
  tio.estado = 'acao'; tio.acaoAtual = nome; tio.restoAcao = cfg.dur; // conta no tempo da animação (não trunca se o PC engasgar)
  trocar(clip, nome === 'sentar' ? .6 : .4);
  if (caixote) caixote.visible = nome === 'sentar';
}
export function dancar() { acao('danca'); }

function trocar(nome, fade = .4) {
  const novo = tio.acts[nome]; if (!novo) return;
  for (const [k, a] of Object.entries(tio.acts)) {
    if (k === nome) continue;
    if (a.isRunning()) a.fadeOut(fade);
    else if (a.getEffectiveWeight() > 0) a.stop(); // animação de "uma vez só" parada no fim (levantar, abrir porta...): sai de vez, senão mistura com o andar e ele fica duro
  }
  novo.reset().setEffectiveWeight(1).fadeIn(fade).play();
}
// segurança: andando, só o andar pode estar valendo (nada fica misturado com o passar do tempo)
setInterval(() => {
  if (!tio.acts || tio.estado !== 'andar' || tio.falando || CFG.jogo) return; // no modo jogo quem cuida das animações é o trabalho
  for (const [k, a] of Object.entries(tio.acts)) {
    if (k === 'andar' || k === 'andar2') continue;
    if (!a.isRunning() && a.getEffectiveWeight() > 0) a.stop();
    if (a.isRunning() && a.getEffectiveWeight() < .01) a.stop();
  }
}, 2000);


// ---------------- pedestres (vida urbana)
const npcs = [];
const NPC_N = 14;
const ROUPAS = [0xd63a2f, 0x7f9a3a, 0x9c6b3e, 0xa8a8a8, 0x6aa0e0, 0xb03060, 0xe0b040, 0x3a3a3a, 0x3fa39b, 0xe8dcc0, 0xb070c0, 0xe07a2a];
const PELES = [[1, 1, 1], [1.25, 1.18, 1.1], [1.55, 1.42, 1.3], [1.8, 1.62, 1.45], [.85, .85, .85]];
function recolorTex(img, roupa, pele) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
  const rc = new THREE.Color(roupa); const R = rc.r * 255, G = rc.g * 255, B = rc.b * 255;
  // brilho médio do tecido azul, para manter as dobras e sombras com a cor nova bem visível
  let soma = 0, cont = 0;
  for (let i = 0; i < p.length; i += 16) { const r = p[i], gg = p[i + 1], b = p[i + 2]; if (b > r + 12 && b > gg) { soma += (r + gg + b) / 3; cont++; } }
  const media = cont ? soma / cont : 60;
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], gg = p[i + 1], b = p[i + 2];
    if (b > r + 12 && b > gg) { // tecido azul-marinho
      const L = Math.min(1.6, (r + gg + b) / 3 / media) * 1.15;
      p[i] = Math.min(255, R * L); p[i + 1] = Math.min(255, G * L); p[i + 2] = Math.min(255, B * L);
    } else if (r > b + 18 && r >= gg) { // pele
      p[i] = Math.min(255, r * pele[0]); p[i + 1] = Math.min(255, gg * pele[1]); p[i + 2] = Math.min(255, b * pele[2]);
    }
  }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; return t;
}
// ---- cada pedestre ganha um visual diferente do tio: cabelo, chapéu, boné, óculos, bigode, barba
function medeCabeca(base) {
  const m = cloneSkinned(base); m.updateMatrixWorld(true);
  let head = null; m.traverse(o => { if (o.isBone && /Head$/.test(o.name)) head = o; });
  if (!head) return null;
  const hp = head.getWorldPosition(new THREE.Vector3()), v = new THREE.Vector3();
  let top = -1e9, xmin = 1e9, xmax = -1e9; const pts = [];
  m.traverse(o => { if (!o.isSkinnedMesh) return; const pa = o.geometry.attributes.position;
    for (let k = 0; k < pa.count; k += 2) { v.fromBufferAttribute(pa, k); o.applyBoneTransform(k, v); v.applyMatrix4(o.matrixWorld);
      if (v.y > hp.y && Math.abs(v.x - hp.x) < (hp.y * .12)) { pts.push(v.clone()); top = Math.max(top, v.y); xmin = Math.min(xmin, v.x); xmax = Math.max(xmax, v.x); } } });
  if (!pts.length) return null;
  const H = top - hp.y; let front = -1e9, back = 1e9;
  for (const q of pts) if (q.y > hp.y + H * .3 && q.y < hp.y + H * .75) { front = Math.max(front, q.z); back = Math.min(back, q.z); }
  // altura do rosto: nariz/olhos, para óculos e bigode
  return { head, neck: hp.y, top, H, cx: (xmin + xmax) / 2, w: xmax - xmin, front, back, cz: (front + back) / 2, d: front - back, hx: hp.x };
}
const CABELOS = [0x2a1a10, 0x4a2e1a, 0x111111, 0x8a6a3a, 0xc9a25a, 0x9a9a9a, 0x6a2a14];
function enfeita(m, c, k) {
  const R = c.w / 2, mats = (cor, rough = .8) => new THREE.MeshStandardMaterial({ color: cor, roughness: rough, metalness: 0 });
  const g = new THREE.Group(); // em coordenadas do modelo (antes da escala do boneco)
  const sorte = (n) => Math.floor(rnd() * n);
  const cabelo = CABELOS[sorte(CABELOS.length)];
  const cima = c.top, cx = c.cx, cz = c.cz, frente = c.front;
  const tipo = k % 6; // garante variedade entre os pedestres
  // 1) cabeça: cabelo, boné, chapéu ou careca
  const cabeca = [ 'cabelo', 'bone', 'chapeu', 'cabelo', 'black', 'careca' ][tipo];
  if (cabeca === 'cabelo' || cabeca === 'black') {
    const r = R * (cabeca === 'black' ? 1.35 : 1.06);
    const h = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10, 0, Math.PI * 2, 0, Math.PI * (cabeca === 'black' ? .62 : .5)), mats(cabelo, .95));
    h.position.set(cx, cima - r * (cabeca === 'black' ? .55 : .62), cz - c.d * .06); h.scale.set(1, cabeca === 'black' ? 1 : .8, c.d / c.w * 1.05); g.add(h);
  } else if (cabeca === 'bone') {
    const cor = [0xc0392b, 0x2c3e50, 0x27ae60, 0xf1c40f, 0xffffff][sorte(5)];
    const cop = new THREE.Mesh(new THREE.SphereGeometry(R * 1.08, 14, 8, 0, Math.PI * 2, 0, Math.PI * .5), mats(cor)); cop.position.set(cx, cima - R * .7, cz); cop.scale.set(1, .75, c.d / c.w * 1.08); g.add(cop);
    const aba = new THREE.Mesh(new THREE.CylinderGeometry(R * .75, R * .75, R * .08, 16, 1, false, -Math.PI / 2, Math.PI), mats(cor)); aba.position.set(cx, cima - R * .68, frente - R * .15); aba.scale.set(1, 1, 1.1); g.add(aba);
  } else if (cabeca === 'chapeu') {
    const cor = [0x3b2a1a, 0x222222, 0xb89a5a, 0x5a5a5a][sorte(4)];
    const aba = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.75, R * 1.75, R * .07, 20), mats(cor)); aba.position.set(cx, cima - R * .3, cz); g.add(aba);
    const copa = new THREE.Mesh(new THREE.CylinderGeometry(R * .9, R * 1.02, R * .85, 18), mats(cor)); copa.position.set(cx, cima + R * .08, cz); g.add(copa);
    const fita = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.03, R * 1.03, R * .16, 18), mats(0x111111)); fita.position.set(cx, cima - R * .2, cz); g.add(fita);
  }
  // 2) rosto: óculos, bigode, barba (combinações diferentes)
  const temOculos = [true, false, true, false, false, true][tipo] || rnd() < .25;
  const pelo = [ 'bigode', 'barba', '', 'barba', 'bigode', 'cavanhaque' ][tipo];
  const olhoY = c.neck + c.H * .55, narizY = c.neck + c.H * .36;
  if (temOculos) {
    const mat = mats(0x111111, .4), lente = R * .24;
    for (const sx of [-1, 1]) { const o = new THREE.Mesh(new THREE.TorusGeometry(lente, lente * .18, 6, 16), mat); o.position.set(cx + sx * R * .38, olhoY, frente + R * .02); g.add(o); }
    const ponte = new THREE.Mesh(new THREE.BoxGeometry(R * .25, lente * .25, lente * .25), mat); ponte.position.set(cx, olhoY, frente + R * .03); g.add(ponte);
    for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.BoxGeometry(lente * .2, lente * .2, c.d * .55), mat); h.position.set(cx + sx * R * .78, olhoY, frente - c.d * .27); g.add(h); }
  }
  const corPelo = rnd() < .3 ? 0x9a9a9a : cabelo;
  if (pelo === 'bigode' || pelo === 'barba') {
    const b = new THREE.Mesh(new THREE.BoxGeometry(R * .7, R * .13, R * .12), mats(corPelo, .95)); b.position.set(cx, narizY - R * .05, frente - R * .04); g.add(b);
  }
  if (pelo === 'barba') {
    const b = new THREE.Mesh(new THREE.SphereGeometry(R * .74, 12, 8, 0, Math.PI * 2, Math.PI * .55, Math.PI * .45), mats(corPelo, .95));
    b.position.set(cx, narizY - R * .15, cz + c.d * .1); b.scale.set(1.05, 1.15, c.d / c.w * 1.08); g.add(b);
  }
  if (pelo === 'cavanhaque') {
    const b = new THREE.Mesh(new THREE.BoxGeometry(R * .32, R * .42, R * .16), mats(corPelo, .95)); b.position.set(cx, narizY - R * .62, frente - R * .1); g.add(b);
  }
  // gruda tudo no osso da cabeça (acompanha o balanço da caminhada)
  let head = null; m.traverse(o => { if (o.isBone && /Head$/.test(o.name)) head = o; });
  const sc = m.scale.clone(), py = m.position.y; m.scale.set(1, 1, 1); m.position.y = 0; m.updateMatrixWorld(true);
  m.add(g); m.updateMatrixWorld(true);
  for (const ch of [...g.children]) head ? head.attach(ch) : null;
  m.remove(g); m.scale.copy(sc); m.position.y = py;
}
function nodeNear() {
  const w = tio.walker; const i = Math.max(0, Math.min(N, w.i + Math.floor(rnd() * 5) - 2)), j = Math.max(0, Math.min(N, w.j + Math.floor(rnd() * 5) - 2));
  return [i, j];
}
function spawnNpc(n) {
  const tw = tio.walker, modo = rnd();
  let i, j, d, off;
  if (modo < .7 && tw.d) {
    // na mesma rua do tio, vindo na direção dele (metade na calçada dele, metade na da frente)
    i = tw.i; j = tw.j; d = [-tw.d[0], -tw.d[1]]; off = rnd() < .5 ? -OFF_NPC : OFF_NPC;
    if (turma.length >= 3) off = OFF_NPC; // com a turma grande na calçada do tio, os pedestres vêm pela calçada da frente
  } else {
    [i, j] = nodeNear(); d = dirs[Math.floor(rnd() * 4)]; off = rnd() < .5 ? -OFF_NPC : OFF_NPC;
  }
  n.walker = makeWalker(off, i, j); n.walker.d = d;
  // primeiro trecho: sai do nó na direção d (sem sortear)
  const A = new THREE.Vector2(nodePos(i), nodePos(j)), dv = new THREE.Vector2(d[0], d[1]), r = new THREE.Vector2(-dv.y, dv.x), ins = Math.abs(off);
  const ni = i + d[0], nj = j + d[1];
  if (ni < 0 || nj < 0 || ni > N || nj > N) { nextSegment(n.walker, false); nextSegment(n.walker); }
  else {
    n.walker.pts.push(A.clone().addScaledVector(r, off).addScaledVector(dv, ins));
    n.walker.i = ni; n.walker.j = nj;
    n.walker.pts.push(new THREE.Vector2(nodePos(ni), nodePos(nj)).addScaledVector(r, off).addScaledVector(dv, -ins));
    nextSegment(n.walker);
  }
  const p = n.walker.pts.shift(); n.pos.set(p.x, .16, p.y);
  const q = n.walker.pts[0], f = rnd() * .7; n.pos.x += (q.x - p.x) * f; n.pos.z += (q.y - p.y) * f;
  n.yaw = Math.atan2(q.x - p.x, q.y - p.y);
}
new GLTFLoader().load(window.MODELO_NPC || 'models/npc.glb', (g) => {
  const base = g.scene; base.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(base, true); const h0 = box.max.y - box.min.y;
  let armScale = 1; base.traverse(o => { if (o.name === 'Armature') armScale = o.scale.x; });
  const clip = g.animations[0]; let passo = 1.5;
  for (const tr of clip.tracks) if (/Hips\.position$/.test(tr.name)) { const v = tr.values, n = v.length; passo = Math.abs(v[n - 2] - v[1]) * armScale / h0 / clip.duration; for (let k = 0; k < n; k += 3) { v[k] = v[0]; v[k + 1] = v[1]; } }
  let srcMat = null; base.traverse(o => { if (o.isMesh) srcMat = o.material; });
  const img = srcMat.map.image;
  const texs = []; for (let k = 0; k < 10; k++) texs.push(recolorTex(img, ROUPAS[(k * 5) % ROUPAS.length], PELES[k % PELES.length]));
  npcKit = { base, clip, srcMat, img, box, h0, passo, texs };
  const sombra = new THREE.MeshBasicMaterial({ map: glowTex(), color: 0x000000, transparent: true, opacity: .35, depthWrite: false });
  const sGeo = new THREE.CircleGeometry(.45, 16);
  const cab = medeCabeca(base); npcKit.cab = cab;
  for (let k = 0; k < NPC_N; k++) {
    const m = cloneSkinned(base);
    const altura = 1.6 + rnd() * .3, s = altura / h0, larg = .9 + rnd() * .25;
    const mat = srcMat.clone(); mat.map = texs[k % texs.length]; mat.metalness = 0; mat.roughness = .9;
    m.traverse(o => { if (o.isMesh) { o.material = mat; o.frustumCulled = false; } });
    m.scale.set(s * larg, s, s * larg); m.position.y = -box.min.y * s;
    if (cab) try { enfeita(m, cab, k); } catch (e) { relata('enfeite falhou: ' + e.message); }
    const holder = new THREE.Group(); holder.add(m);
    const sh = new THREE.Mesh(sGeo, sombra); sh.rotation.x = -Math.PI / 2; sh.position.y = .18; holder.add(sh);
    scene.add(holder);
    const mixer = new THREE.AnimationMixer(m); const a = mixer.clipAction(clip); a.play(); a.time = rnd() * clip.duration;
    const vel = passo * altura * (.92 + rnd() * .1);
    const n = { obj: holder, mixer, act: a, vel, pos: new THREE.Vector3(), yaw: 0, walker: null };
    spawnNpc(n); npcs.push(n);
  }
});
function atualizaNpcs(dt) {
  const ativos = Math.max(4, NPC_N - turma.length); // com a turma grande, menos pedestres (o jogo continua leve)
  for (let q = 0; q < npcs.length; q++) {
    const n = npcs[q];
    if (q >= ativos) { n.obj.visible = false; continue; }
    const w = n.walker;
    while (w.pts.length < 4) nextSegment(w);
    const t = w.pts[0], dx = t.x - n.pos.x, dz = t.y - n.pos.z;
    if (Math.hypot(dx, dz) < .6) w.pts.shift();
    let dy = Math.atan2(dx, dz) - n.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    n.yaw += Math.sign(dy) * Math.min(Math.abs(dy), 2.4 * dt);
    let v = n.vel * (1 - Math.min(.5, Math.abs(dy) / 2));
    // não esbarra no tio: espera um instante se ele estiver logo à frente
    const fx = n.pos.x + Math.sin(n.yaw) * .9, fz = n.pos.z + Math.cos(n.yaw) * .9;
    if (Math.hypot(fx - tio.pos.x, fz - tio.pos.z) < .75) v *= .2;
    n.pos.x += Math.sin(n.yaw) * v * dt; n.pos.z += Math.cos(n.yaw) * v * dt;
    n.act.timeScale = v / n.vel;
    // longe demais do tio: reaparece perto (fora da câmera)
    const dist = Math.hypot(n.pos.x - tio.pos.x, n.pos.z - tio.pos.z);
    if (dist > 55) { spawnNpc(n); const d2 = Math.hypot(n.pos.x - camera.position.x, n.pos.z - camera.position.z); if (d2 < 12) spawnNpc(n); }
    let visivel = dist < 60;
    if (((tio.caminhao || tio.cenaLivre) && dist < 45) || (trabalho && trabalho.naArea(n.pos.x, n.pos.z))) { visivel = false; n.sumiu = true; } // cena do patrão: ninguém passa perto
    else if (n.sumiu) { n.sumiu = false; spawnNpc(n); }
    if (visivel && Math.hypot(n.pos.x - camera.position.x, n.pos.z - camera.position.z) < 1.8) visivel = false; // não atravessa a lente
    n.obj.visible = visivel;
    if (visivel) { n.mixer.update(dt); n.obj.position.copy(n.pos); n.obj.rotation.y = n.yaw; }
  }
}

// ---------------- pombos (bando atravessando o céu)
const BIRDS = 9;
const birdGeo = new THREE.BufferGeometry();
birdGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .12, -.45, .12, -.05, 0, 0, -.18, 0, 0, .12, 0, 0, -.18, .45, .12, -.05], 3));
birdGeo.computeVertexNormals();
const birds = new THREE.InstancedMesh(birdGeo, new THREE.MeshBasicMaterial({ color: 0x2a2630, side: THREE.DoubleSide }), BIRDS);
birds.frustumCulled = false; scene.add(birds);
const bando = { t: 99, dur: 14, o: new THREE.Vector3(), d: new THREE.Vector3(), offs: [] };
for (let k = 0; k < BIRDS; k++) bando.offs.push([(rnd() - .5) * 6, (rnd() - .5) * 2, (rnd() - .5) * 6, rnd() * 6]);
const _bm = new THREE.Matrix4(), _bq = new THREE.Quaternion(), _bs = new THREE.Vector3(), _bp = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
function atualizaPombos(dt) {
  bando.t += dt;
  if (bando.t > bando.dur + 10) { // novo voo a cada ~24 s
    bando.t = 0; const a = rnd() * Math.PI * 2;
    bando.d.set(Math.cos(a), 0, Math.sin(a));
    bando.o.copy(tio.pos).addScaledVector(bando.d, -60); bando.o.y = 14 + rnd() * 8;
  }
  const yaw = Math.atan2(bando.d.x, bando.d.z);
  for (let k = 0; k < BIRDS; k++) {
    const o = bando.offs[k];
    _bp.copy(bando.o).addScaledVector(bando.d, bando.t * 9); _bp.x += o[0]; _bp.y += o[1] + Math.sin(bando.t * 1.5 + o[3]) * .5; _bp.z += o[2];
    const flap = Math.sin(bando.t * 14 + o[3]);
    _bq.setFromAxisAngle(_up, yaw); _bs.set(1, flap, 1);
    _bm.compose(_bp, _bq, _bs); birds.setMatrixAt(k, _bm);
  }
  birds.instanceMatrix.needsUpdate = true;
  birds.visible = bando.t < bando.dur;
}

// ---------------- carros
const PARK = 30, MOV = 12;
const cars = buildCars(scene, PARK + MOV);
let ci = 0; const parados = []; // carros estacionados (para tirar da frente do caminhão do patrão)
for (let i = 0; i <= N && ci < PARK; i++) for (let j = 0; j <= N && ci < PARK; j++) {
  if (rnd() < .4) continue;
  const horiz = rnd() < .5, side = rnd() < .5 ? 1 : -1, t = (rnd() - .5) * (P - STREET - 14);
  const X = nodePos(i) + (horiz ? P / 2 + t : side * 3.15), Z = nodePos(j) + (horiz ? side * 3.15 : P / 2 + t);
  if (Math.abs(X) > nodePos(N) || Math.abs(Z) > nodePos(N)) continue;
  parados.push([ci, X, Z, horiz ? 0 : Math.PI / 2]); cars.set(ci++, X, Z, horiz ? 0 : Math.PI / 2);
}
for (; ci < PARK; ci++) cars.set(ci, 999, 999, 0);
const movers = [];
for (let k = 0; k < MOV; k++) {
  const w = makeWalker(1.25, Math.floor(rnd() * (N + 1)), Math.floor(rnd() * (N + 1)));
  nextSegment(w, false); nextSegment(w);
  const p = w.pts.shift();
  movers.push({ w, x: p.x, z: p.y, yaw: 0, v: 7 + rnd() * 3 });
}

// ---------------- vapor dos bueiros
const PUFF = 3, puffN = city.steam.length * PUFF;
const puffPos = new Float32Array(puffN * 3), puffCol = new Float32Array(puffN * 3), puffT = new Float32Array(puffN);
for (let k = 0; k < puffN; k++) puffT[k] = rnd() * 4;
const puffGeo = new THREE.BufferGeometry();
puffGeo.setAttribute('position', new THREE.BufferAttribute(puffPos, 3)); puffGeo.setAttribute('color', new THREE.BufferAttribute(puffCol, 3));
const puffs = new THREE.Points(puffGeo, new THREE.PointsMaterial({ map: glowTex(), size: 2.6, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true }));
puffs.frustumCulled = false; scene.add(puffs);

// ---------------- câmera
const camModos = ['atras', 'lado', 'frente', 'atras', 'alto', 'lado'];
let camIdx = 0, camTroca = 0, camForce = null;
const camPos = new THREE.Vector3(0, 5, 10), camLook = new THREE.Vector3();
const _f = new THREE.Vector3(), _r = new THREE.Vector3(), _h = new THREE.Vector3(), _cp = new THREE.Vector3(), _cl = new THREE.Vector3();
const CAMS = { // [frente, direita, altura] da câmera ; [frente, altura] do alvo (zoom ~12% maior que o original; 'alto' é vista geral e não muda)
  atras: [-3.7, -1.05, 2.15, 1.8, 1.55], lado: [1.05, -4.2, 1.55, 0, 1.4], frente: [3.15, -.8, 1.6, 0, 1.5],
  alto: [-7, -6, 11, 3, 0], danca: [2.8, -1.95, 1.4, 0, 1.1] };
// impede a câmera de entrar nos prédios: fica sempre no corredor da rua
function naRua(v) {
  const lx = ((v.x - nodePos(0)) % P + P) % P, lz = ((v.z - nodePos(0)) % P + P) % P;
  const dx = Math.min(lx, P - lx), dz = Math.min(lz, P - lz), lim = SIDEWALK_OUT - .7;
  if (dx > lim && dz > lim) {
    if (dx - lim < dz - lim) v.x += (lx < P / 2 ? -1 : 1) * (dx - lim);
    else v.z += (lz < P / 2 ? -1 : 1) * (dz - lim);
  }
  return v;
}
function alvoCamera(modo) {
  // caminhão do patrão: plano aberto e parado, mostrando o tio e o caminhão juntos
  if (trabalho && tio.estado !== 'evento') return trabalho.camera(_cp, _cl);
  const pl = tio.planoEvento;
  if (pl && pl.cam && tio.estado === 'evento') { _cp.copy(pl.cam); _cl.copy(pl.olha); return [_cp, _cl]; }
  if (pl && tio.estado === 'evento') {
    _cp.copy(pl.base).addScaledVector(pl.f, 7.2).addScaledVector(pl.r, .7); _cp.y += 2.3;
    _cl.copy(pl.base).addScaledVector(pl.r, -1.3).addScaledVector(pl.f, -.4); _cl.y += 1.3;
    naRua(_cp); return [_cp, _cl];
  }
  const c = CAMS[modo];
  const yc = tio.camYaw ?? tio.yaw;
  _f.set(Math.sin(yc), 0, Math.cos(yc)); _r.set(-_f.z, 0, _f.x);
  _cp.copy(tio.pos).addScaledVector(_f, c[0]).addScaledVector(_r, c[1]); _cp.y += c[2];
  _cl.copy(tio.pos).addScaledVector(_f, c[3]); _cl.y += c[4];
  naRua(_cp);
  // se a parede empurrou a câmera para perto demais, sobe um pouco para enxergar por cima
  const dh = Math.hypot(_cp.x - tio.pos.x, _cp.z - tio.pos.z);
  if (dh < 3.2 && modo !== 'frente') _cp.y += (3.2 - dh) * 1.2;
  return [_cp, _cl];
}

// ---------------- balão de fala
const balao = document.getElementById('balao');
const bFoto = document.getElementById('b-foto'), bNome = document.getElementById('b-nome'), bPerg = document.getElementById('b-perg'), bResp = document.getElementById('b-resp');
const tmpV = new THREE.Vector3(); let bw = 0, bh = 0, bx = -1, by = -1;
function posicionaBalao() {
  if (!tio.obj || balao.style.display === 'none') return;
  tmpV.copy(tio.pos); tmpV.y += 2.0; tmpV.project(camera);
  let x = (tmpV.x * .5 + .5) * SW, y = (-tmpV.y * .5 + .5) * SH - 18; // ponta do balão acima da cabeça
  if (!bw) { bw = balao.offsetWidth; bh = balao.offsetHeight; }
  x = Math.max(bw / 2 + 8, Math.min(SW - bw / 2 - 8, x));
  y = Math.max(bh + SH * .07, Math.min(SH * .6, y));
  const card = document.getElementById('cardapio'); // não cobre a placa de presentes
  if (card && card.offsetParent) { const cb = card.offsetTop + card.offsetHeight + 8, cx0 = card.offsetLeft - 8;
    if (x + bw / 2 > cx0 && y - bh < cb) { // encostaria nos presentes: primeiro tenta ir pro lado esquerdo, senão desce
      if (cx0 - bw >= 8) x = cx0 - bw / 2; else y = Math.min(SH * .6, cb + bh); } }
  let cauda = null;
  if (CFG.jogo) { // modo jogo: balão menor, puxado pra direita (não tampa o caminho), a ponta continua apontando pro tio
    const hx = x; x = Math.max(bw / 2 + 8, Math.min(SW - bw / 2 - 6, hx + bw * .34));
    cauda = Math.round(Math.max(bw * .1, Math.min(bw * .9, hx - (x - bw / 2))));
  }
  if (CFG.jogo) { const u = SW / 100; x = bw / 2 + u * 1.5; y = bh + u * 23.5; cauda = null; } // modo jogo: balão fixo no canto de cima à esquerda (não tampa quem mandou ajudante nem o tchau)
  else if (cenaTouro || tio.balaoCanto) { x = bw / 2 + 6; y = bh + SH * .095; } // cena do touro: balão no canto de cima à esquerda (não tampa a pessoa montada)
  x = Math.round(x - bw / 2); y = Math.round(y - bh);
  if (x !== bx || y !== by) { bx = x; by = y; balao.style.transform = `translate(${x}px, ${y}px)`; }
  if (cauda !== null && cauda !== posicionaBalao.c) { posicionaBalao.c = cauda; balao.style.setProperty('--cauda', cauda + 'px'); }
}

// fila de falas
const fila = []; let tocando = false;
// fala tocando agora + geração: presente de cena corta a fala atual na hora
// (áudio e texto) e o fluxo antigo percebe pela geração e desiste sem
// esconder o balão da cena nem mexer na fila
let seguidasPres = 0;
let falaGen = 0, falaAtual = null, cancelaFala = null, vozSrc = null, balaoCenaSeq = 0, seguraFilaAte = 0;
function soltaMalvo() { if (tio.falaOutro) { const q = tio.falaOutro; tio.falaOutro = false; try { trabalho && trabalho[q] && trabalho[q]().falando(false); } catch { } } } // Malvo ou Chris terminou de falar
function encerraFala(f) { if (f && f.tipo === 'comentario' && !f.__contou) { f.__contou = true; window.__respostasTio = (window.__respostasTio || 0) + 1; } soltaMalvo(); if (f && !f.__done) { f.__done = true; try { f.onDone && f.onDone(); } catch { } if (f.prioridadeCena && f.cenaId && trabalho && trabalho.agradecimentoFim) try { trabalho.agradecimentoFim(f.cenaId); } catch { } } }
function interrompeFalaAtual(forca) {
  // presente novo chegando não corta o agradecimento/reclamação da cena
  // anterior: ele termina de falar e só então a próxima cena começa
  // (mostraBalaoCena força, porque aí a cena já foi liberada)
  if (!forca && falaAtual && falaAtual.prioridadeCena) return;
  falaGen++;
  const f = falaAtual; falaAtual = null;
  if (cancelaFala) { const c = cancelaFala; cancelaFala = null; try { c(); } catch { } }
  try { audioEl.pause(); audioEl.removeAttribute('src'); audioEl.load(); } catch { }
  if (vozSrc) { try { vozSrc.onended = null; vozSrc.stop(); } catch { } vozSrc = null; }
  try { speechSynthesis.cancel(); } catch { }
  tio.falando = false; aplaudindo = false; camForce = null; tocando = false;
  encerraFala(f); // avisa o servidor (não fica pendente), uma vez só
}
// balãozinho da cena: quem mandou + imagem/nome do presente certo.
// Corta a fala atual e some sozinho depois de alguns segundos (a cena segue);
// o agradecimento no fim da cena reusa o balão com os mesmos dados.
// CARTÃO DA CENA: foto + nome de quem mandou + presente e quantidade, na tela a cena inteira
const NOME_CENA_CARD = { cafe: '☕ TURBO', vento: '🌪️ VENTANIA', passaros: '🐦 PASSARADA', carrinho: '🛒 CARRINHO', empilhadeira: '🚜 EMPILHADEIRA' };
let cardCenaEl = null, cardCenaT = 0;
function cardCena(f) {
  try {
    const tipo = f.evJogo || tipoJogoPresente(f.gift); if (!NOME_CENA_CARD[tipo]) return;
    if (!cardCenaEl) { cardCenaEl = document.createElement('div'); cardCenaEl.id = 'cena-card'; (palco || document.body).appendChild(cardCenaEl);
      setInterval(() => { if (cardCenaEl.classList.contains('mostra') && !window.__cenaAtual && performance.now() - cardCenaT > 4000) cardCenaEl.classList.remove('mostra'); }, 300); }
    cardCenaEl.textContent = '';
    const foto = document.createElement('img'); foto.className = 'cc-foto'; foto.onerror = () => { foto.onerror = null; foto.src = fotoInicial(f.nome); }; foto.src = f.foto || fotoInicial(f.nome);
    const meio = document.createElement('div'); meio.className = 'cc-meio';
    const nome = document.createElement('div'); nome.className = 'cc-nome'; nome.textContent = String(f.nome || f.arroba || '').slice(0, 22);
    const oque = document.createElement('div'); oque.className = 'cc-oque'; oque.textContent = 'mandou ' + ((f.qtd || 1) > 1 ? (f.qtd + 'x ') : '') + (f.gift || 'um presente') + ' → ' + NOME_CENA_CARD[tipo];
    meio.append(nome, oque);
    const reserva = IMG_CENA_JOGO[f.evJogo] || IMG_CENA_JOGO[tipo] || IMG_CENA_JOGO.ajudante;
    const pres = document.createElement('img'); pres.className = 'cc-pres'; pres.onerror = () => { pres.onerror = null; if (pres.src.indexOf(reserva) < 0) pres.src = reserva; else pres.style.display = 'none'; }; pres.src = f.presenteImg || f.giftImg || reserva;
    const wrap = document.createElement('div'); wrap.className = 'cc-pwrap'; wrap.appendChild(pres);
    if ((f.qtd || 1) > 1) { const q = document.createElement('span'); q.className = 'cc-qtd'; q.textContent = 'x' + f.qtd; wrap.appendChild(q); }
    cardCenaEl.append(foto, meio, wrap);
    cardCenaEl.classList.remove('mostra'); void cardCenaEl.offsetWidth; cardCenaEl.classList.add('mostra'); cardCenaT = performance.now();
  } catch (e) { console.log('cartão da cena:', e.message); }
}
function mostraBalaoCena(f) {
  cardCena(f);
  interrompeFalaAtual(true);
  const seq = ++balaoCenaSeq;
  bFoto.src = f.foto || fotoInicial(f.nome);
  bNome.textContent = f.nome || f.arroba || '';
  montaPresenteNoBalao(f);
  bResp.textContent = '';
  balao.classList.remove('vip', 'sai'); balao.style.display = 'block'; bw = 0;
  void balao.offsetWidth; balao.classList.add('entra');
  setTimeout(() => { if (seq === balaoCenaSeq && !falaAtual) { balao.classList.remove('entra'); balao.classList.add('sai'); setTimeout(() => { if (seq === balaoCenaSeq && !falaAtual) balao.style.display = 'none'; }, 350); } }, 7000);
}
function fotoInicial(nome) {
  return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">' + (nome || '?')[0].toUpperCase() + '</text></svg>');
}
// imagem + nome do presente no balão; se a imagem do TikTok falhar, cai para
// a figura DAQUELA cena (Tiny Dino -> dino), nunca para o coração genérico
function montaPresenteNoBalao(f) {
  bPerg.textContent = '';
  const reserva = IMG_CENA_JOGO[f.evJogo] || IMG_CENA_JOGO[tipoJogoPresente(f.gift)] || IMG_CENA_JOGO.ajudante;
  const im = document.createElement('img'); im.className = 'presente-img'; im.alt = f.gift || '';
  im.onerror = () => { im.onerror = null; if (im.src.indexOf(reserva) < 0) im.src = reserva; else im.style.display = 'none'; };
  im.src = f.presenteImg || f.giftImg || reserva; bPerg.appendChild(im);
  if (f.gift) { const n = document.createElement('span'); n.className = 'presente-nome'; n.textContent = f.gift; bPerg.appendChild(n); }
  if ((f.qtd || 1) > 1) { const q = document.createElement('span'); q.className = 'presente-qtd'; q.textContent = f.qtd + 'x'; bPerg.appendChild(q); }
  bPerg.style.display = 'block';
}
const audioEl = new Audio(); let actx = null;
audioEl.crossOrigin = 'anonymous';
// amplificador da voz: ?volume=2 (padrão) — 1 = normal, 3 = bem alto
const GANHO = Math.max(.2, Math.min(5, parseFloat(qs.get('volume') || '2.8')));
// todos os sons passam por um limitador no fim: nada estoura, por mais que se somem
let mestre = null;
function saida() {
  if (mestre && mestre.context === actx) return mestre;
  const lim = actx.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .12;
  lim.connect(actx.destination); return (mestre = lim);
}
// nível de cada som: mede o volume médio e acerta o ganho para todos ficarem no mesmo nível (a voz fica uns dB acima)
const NIVEL_ALVO = -19; // dB médios dos efeitos (a voz fica perto de -16)
function ganhoNormal(buf) {
  if (buf.__g) return buf.__g;
  const d = buf.getChannelData(0), W = Math.max(1, Math.floor(buf.sampleRate * .4)); let soma = 0, n = 0;
  for (let i = 0; i + W <= d.length; i += W) { let e = 0; for (let j = i; j < i + W; j += 4) e += d[j] * d[j]; e /= W / 4; if (e > 3e-5) { soma += e; n++; } }
  const rms = n ? 10 * Math.log10(soma / n) : -20;
  return (buf.__g = Math.min(4, Math.pow(10, (NIVEL_ALVO - rms) / 20)));
}
let amplificado = false, volume = null; const _buf = new Uint8Array(512);
let compVozNo = null;
function compVoz() { // mesmo compressor da voz normal: segura os picos sem estourar
  if (compVozNo && compVozNo.context === actx) return compVozNo;
  const comp = actx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.knee.value = 6; comp.ratio.value = 5; comp.attack.value = .003; comp.release.value = .2;
  comp.connect(saida()); return (compVozNo = comp);
}
async function amplifica() {
  if (amplificado) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state !== 'running') { try { await Promise.race([actx.resume(), new Promise(r => setTimeout(r, 300))]); } catch { } }
    if (actx.state !== 'running') return; // sem permissão de áudio: toca normal, sem amplificar
    amplificado = true;
    const src = actx.createMediaElementSource(audioEl);
    volume = actx.createAnalyser(); volume.fftSize = 512; src.connect(volume); // pra boca acompanhar a voz
    const g = actx.createGain(); g.gain.value = GANHO;
    src.connect(g); g.connect(compVoz());
  } catch (e) { relata('amplificador falhou: ' + e.message); }
}
// efeitos sonoros curtos (garça chegando, peido) — tocados pelo Web Audio, com o mesmo volume da voz
const EFEITOS = { garca: 'sons/garca.mp3', peido: 'sons/peido.mp3', freio: 'sons/freio.mp3', patrao: 'sons/patrao.mp3', passos: 'sons/touro_passos.mp3', touroBravo: 'sons/touro_bravo.mp3', mugido: 'sons/touro_mugido.mp3', bizarro: 'sons/touro_bizarro.mp3', grito: 'sons/touro_grito.mp3', subindo: 'sons/touro_subindo.mp3', caindo: 'sons/touro_caindo.mp3', impacto: 'sons/touro_impacto.mp3', survive: 'sons/survive.mp3', briga: 'sons/briga.mp3', surviveIntro: 'sons/survive_intro.mp3' }, efBuf = {}, efRaw = {};
for (const [k, u] of Object.entries(EFEITOS)) efRaw[k] = fetch(u).then(r => r.arrayBuffer()).catch(() => null); // já baixa os sons no começo
let temVoz = true, somDaFala = true; // temVoz: esta tela é a que fala (o servidor escolhe uma só)
const efTocando = {};
function paraEfeito(nome, fade = .15) { const e = efTocando[nome]; if (!e) return; try { e.g.gain.setTargetAtTime(0, actx.currentTime, fade / 3); e.src.stop(actx.currentTime + fade); } catch { } delete efTocando[nome]; }
async function efeito(nome, vol = 1) {
  if (!somDaFala) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state !== 'running') { try { await Promise.race([actx.resume(), new Promise(r => setTimeout(r, 300))]); } catch { } }
    if (actx.state === 'running') {
      if (!efBuf[nome]) { const raw = await efRaw[nome]; efBuf[nome] = actx.decodeAudioData(raw ? raw.slice(0) : await (await fetch(EFEITOS[nome])).arrayBuffer()); }
      const src = actx.createBufferSource(); src.buffer = await efBuf[nome];
      const base = ganhoNormal(src.buffer) * vol;
      const g = actx.createGain(); g.gain.value = base; src.connect(g); g.connect(saida());
      const fim = new Promise(r => { src.onended = r; setTimeout(r, (src.buffer.duration + .5) * 1000); });
      efTocando[nome] = { src, g, base }; src.start(); return fim;
    }
  } catch (e) { relata('efeito ' + nome + ' falhou: ' + e.message); }
  try { const a = new Audio(EFEITOS[nome]); a.volume = Math.min(1, vol); await a.play(); return new Promise(r => { a.onended = r; a.onerror = r; setTimeout(r, 8000); }); } catch { }
}
function batida() { // pancada seca (tio batendo dentro do caminhão)
  if (!somDaFala) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const t0 = actx.currentTime;
    const n = actx.createBuffer(1, actx.sampleRate * .35, actx.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const ns = actx.createBufferSource(); ns.buffer = n; const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    const gn = actx.createGain(); gn.gain.value = 1.1; ns.connect(lp); lp.connect(gn); gn.connect(saida()); ns.start(t0);
    const o = actx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(110, t0); o.frequency.exponentialRampToValueAtTime(40, t0 + .3);
    const go = actx.createGain(); go.gain.setValueAtTime(1.1, t0); go.gain.exponentialRampToValueAtTime(.001, t0 + .35); o.connect(go); go.connect(saida()); o.start(t0); o.stop(t0 + .4);
  } catch { }
}
function tocaAudio(url, forte) { // toca um áudio do servidor (ex.: o grito) sem mexer no balão
  if (!url || (!forte && !somDaFala)) return; // forte = grito de cena: só a tela com voz chama, sempre toca
  (async () => {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state !== 'running') { try { await Promise.race([actx.resume(), new Promise(r => setTimeout(r, 300))]); } catch { } }
      if (actx.state === 'running') {
        const ab = await actx.decodeAudioData(await (await fetch(url)).arrayBuffer());
        const src = actx.createBufferSource(); src.buffer = ab; const g = actx.createGain();
        // forte: normaliza o nível e empurra bem acima do som da cena, pelo
        // mesmo compressor/limitador da voz (não estoura) — era isso que
        // faltava na ventania: a voz saía crua, volume 1, atrás do vento
        g.gain.value = ganhoNormal(ab) * (forte ? 1.9 : 1.15);
        src.connect(g); g.connect(forte ? compVoz() : saida()); src.start(); if (forte) window.__gritando = performance.now() + Math.max(1500, ab.duration * 1000 + 300); return;
      }
    } catch { }
    try { const a = new Audio(url); a.volume = 1; a.play().catch(() => { }); } catch { }
  })();
}
const C_HEMI = [new THREE.Color(0xffe6c8), new THREE.Color(0x8796c9)], C_CHAO = [new THREE.Color(0x5f5562), new THREE.Color(0x272333)], C_SOL = [new THREE.Color(0xffc28a), new THREE.Color(0x9fb3ff)];
function atualizaNoite(dt, now) {
  if (!CFG.jogo) return;
  if (!noite.prox) noite.prox = now + CICLO_MIN * 60e3;
  if (now > noite.prox && !window.__cenaAtual && !(window.__festaAte > now)) { noite.alvo = noite.alvo > .5 ? 0 : 1; noite.prox = now + CICLO_MIN * 60e3; relata(noite.alvo ? 'cenário: anoitecendo' : 'cenário: amanhecendo'); }
  const d = noite.alvo - noite.k; if (Math.abs(d) > 1e-4) noite.k += Math.sign(d) * Math.min(Math.abs(d), dt / 25); // 25 s de transição
  const k = Math.round(noite.k * 200) / 200; if (k === noite.ultimoK) return; noite.ultimoK = k;
  const e = k * k * (3 - 2 * k); // suave
  hemi.color.copy(C_HEMI[0]).lerp(C_HEMI[1], e); hemi.groundColor.copy(C_CHAO[0]).lerp(C_CHAO[1], e); hemi.intensity = 1.75 - 1.05 * e;
  sun.color.copy(C_SOL[0]).lerp(C_SOL[1], e); sun.intensity = 2.6 - 2.3 * e;
  luzFrente.intensity = 1.0 + .35 * e; scene.environmentIntensity = .3 - .12 * e;
  try { city.noite && city.noite(e); comercio && comercio.noite(e); } catch { }
  window.__noite = e > .5;
}
window.__trocaNoite = () => { noite.alvo = noite.alvo > .5 ? 0 : 1; noite.prox = performance.now() + CICLO_MIN * 60e3; };
function relata(t) { console.warn(t); try { window.__sock && window.__sock.emit('log', t); } catch { } }
async function falarAudio(texto, audioUrl) {
  const gen = falaGen; // se uma cena interromper, esta fala desiste na hora
  let dur = Math.max(2.5, texto.length / 14);
  let fim;
  const done = new Promise(res => fim = res);
  let cancela; const foiCancelada = new Promise(r => cancela = r);
  cancelaFala = () => { fim(); cancela(); }; // interrompeFalaAtual() resolve esta espera já
  let tocou = false;
  const mudo = !somDaFala; // tela sem voz: só mostra o texto (evita eco com a tela do OBS)
  if (mudo) audioUrl = null;
  if (audioUrl) {
    // 1º jeito: elemento de áudio
    try {
      audioEl.src = audioUrl; audioEl.volume = 1;
      await amplifica();
      await audioEl.play(); tocou = true;
      audioEl.onended = () => fim(); audioEl.onerror = () => fim();
      await new Promise(r => { if (isFinite(audioEl.duration)) r(); else audioEl.onloadedmetadata = r; setTimeout(r, 800); });
      if (isFinite(audioEl.duration)) dur = audioEl.duration;
    } catch (e) { relata('áudio 1 falhou: ' + (e && (e.name + ' ' + e.message))); }
    // 2º jeito: Web Audio (mais compatível com o OBS)
    if (!tocou) {
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state !== 'running') { try { await Promise.race([actx.resume(), new Promise(r => setTimeout(r, 400))]); } catch { } } // sem clique na tela o navegador não deixa: não fica esperando pra sempre
        if (actx.state !== 'running') throw new Error('som bloqueado: clique na tela');
        const buf = await (await fetch(audioUrl)).arrayBuffer();
        const ab = await actx.decodeAudioData(buf);
        const src = actx.createBufferSource(); src.buffer = ab; const g2 = actx.createGain(); g2.gain.value = GANHO; src.connect(g2); g2.connect(saida());
        vozSrc = src; // pra cena poder cortar também este caminho
        src.onended = () => { if (vozSrc === src) vozSrc = null; fim(); }; src.start(); tocou = true; dur = ab.duration;
        relata('áudio tocado pelo 2º jeito (Web Audio), estado: ' + actx.state);
      } catch (e) { relata('áudio 2 falhou: ' + (e && (e.name + ' ' + e.message))); }
    }
  }
  if (!tocou && !audioUrl && !mudo && 'speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(texto); u.lang = 'pt-BR'; u.rate = 1.02; u.pitch = .8;
    const v = speechSynthesis.getVoices().find(v => /pt[-_]BR/i.test(v.lang) && /\bmale|antonio|daniel|ricardo|homem|masculin/i.test(v.name) && !/female|feminin|maria|francisca|luciana|helo/i.test(v.name));
    if (v) { u.voice = v; u.onend = () => fim(); u.onerror = () => fim(); speechSynthesis.speak(u); tocou = true; }
    else relata('sem áudio para esta fala (e sem voz masculina no navegador): só o texto');
  }
  // texto aparecendo junto com a fala
  const t0 = performance.now();
  let ultimo = -1; const tick = () => { if (gen !== falaGen) return; const k = Math.min(1, (performance.now() - t0) / (dur * 1000 * .92)); const nn = Math.ceil(texto.length * k); if (nn !== ultimo) { ultimo = nn; bResp.textContent = texto.slice(0, nn); bw = 0; } if (k < 1 && tio.falando) requestAnimationFrame(tick); };
  tick();
  const limite = new Promise(r => setTimeout(r, (dur + 6) * 1000));
  if (!tocou) setTimeout(() => fim(), dur * 1000);
  const minimo = new Promise(r => setTimeout(r, Math.max(2500, texto.length / 15 * 1000)));
  await Promise.race([Promise.all([done, minimo]), limite, foiCancelada]); // interrupção da cena não espera o tempo mínimo
  if (gen === falaGen) bResp.textContent = texto; // interrompida: não escreve por cima do balão da cena
}
const falasVistas = new Set(); // a mesma fala nunca toca duas vezes nesta tela
export function receberFala(f) { if (f.teste) f.forcaSom = true; if (f.id) { if (falasVistas.has(f.id)) return; falasVistas.add(f.id); if (falasVistas.size > 300) falasVistas.clear(); }
  // presente passa na frente das falas que ainda não tocaram: na frente de presentes mais baratos;
  // e se for grande (5 moedas ou mais, ou com evento), na frente também dos comentários — no máximo a fala que já está tocando vem antes
  // cena fura a fila de tudo (no máximo termina a fala que já está tocando); o resto segue a ordem que o servidor mandou
  // (3 presentes, comentário de quem mandou presente, comentário normal)
  // agradecimento/reclamação de cena: na frente de TUDO que estava esperando
  // (falas velhas da fila não atropelam), mantendo a ordem entre cenas
  if (f.festa) { fila.unshift(f); tocarProxima(); return; }
  if (f.prioridadeCena) { const i = fila.findIndex(x => !x.prioridadeCena); if (i >= 0) fila.splice(i, 0, f); else fila.push(f); tocarProxima(); return; }
  if (f.urgente) { const i = fila.findIndex(x => !x.urgente && !x.evento); if (i >= 0) fila.splice(i, 0, f); else fila.push(f); tocarProxima(); return; }
  if (f.evento || f.prioridade) {
    const i = fila.findIndex(x => !x.evento);
    if (i >= 0) { fila.splice(i, 0, f); tocarProxima(); return; }
  }
  fila.push(f); tocarProxima(); }
function receberFalaJa(f) { f.forcaSom = true; fila.unshift(f); tocarProxima(); } // teste: passa na frente
let tocandoDesde = 0;
setInterval(() => { if (tocando && performance.now() - tocandoDesde > 150000) { relata('fala travada por 150 s: destravando a fila' + (bal.voo ? ' (estava no voo dos balões)' : '')); if (bal.voo) { try { fimVoo(); } catch { } } tocando = false; tio.falando = false; tocarProxima(); } }, 5000); // segurança: nada trava a fila pra sempre
async function tocarProxima() {
  if (tocando || !fila.length) return;
  if (CFG.jogo && window.__festaAte > performance.now()) { // caminhão cheio: só a fala da comemoração; o chat espera a festa acabar
    const kf = fila.findIndex(x => x.festa); if (kf < 0) { clearTimeout(tocarProxima.t); tocarProxima.t = setTimeout(tocarProxima, 400); return; }
    if (kf > 0) fila.unshift(fila.splice(kf, 1)[0]);
  } else if (CFG.jogo && (window.__cenaAtual || window.__cenaEsperando)) { clearTimeout(tocarProxima.t); tocarProxima.t = setTimeout(tocarProxima, 400); return; } // cena rolando: o tio não responde ninguém até ela acabar
  // regra dos 3 + 1: depois de 3 agradecimentos seguidos, um comentário que estiver esperando passa na frente
  if (CFG.jogo && seguidasPres >= 3 && fila.length > 1 && fila[0].tipo === 'presente' && !fila[0].prioridadeCena && !fila[0].festa) {
    const kc = fila.findIndex(x => x.tipo !== 'presente' && !x.festa); if (kc > 0) fila.unshift(fila.splice(kc, 1)[0]);
  }
  if (CFG.jogo && performance.now() < seguraFilaAte && !(fila[0] && fila[0].prioridadeCena)) { clearTimeout(tocarProxima.t); tocarProxima.t = setTimeout(tocarProxima, 300); return; } // cena acabou: espera o agradecimento dela chegar antes das falas velhas
  tocando = true; tocandoDesde = performance.now();
  const meu = ++falaGen, cancelada = () => meu !== falaGen; // cena nova corta esta fala
  if (faltamBaloes() && !(fila[0] && fila[0].evento === 'voo')) await esperaBaloes(); // o chat vê os balões subindo antes da próxima mensagem
  if (cancelada()) return; // interrompida antes de começar: a fila segue quando a cena deixar
  const f = fila.shift(); falaAtual = f; balaoCenaSeq++; // o balão agora é desta fala
  // fala do Malvo: quem fala é ele (a câmera vai pra ele e a boca do tio fica fechada)
  soltaMalvo(); if ((f.quem === 'malvo' || f.quem === 'chris') && trabalho && trabalho[f.quem] && trabalho[f.quem]().pronto()) { tio.falaOutro = f.quem; try { trabalho[f.quem]().falando(true); } catch { } }
  if (CFG.jogo && f.tipo === 'presente') { try { trabalho && trabalho.agradeceuAjudante && trabalho.agradeceuAjudante([f.nome, ...((f.pessoas || []).map(p => p.nome))]); } catch { } } // o ajudante dessa pessoa já pode ir embora
  seguidasPres = f.tipo === 'presente' ? seguidasPres + 1 : (f.festa ? seguidasPres : 0);
  if (f.prioridadeCena) seguraFilaAte = 0;
  bFoto.src = f.foto || fotoInicial(f.nome);
  bNome.textContent = f.nome || f.arroba || ''; // sempre o nome do perfil, nunca o @
  balao.querySelectorAll('.b-grupo').forEach(e => e.remove()); bFoto.style.display = ''; bNome.style.display = '';
  if (Array.isArray(f.pessoas) && f.pessoas.length > 1) { // várias pessoas juntas: cada foto separada, com o nome logo embaixo
    const g = document.createElement('div'); g.className = 'b-grupo';
    for (const p of f.pessoas.slice(0, 3)) {
      const c = document.createElement('div'); c.className = 'b-pess';
      const im = document.createElement('img'); im.alt = ''; im.src = p.foto || fotoInicial(p.nome);
      const nm = document.createElement('span'); nm.textContent = p.nome || p.arroba;
      c.append(im, nm); g.appendChild(c);
    }
    bFoto.style.display = 'none'; bNome.style.display = 'none'; bFoto.parentNode.appendChild(g);
  }
  if (f.presenteImg || f.tipo === 'presente') montaPresenteNoBalao(f); // figura + nome do presente (e "3x" se veio mais de um)
  else {
    bPerg.textContent = f.pergunta || (f.tipo === 'chegada' ? 'chegou na live 👋' : '');
    bPerg.style.display = bPerg.textContent ? 'block' : 'none';
  }
  bResp.textContent = '';
  if (CFG.jogo) { } // no modo jogo o presente mexe no trabalho (não para pra dançar)
  else if (f.acao) acao(f.acao); else if (f.danca) acao('danca'); // o servidor decide quando (dança no máx. 1x por minuto)
  const comBalao = f.tipo !== 'monologo' && f.tipo !== 'operador'; // falando sozinho: só a voz, sem balão
  balao.classList.toggle('vip', !!f.vip);
  if (comBalao) { balao.style.display = 'block'; bw = 0; balao.classList.remove('sai'); void balao.offsetWidth; balao.classList.add('entra'); }
  if (comBalao && CFG.jogo && f.tipo === 'presente') { const seqB = balaoCenaSeq; setTimeout(() => { if (seqB === balaoCenaSeq && falaAtual === f) { balao.classList.remove('entra'); balao.classList.add('sai'); setTimeout(() => { if (seqB === balaoCenaSeq && falaAtual === f) balao.style.display = 'none'; }, 350); } }, 2000); } // agradecimento: o balão aparece 2 s e some (a pessoa se vê trabalhando)
  tio.falando = true; camForce = tio.estado === 'acao' ? null : 'frente';
  somDaFala = temVoz || !!f.forcaSom;
  aplaudindo = f.tipo === 'presente';
  if (trabalho && f.tipo === 'presente' && !f.jornaisJa) try { trabalho.presente(f); } catch (e) { relata('presente no jogo: ' + e.message); } // o tio agradece e logo depois os jornais voam
  if (f.turma) sincronizaTurma(f.turma);
  try {
    if (f.evento === 'garca') { balao.style.display = 'none'; const L = f.garcaLugares || [], n = Math.max(1, Math.min(3, L.length || f.qtd || 1)); for (let i = 0; i < n; i++) await eventoGarca(i, L[i]); acao('bravo'); balao.style.display = 'block'; bw = 0; await espera(.3); }
    else if (f.evento === 'patrao') { tio.musicaCena = 'patrao'; await eventoPatraoChega(); await efeito('patrao'); } // o patrão desce brigando e rindo; depois o tio responde
  } catch (e) { relata('evento falhou: ' + e.message); }
  if (cancelada()) return;
  if (f.evento === 'diva') {
    try { await eventoDiva(f); } catch (e) { relata('diva falhou: ' + e.message); fimDiva(); }
  } else
  if (f.evento === 'voo') {
    try { await eventoVoo(f); } catch (e) { relata('voo falhou: ' + e.message); fimVoo(); }
  } else
  if (f.evento === 'touro' && touroBase && turmaKit) {
    try { await eventoTouro(f); } catch (e) { relata('touro falhou: ' + e.message); fimTouro(); }
  } else
  await falarAudio(f.resposta, f.audio);
  if (cancelada()) return; // cena cortou esta fala: não esconde o balão dela nem avança esta resposta
  if (f.evento === 'patrao' && tio.caminhao) {
    try {
      await eventoPatraoEntra(f);
      if (tio.caminhao) eventoPatraoVai();
      if (f.resposta3) { bResp.textContent = ''; await falarAudio(f.resposta3, f.audio4); } // reclama com quem chamou o patrão
      else if (f.resposta2 && !f.resposta3 && !tio.protestou) { bResp.textContent = ''; await falarAudio(f.resposta2, f.audio2); }
    } catch (e) { relata('caminhão falhou: ' + e.message); }
    tiraOlhoRoxo(); saiEvento(); tio.musicaCena = null;
  }
  if (cancelada()) return;
  const emRajada = f.rapida && fila[0] && fila[0].rapida; // respostas rápidas: uma atrás da outra, sem pausa
  await new Promise(r => setTimeout(r, f.rapida ? 250 : 1400));
  if (cancelada()) return;
  if (comBalao && !emRajada) {
    balao.classList.remove('entra'); balao.classList.add('sai');
    await new Promise(r => setTimeout(r, f.rapida ? 200 : 350));
    if (cancelada()) return;
    balao.style.display = 'none';
  }
  tio.falando = false; aplaudindo = false; camForce = null; camTroca = performance.now() + 4000;
  encerraFala(f); if (falaAtual === f) falaAtual = null;
  tocando = false;
  setTimeout(tocarProxima, emRajada ? 60 : f.rapida ? 200 : 500);
}


// =====================================================================
// ---------------- eventos de presente: garça, caminhão do patrão, turma
// =====================================================================
const animadores = []; // funções chamadas a cada quadro (dt); devolvem false quando acabam
function anima(fn) { animadores.push(fn); }
function atualizaAnimadores(dt) { for (let k = animadores.length - 1; k >= 0; k--) if (animadores[k](dt) === false) animadores.splice(k, 1); }
const espera = (s) => new Promise(r => setTimeout(r, s * 1000));
const lerpAng = (a, b, k) => { let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return a + d * k; };
const suave = (k) => k * k * (3 - 2 * k);
function eixosTio() { // f = sentido do caminhão na rua, r = lado da calçada (a rua fica em -r)
  // usa a POSIÇÃO do tio para achar a rua (antes usava só para onde ele estava virado,
  // e se ele estivesse de lado ou virando numa esquina o caminhão vinha atravessado ou de ré)
  const off = (v) => { const l = ((v - nodePos(0)) % P + P) % P; return l < P / 2 ? l : l - P; }; // distância até o meio da rua mais perto
  const ox = off(tio.pos.x), oz = off(tio.pos.z);
  const lo = ROAD_HALF - 1.5, hi = SIDEWALK_OUT + 1.5, okX = Math.abs(ox) > lo && Math.abs(ox) < hi, okZ = Math.abs(oz) > lo && Math.abs(oz) < hi;
  let aoLongoZ; // a rua corre no eixo Z (o tio está ao lado de uma rua de x constante)
  if (okX && !okZ) aoLongoZ = true; else if (okZ && !okX) aoLongoZ = false;
  else aoLongoZ = Math.abs(Math.cos(tio.yaw)) >= Math.abs(Math.sin(tio.yaw)); // na esquina: segue para onde ele olha
  // o caminhão anda com a calçada do lado direito (porta do motorista do lado da calçada)
  const f = aoLongoZ ? new THREE.Vector3(0, 0, -Math.sign(ox || 1)) : new THREE.Vector3(Math.sign(oz || 1), 0, 0);
  const r = new THREE.Vector3(-f.z, 0, f.x); // calçada fica em +r, a rua em -r
  return { f, r };
}
let camCorte = false;
function entraEvento() { tio.estado = 'evento'; tio.camYaw = tio.yaw; camCorte = true; }
function saiEvento() { tiraOlhoRoxo(); tio.balaoCanto = false; tio.estado = 'andar'; tio.camYaw = null; tio.planoEvento = null; tio.obj.visible = true; trocar('andar', .5); }

// ---------- modelos novos: turma (8 pessoas com os movimentos do tio), patrão e gaivota
const TURMA_RIGS = ['rig_CharRoot', 'rig_CharRoot003', 'rig_CharRoot004', 'rig_CharRoot001', 'rig_CharRoot006', 'rig_CharRoot002', 'rig_CharRoot007', 'rig_CharRoot005'];
const TURMA_ALT = [1.68, 1.78, 1.8, 1.7, 1.25, 1.82, 1.72, 1.66];
let turmaKit = null, patraoBase = null, patraoClips = [], gaivotaBase = null;
new GLTFLoader().load('models/turma.glb', (g) => {
  g.scene.updateMatrixWorld(true);
  turmaKit = TURMA_RIGS.map((nm, k) => {
    const rig = g.scene.getObjectByName(nm); if (!rig) return null;
    const clips = g.animations.filter(a => a.name.startsWith('c' + k + '_')).map(a => { const c = a.clone(); c.name = a.name.slice(a.name.indexOf('_') + 1); return c; });
    return { rig, clips, k, alt: TURMA_ALT[k] };
  }).filter(x => x && x.alt >= 1.4); // sem o personagem criança
  console.log('turma carregada', turmaKit.length);
}, undefined, (e) => relata('turma.glb falhou: ' + e.message));
new GLTFLoader().load('models/patrao.glb', (g) => { patraoBase = g.scene; patraoClips = g.animations;
  // "carregando" veio de um arquivo em outra escala: o quadril fica na altura da pose de bravo
  const ref = g.animations.find(c => c.name.startsWith('bravo'))?.tracks.find(t => /Hips\.position$/.test(t.name)), car = g.animations.find(c => c.name.startsWith('carregando'));
  if (ref && car) for (const tr of car.tracks) if (/Hips\.position$/.test(tr.name)) { const v = tr.values; for (let k = 0; k < v.length; k += 3) { v[k] = ref.values[0]; v[k + 1] = ref.values[1]; v[k + 2] = ref.values[2]; } } }, undefined, (e) => relata('patrao.glb falhou: ' + e.message));
let touroBase = null, touroClips = [];
new GLTFLoader().load('models/touro.glb', (g) => {
  const box = new THREE.Box3().setFromObject(g.scene), s = 2.7 / (box.max.z - box.min.z);
  g.scene.scale.setScalar(s); g.scene.position.y = -box.min.y * s;
  touroBase = g.scene; touroClips = g.animations;
  console.log('touro carregado', touroClips.map(c => c.name + ' ' + c.duration.toFixed(1)).join(', '));
}, undefined, (e) => relata('touro não carregou: ' + (e.message || e)));
new GLTFLoader().load('models/gaivota.glb', (g) => {
  // junta tudo num grupo só, já na posição final (asas no eixo X, frente em +Z)
  g.scene.updateMatrixWorld(true);
  const grp = new THREE.Group(); const box = new THREE.Box3();
  g.scene.traverse(o => { if (o.isMesh) { const m = new THREE.Mesh(o.geometry.clone().applyMatrix4(o.matrixWorld), o.material.clone()); m.material.metalness = 0; m.material.roughness = .8; grp.add(m); box.expandByObject(m); } });
  const c = box.getCenter(new THREE.Vector3()), span = box.max.x - box.min.x;
  for (const m of grp.children) { m.geometry.translate(-c.x, -c.y, -c.z); m.geometry.scale(1 / span, 1 / span, 1 / span); }
  gaivotaBase = grp;
}, undefined, (e) => relata('gaivota.glb falhou: ' + e.message));
function clonaPessoa(kit) {
  const m = cloneSkinned(kit.rig);
  kit.rig.matrixWorld.decompose(m.position, m.quaternion, m.scale); m.position.set(0, 0, 0);
  const inner = new THREE.Group(); inner.add(m);
  m.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.material = o.material.clone(); o.material.metalness = 0; o.material.roughness = .85; } });
  const mixer = new THREE.AnimationMixer(m); const acts = {};
  for (const c of kit.clips) { const a = mixer.clipAction(c); acts[c.name] = a; if (ACOES[c.name]?.once) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; } }
  acts.andar.play(); mixer.update(0); inner.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(inner, true); const h = box.max.y - box.min.y, s = kit.alt / h;
  m.scale.multiplyScalar(s);
  inner.updateMatrixWorld(true); const b2 = new THREE.Box3().setFromObject(inner, true);
  m.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
  return { inner, mixer, acts };
}
function criaPatrao() {
  if (!patraoBase) return null;
  const m = cloneSkinned(patraoBase); m.traverse(o => { if (o.isMesh) { o.frustumCulled = false; if (o.material) o.material.metalness = 0; } });
  const g = new THREE.Group(); g.add(m);
  const mixer0 = new THREE.AnimationMixer(m); const c0 = patraoClips.find(c => c.name.startsWith('bravo')); if (c0) { mixer0.clipAction(c0).play(); mixer0.update(0); }
  g.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(m, true), s = 1.72 / (box.max.y - box.min.y);
  m.scale.multiplyScalar(s); g.updateMatrixWorld(true); const b2 = new THREE.Box3().setFromObject(m, true);
  m.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
  const mixer = mixer0;
  const acts = {}; for (const c of patraoClips) acts[c.name.split('.')[0]] = mixer.clipAction(c);
  if (acts.bravo) acts.bravo.play();
  const osso = (n) => { let b = null; m.traverse(o => { if (!b && o.isBone && o.name.replace(/[^a-z]/gi, '').toLowerCase().endsWith(n.toLowerCase())) b = o; }); return b; };
  g.userData.bracos = { R: [osso('mixamorigRightArm'), osso('mixamorigRightForeArm'), osso('mixamorigRightHand')], L: [osso('mixamorigLeftArm'), osso('mixamorigLeftForeArm'), osso('mixamorigLeftHand')] };
  g.userData.mixer = mixer; g.userData.acts = acts; g.userData.ik = null; scene.add(g);
  anima((dt) => { if (!g.parent) return false; mixer.update(dt); if (g.userData.ik) { g.updateMatrixWorld(true); g.userData.ik(); } });
  return g;
}
function criaGaivota() {
  const g = new THREE.Group(); const flap = { value: 0 };
  for (const src of gaivotaBase.children) {
    const mat = src.material.clone();
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uFlap = flap;
      sh.vertexShader = 'uniform float uFlap;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`);
    };
    mat.customProgramCacheKey = () => 'gaivota';
    g.add(new THREE.Mesh(src.geometry, mat));
  }
  g.userData.asas = []; g.userData.flap = flap; g.scale.setScalar(1.7);
  return g;
}

// ---------- 🦢 garça
function criaGarca() {
  if (gaivotaBase) return criaGaivota();
  const g = new THREE.Group();
  const branco = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: .8 });
  const cinza = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: .8 });
  const amarelo = new THREE.MeshStandardMaterial({ color: 0xf2b134, roughness: .6 });
  const preto = new THREE.MeshBasicMaterial({ color: 0x111111 });
  const corpo = new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), branco); corpo.scale.set(1, .9, 2.1); g.add(corpo);
  const pesc = new THREE.Mesh(new THREE.CylinderGeometry(.045, .06, .55, 8), branco); pesc.position.set(0, .2, .45); pesc.rotation.x = .9; g.add(pesc);
  const cab = new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 8), branco); cab.position.set(0, .38, .66); g.add(cab);
  const olho = new THREE.Mesh(new THREE.SphereGeometry(.016, 6, 6), preto); olho.position.set(.06, .4, .7); g.add(olho); const olho2 = olho.clone(); olho2.position.x = -.06; g.add(olho2);
  const bico = new THREE.Mesh(new THREE.ConeGeometry(.03, .32, 8), amarelo); bico.rotation.x = Math.PI / 2; bico.position.set(0, .36, .88); g.add(bico);
  for (const s of [-1, 1]) { const perna = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .6, 5), preto); perna.rotation.x = Math.PI / 2 - .2; perna.position.set(s * .06, -.12, -.6); g.add(perna); }
  const asas = [];
  for (const s of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(s * .12, .08, .05); g.add(piv);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .28, s * .95, .02, .05, 0, 0, -.32, s * .95, .02, .05, s * .8, 0, -.25, 0, 0, -.32], 3)); geo.computeVertexNormals();
    piv.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: .8, side: THREE.DoubleSide })));
    const ponta = new THREE.Mesh(new THREE.PlaneGeometry(.22, .3), new THREE.MeshStandardMaterial({ color: 0x2b2b2b, side: THREE.DoubleSide }));
    ponta.rotation.x = -Math.PI / 2; ponta.position.set(s * .88, .025, -.08); piv.add(ponta);
    asas.push([piv, s]);
  }
  g.userData.asas = asas; g.scale.setScalar(.95);
  return g;
}
function texturaCoco() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#f7f6ef';
  const blob = (cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill(); };
  blob(64, 46, 30); blob(44, 56, 18); blob(86, 54, 16); blob(62, 28, 14);
  for (const [px, len, w] of [[42, 46, 7], [64, 70, 9], [88, 40, 6], [76, 56, 5]]) { x.fillRect(px - w / 2, 50, w, len); blob(px, 50 + len, w * .75); }
  x.fillStyle = 'rgba(120,130,90,.55)'; blob(60, 44, 9); blob(70, 50, 6);
  x.fillStyle = 'rgba(40,40,40,.5)'; blob(56, 40, 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let texCoco = null; const manchas = [];
const _ray = new THREE.Raycaster();
let fimManchas = null, matCoco = null;
function alvoCareca() { // topo da cabeça (onde cai o cocô quando acerta a careca)
  if (!tio.cabeca) return null;
  tio.obj.updateMatrixWorld(true);
  if (tio.topoCabeca) return tio.cabeca.localToWorld(tio.topoCabeca.clone());
  const p = tio.cabeca.getWorldPosition(new THREE.Vector3()); p.y += .2; return p;
}
function sujaCareca() {
  texCoco = texCoco || texturaCoco();
  matCoco = matCoco || new THREE.MeshBasicMaterial({ map: texCoco, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  if (!tio.cabeca || !tio.topoCabeca) return sujaFarda();
  // mancha "deitada" no alto da careca, presa no osso da cabeça (acompanha a cabeça)
  const n = tio.topoCabeca.clone().normalize();
  const R = .1, m = new THREE.Mesh(new THREE.SphereGeometry(R, 20, 10, 0, Math.PI * 2, 0, Math.PI * .3), matCoco); // casquinha com a curva da careca
  const esc = 1 / tio.cabeca.getWorldScale(new THREE.Vector3()).x;
  m.scale.setScalar(esc); m.position.copy(tio.topoCabeca).addScaledVector(n, (-R + .004) * esc);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); m.rotateY(rnd() * 6.28);
  tio.cabeca.add(m); manchas.push(m);
  clearTimeout(fimManchas);
  fimManchas = setTimeout(() => { for (const v of manchas) { v.parent && v.parent.remove(v); v.geometry.dispose(); } manchas.length = 0; }, 90000);
}
function sujaFarda() {
  texCoco = texCoco || texturaCoco();
  matCoco = matCoco || new THREE.MeshBasicMaterial({ map: texCoco, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  // as primeiras caem no peito; quanto mais garças, mais espalha (barriga, ombros, pernas) até sujar o macacão todo
  const n = manchas.length, esp = Math.min(1, n / 10);
  let lado = 0, alt = 1.3, z = tio.peitoZ || .18;
  for (let t = 0; t < 12; t++) {
    const l = (rnd() - .5) * 2 * (.08 + .17 * esp), a = 1.24 + rnd() * .14 - esp * rnd() * .7 + esp * rnd() * .06;
    const fz = tio.frenteCorpo && tio.frenteCorpo.get(Math.round(a / .05) + ':' + Math.round(l / .04));
    if (fz !== undefined || !tio.frenteCorpo) { lado = l; alt = a; z = fz ?? z; break; }
  }
  const tam = .26 + rnd() * .1 + esp * .06;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(tam * .85, tam), matCoco);
  const pos = tio.obj.localToWorld(new THREE.Vector3(lado, alt, z + .02));
  const f = new THREE.Vector3(Math.sin(tio.yaw), 0, Math.cos(tio.yaw));
  m.position.copy(pos); m.lookAt(pos.clone().add(f)); m.rotateZ((rnd() - .5) * 1.6);
  scene.add(m);
  // gruda no osso mais perto (assim a mancha da perna acompanha a perna andando)
  let osso = tio.peito || tio.obj, dm = 1e9; const bp = new THREE.Vector3();
  for (const b of tio.ossosMancha || []) { b.getWorldPosition(bp); const d = bp.distanceToSquared(pos); if (d < dm) { dm = d; osso = b; } }
  osso.attach(m);
  manchas.push(m);
  while (manchas.length > 40) { const v = manchas.shift(); v.parent && v.parent.remove(v); v.geometry.dispose(); }
  // todas somem juntas 1 minuto e meio depois da ÚLTIMA garça (se continuarem mandando, ele vai ficando cada vez mais sujo)
  clearTimeout(fimManchas);
  fimManchas = setTimeout(() => { for (const v of manchas) { v.parent && v.parent.remove(v); v.geometry.dispose(); } manchas.length = 0; }, 90000);
}
let garcaQuadro = -1;
function eventoGarca(i = 0, lugar) {
  const naCareca = (lugar ? lugar === 'careca' : rnd() < .35) && !!tio.topoCabeca; // o servidor sorteia onde cai (a fala combina com o lugar) // às vezes acerta bem no alto da careca
  return new Promise(res => {
    const ave = criaGarca(); scene.add(ave); efeito('garca');
    // a garça aparece SEMPRE por cima dos balões (o chat tem que ver o passarinho); o cardápio fica clarinho enquanto ela passa
    // (desenhada por último, depois de apagar a profundidade uma vez: fica na frente de tudo, mas com as próprias partes certinhas)
    ave.traverse(o => { if (o.isMesh) { for (const m of [].concat(o.material)) m.transparent = true; o.renderOrder = 20;
      o.onBeforeRender = (r) => { const fr = r.info.render.frame; if (garcaQuadro !== fr) { garcaQuadro = fr; r.clearDepth(); } }; } });
    const card = document.getElementById('cardapio'); if (card) { card.style.transition = 'opacity .3s'; card.style.opacity = '.25'; }
    const volta = () => { if (card) card.style.opacity = ''; };
    const { f } = { f: new THREE.Vector3(Math.sin(tio.yaw), 0, Math.cos(tio.yaw)) };
    const lat = new THREE.Vector3(f.z, 0, -f.x), lado = i ? (i % 2 ? -1 : 1) * (eventoGarca.lado || 1) : (eventoGarca.lado = rnd() < .5 ? 1 : -1);
    const T = 5.2; let t = 0, soltou = false, gota = null, tg = 0;
    anima((dt) => {
      t += dt;
      // chega devagar, paira em cima do tio, solta, e vai embora
      const k = t / T; let x;
      if (k < .35) x = -12 + 11.7 * suave(k / .35); else if (k < .6) x = -.3 + .6 * ((k - .35) / .25); else x = .3 + 14 * Math.pow((k - .6) / .4, 2);
      const fy = Math.sin(k * Math.PI) * .25;
      const base = new THREE.Vector3(Math.sin(tio.camYaw ?? tio.yaw), 0, Math.cos(tio.camYaw ?? tio.yaw));
      const lt = new THREE.Vector3(base.z, 0, -base.x);
      ave.position.copy(tio.pos).addScaledVector(base, -1.4).addScaledVector(lt, x * lado * .8); ave.position.y = tio.pos.y + 2.5 + fy;
      ave.lookAt(ave.position.clone().addScaledVector(lt, lado).add(new THREE.Vector3(0, k > .6 ? .15 : 0, 0)));
      const bate = k > .35 && k < .6 ? Math.sin(t * 22) * .45 : Math.sin(t * 11) * .7;
      for (const [piv, s] of ave.userData.asas) piv.rotation.z = s * bate;
      if (ave.userData.flap) ave.userData.flap.value = bate;
      if (!soltou && k > .45) {
        soltou = true;
        gota = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf7f6ef, transparent: true })); gota.renderOrder = 21;
        gota.position.copy(ave.position); gota.position.y -= .15; scene.add(gota);
      }
      if (gota) {
        tg += dt; const alvo = naCareca ? (alvoCareca() || tio.pos.clone().setY(tio.pos.y + 1.75)) : tio.pos.clone().addScaledVector(base, .18).setY(tio.pos.y + 1.4);
        gota.position.lerp(alvo, Math.min(1, dt * 7 + tg * .12));
        if (gota.position.distanceTo(alvo) < .08 || tg > .7) { scene.remove(gota); gota = null; naCareca ? sujaCareca() : sujaFarda(); efeito('peido'); res(); }
      }
      if (t > T) { scene.remove(ave); volta(); if (!soltou) { sujaFarda(); efeito('peido'); res(); } return false; }
    });
  });
}

// ---------- 🚚 caminhão de jornal do patrão
let texJornal = null;
function texturaJornal() {
  if (texJornal) return texJornal; // uma vez só (já fica pronta na placa de vídeo)
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#f3eee2'; x.fillRect(0, 0, 512, 256);
  x.fillStyle = '#1f3b73'; x.fillRect(0, 0, 512, 46); x.fillRect(0, 210, 512, 46);
  x.fillStyle = '#c0262d'; x.font = 'bold 64px Georgia, serif'; x.textAlign = 'center'; x.fillText('JORNAL', 256, 112);
  x.fillStyle = '#1b1b1b'; x.font = 'bold 34px Georgia, serif'; x.fillText('DO BAIRRO', 256, 156);
  x.font = 'italic 22px Georgia, serif'; x.fillText('entregas desde 1962', 256, 192);
  x.fillStyle = '#ffffff'; x.font = 'bold 22px Arial'; x.fillText('DAILY NEWS • DAILY NEWS • DAILY NEWS', 256, 31);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (texJornal = t);
}
function criaCaminhao() {
  const g = new THREE.Group();
  const azul = new THREE.MeshStandardMaterial({ color: 0x1f3b73, roughness: .5 });
  const bau = new THREE.MeshStandardMaterial({ color: 0xf3eee2, roughness: .7 });
  const lado = new THREE.MeshStandardMaterial({ map: texturaJornal(), roughness: .7 });
  const vidro = new THREE.MeshStandardMaterial({ color: 0x223040, roughness: .2, metalness: .3 });
  const pneu = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: .9 });
  const cromo = new THREE.MeshStandardMaterial({ color: 0xcfd3d6, roughness: .3, metalness: .6 });
  // baú (atrás) com o nome do jornal dos dois lados
  const caixa = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.4, 4.2), [lado, lado, bau, bau, lado, bau]); caixa.position.set(0, 1.85, -.9); g.add(caixa);
  caixa.geometry.groups.forEach((gr, i) => gr.materialIndex = i);
  // cabine (frente)
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.7, 1.8), azul); cab.position.set(0, 1.4, 2.15); g.add(cab);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(2.1, .8, .8), azul); cap.position.set(0, .95, 3.35); g.add(cap);
  const para = new THREE.Mesh(new THREE.BoxGeometry(2.05, .7, .05), vidro); para.position.set(0, 1.8, 3.06); para.rotation.x = -.15; g.add(para);
  for (const s of [-1, 1]) { const jan = new THREE.Mesh(new THREE.BoxGeometry(.05, .6, .9), vidro); jan.position.set(s * 1.11, 1.75, 2.25); g.add(jan); }
  // porta do motorista (lado da calçada) com dobradiça na frente: abre para fora
  const dobra = new THREE.Group(); dobra.position.set(-1.12, 1.25, 2.2 + .475); g.add(dobra);
  const porta = new THREE.Mesh(new THREE.BoxGeometry(.04, 1.25, .95), new THREE.MeshStandardMaterial({ color: 0x2a4c8f, roughness: .5 })); porta.position.set(0, 0, -.475); dobra.add(porta);
  const janP = new THREE.Mesh(new THREE.BoxGeometry(.05, .45, .7), vidro); janP.position.set(-.01, .3, -.45); dobra.add(janP);
  g.userData.portaGeo = porta; g.userData.dobra = dobra;
  // alçapão no teto do baú (lado da calçada): o tio foge por ele
  const buraco = new THREE.Mesh(new THREE.PlaneGeometry(.68, .68), new THREE.MeshBasicMaterial({ color: 0x050505 })); buraco.rotation.x = -Math.PI / 2; buraco.position.set(-.55, 3.056, -.9); g.add(buraco);
  const alc = new THREE.Group(); alc.position.set(-.55 + .38, 3.06, -.9); g.add(alc);
  const tampa = new THREE.Mesh(new THREE.BoxGeometry(.76, .05, .76), new THREE.MeshStandardMaterial({ color: 0x8a8f96, roughness: .45, metalness: .5 })); tampa.position.set(-.38, .025, 0); alc.add(tampa);
  const puxador = new THREE.Mesh(new THREE.BoxGeometry(.06, .04, .22), cromo); puxador.position.set(-.66, .065, 0); alc.add(puxador);
  g.userData.alcapao = alc;
  const grade = new THREE.Mesh(new THREE.BoxGeometry(1.4, .5, .05), cromo); grade.position.set(0, .95, 3.76); g.add(grade);
  for (const s of [-1, 1]) { const farol = new THREE.Mesh(new THREE.CircleGeometry(.15, 12), new THREE.MeshBasicMaterial({ color: 0xfff3c4 })); farol.position.set(s * .78, 1.0, 3.77); g.add(farol); }
  const chassi = new THREE.Mesh(new THREE.BoxGeometry(2.0, .3, 6.6), new THREE.MeshStandardMaterial({ color: 0x222222 })); chassi.position.set(0, .55, .35); g.add(chassi);
  const rodas = [];
  for (const z of [2.6, -.7, -2.1]) for (const s of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(.48, .48, .35, 16), pneu); w.rotation.z = Math.PI / 2; w.position.set(s * 1.02, .48, z); g.add(w); rodas.push(w);
  }
  g.userData.rodas = rodas;
  return g;
}
function naEsquina() {
  const off = (v) => { const l = ((v - nodePos(0)) % P + P) % P; return Math.abs(l < P / 2 ? l : l - P); };
  const lim = SIDEWALK_OUT + 1.5; return off(tio.pos.x) < lim && off(tio.pos.z) < lim;
}
async function eventoPatraoChega() {
  // na esquina o caminhão não tem como chegar certinho (ia vir pela rua errada, atravessando prédio): espera o tio sair dela
  // (ele para de andar quando começa a falar, então não dá pra só esperar: anda sozinho até sair da esquina)
  if (naEsquina()) {
    const offS = (v) => { const l = ((v - nodePos(0)) % P + P) % P; return l < P / 2 ? l : l - P; };
    const ox = offS(tio.pos.x), oz = offS(tio.pos.z), lim = SIDEWALK_OUT + 2.5;
    const porX = Math.abs(Math.sin(tio.yaw)) >= Math.abs(Math.cos(tio.yaw));
    const dir = porX ? new THREE.Vector3(Math.sign(ox) || 1, 0, 0) : new THREE.Vector3(0, 0, Math.sign(oz) || 1);
    const falta = lim - Math.abs(porX ? ox : oz);
    if (falta > 0) {
      const ini = tio.pos.clone(), fim = ini.clone().addScaledVector(dir, falta), T = falta / 1.5;
      tio.estado = 'evento'; trocar('andar', .25); const y0 = tio.yaw, y1 = Math.atan2(dir.x, dir.z);
      await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / T); tio.yaw = lerpAng(y0, y1, Math.min(1, k * 4)); tio.pos.lerpVectors(ini, fim, k); if (k >= 1) { res(); return false; } }); });
    }
  }
  return new Promise(res => {
    entraEvento(); trocar('bravo', .5);
    const { f, r } = eixosTio();
    const cam = criaCaminhao(); scene.add(cam);
    const parada = tio.pos.clone().addScaledVector(r, -(OFF - 3.05)).addScaledVector(f, -1.6); parada.y = 0; // do lado do tio, na rua (lado -r), com a porta da cabine na frente dele
    tio.planoEvento = { base: tio.pos.clone(), f, r };
    // tira da rua os carros estacionados onde o caminhão vai passar e parar
    for (const [k, X, Z] of parados) { const dx = X - parada.x, dz = Z - parada.z, al = dx * f.x + dz * f.z, la = Math.abs(dx * r.x + dz * r.z); if (la < 3 && al > -40 && al < 8) cars.set(k, 999, 999, 0); }
    const inicio = parada.clone().addScaledVector(f, -34);
    cam.position.copy(inicio); cam.rotation.set(0, Math.atan2(f.x, f.z), 0, 'YXZ'); // só gira no chão (o lookAt às vezes virava o caminhão de cabeça pra baixo, enterrado)
    const T = 2.6; let t = 0, freou = false;
    anima((dt) => {
      t += dt;
      if (!freou && t > T - 1.6) { freou = true; efeito('freio'); } // pneus cantando até parar
      const k = Math.min(1, t / T), e = 1 - Math.pow(1 - k, 3); // freia chegando
      const ant = cam.position.clone();
      cam.position.lerpVectors(inicio, parada, e);
      const vel = cam.position.distanceTo(ant) / Math.max(dt, 1e-3);
      for (const w of cam.userData.rodas) w.rotation.x += vel * dt / .48;
      cam.rotation.x = k > .92 && k < 1 ? Math.sin(t * 30) * .01 : 0;
      if (k >= 1) {
        // o patrão desce da cabine e fica bravo do lado da porta
        const pat = criaPatrao();
        if (pat) { const porta = cam.position.clone().addScaledVector(r, 1.6).addScaledVector(f, 2.2); pat.position.set(porta.x, tio.pos.y, porta.z); pat.rotation.y = Math.atan2(tio.pos.x - porta.x, tio.pos.z - porta.z); tio.caminhao.patrao = pat; }
        res({ cam, f, r }); return false;
      }
    });
    tio.caminhao = { cam, f, r };
  });
}
// olho roxo (depois da briga com o patrão)
function botaOlhoRoxo() {
  tiraOlhoRoxo(); if (!tio.cabeca) return;
  tio.obj.updateMatrixWorld(true);
  const hp = tio.cabeca.getWorldPosition(new THREE.Vector3());
  const fw = new THREE.Vector3(0, 0, 1).transformDirection(tio.obj.matrixWorld); fw.y = 0; fw.normalize();
  const lado = new THREE.Vector3(-fw.z, 0, fw.x);
  const Hh = tio.altCabeca || .26;
  const m = new THREE.Mesh(new THREE.SphereGeometry(Hh * .13, 16, 12), new THREE.MeshStandardMaterial({ color: 0x4a1d5c, roughness: .55, emissive: 0x220a2c }));
  m.scale.set(1.15, .85, .3);
  m.position.copy(hp).addScaledVector(new THREE.Vector3(0, 1, 0), Hh * (tio.olhoY ?? .52)).addScaledVector(fw, Hh * (tio.olhoF ?? .4)).addScaledVector(lado, Hh * (tio.olhoL ?? .24));
  m.lookAt(m.position.clone().add(fw)); scene.add(m); tio.cabeca.attach(m); tio.olhoRoxo = m;
}
function tiraOlhoRoxo() { const m = tio.olhoRoxo; if (m) { m.parent && m.parent.remove(m); m.geometry.dispose(); tio.olhoRoxo = null; } }
function soco(forte = 1) { // tapa/soco: estalo + pancada surda
  if (!somDaFala) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const t0 = actx.currentTime;
    const n = actx.createBuffer(1, actx.sampleRate * .12, actx.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 5);
    const ns = actx.createBufferSource(); ns.buffer = n; const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900 + Math.random() * 900; bp.Q.value = .8;
    const gn = actx.createGain(); gn.gain.value = 1.6 * forte; ns.connect(bp); bp.connect(gn); gn.connect(saida()); ns.start(t0);
    const o = actx.createOscillator(); o.type = 'sine'; const f0 = 130 + Math.random() * 60; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(45, t0 + .18);
    const go = actx.createGain(); go.gain.setValueAtTime(1.2 * forte, t0); go.gain.exponentialRampToValueAtTime(.001, t0 + .22); o.connect(go); go.connect(saida()); o.start(t0); o.stop(t0 + .25);
  } catch { }
}
function nuvemPoeira(pos, n = 16) { // nuvem de poeira no chão (o tio caindo de cara)
  const ps = [];
  for (let k = 0; k < n; k++) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xb59a76, transparent: true, opacity: .7, depthWrite: false }));
    m.position.copy(pos); m.position.y += .15 + Math.random() * .4; m.position.x += (Math.random() - .5) * 1.4; m.position.z += (Math.random() - .5) * 1.4;
    const s0 = .6 + Math.random() * .8; m.scale.setScalar(s0); scene.add(m); ps.push({ m, s0, v: new THREE.Vector3((Math.random() - .5) * 1.5, .4 + Math.random() * .6, (Math.random() - .5) * 1.5), vida: 1.6 + Math.random() });
  }
  let t = 0; anima((dt) => { t += dt; let vivos = 0;
    for (const p of ps) { const k = t / p.vida; if (k >= 1) { if (p.m.parent) scene.remove(p.m); continue; } vivos++; p.m.position.addScaledVector(p.v, dt * (1 - k)); p.m.scale.setScalar(p.s0 * (1 + k * 2.2)); p.m.material.opacity = .7 * (1 - k); }
    if (!vivos) return false; });
}
async function eventoPatraoEntra(fala) {
  const gritoUrl = fala.audio3; tio.protestou = false;
  const { cam, f, r } = tio.caminhao;
  const pat = tio.caminhao.patrao;
  const porta = cam.position.clone().addScaledVector(r, 1.35).addScaledVector(f, 2.2); porta.y = tio.pos.y;
  const dobra = cam.userData.dobra;
  const abrePorta = (ang, T) => new Promise(res => { if (!dobra) return res(); const a0 = dobra.rotation.y; let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / T); dobra.rotation.y = a0 + (ang - a0) * suave(k); if (k >= 1) { res(); return false; } }); });
  const espera = (T) => new Promise(res => { let t = 0; anima((dt) => { t += dt; if (t > T) { res(); return false; } }); });
  const sacode = (forca, T) => new Promise(res => { let t = 0; anima((dt) => { t += dt; const e = forca * (1 - t / T); cam.rotation.z = Math.sin(t * 22) * .04 * e; cam.position.y = Math.abs(Math.sin(t * 13)) * .08 * e; if (t > T) { cam.rotation.z = 0; cam.position.y = 0; res(); return false; } }); });
  const dentro = cam.localToWorld(new THREE.Vector3(0, 1.3, 2.15));
  if (pat) {
    const ac = pat.userData.acts;
    const troca = (nome, fade = .25) => { const nova = ac[nome]; if (!nova) return; for (const [k, a] of Object.entries(ac)) if (k !== nome && a.isRunning()) { nova.reset().play(); nova.crossFadeFrom(a, fade, false); return; } nova.reset().play(); };
    const andaAte = (alvo, olhar, T) => new Promise(res => { const ini = pat.position.clone(), y0 = pat.rotation.y, y1 = Math.atan2(olhar.x, olhar.z); let t = 0;
      anima((dt) => { t += dt; const k = Math.min(1, t / T); pat.rotation.y = lerpAng(y0, y1, Math.min(1, k * 2.5)); pat.position.lerpVectors(ini, alvo, suave(k)); if (k >= 1) { res(); return false; } }); });
    const praRua = r.clone().negate();
    // 1) o patrão abre a porta do caminhão
    const naPorta = cam.position.clone().addScaledVector(r, 1.75).addScaledVector(f, 1.55); naPorta.y = pat.position.y;
    troca('andar'); await andaAte(naPorta, praRua, .55);
    if (ac.abrir_porta) { ac.abrir_porta.timeScale = 1.7; ac.abrir_porta.setLoop(THREE.LoopOnce, 1); ac.abrir_porta.clampWhenFinished = true; troca('abrir_porta', .2); }
    await espera(.45); await abrePorta(1.25, .4); await espera(.15);
    // 2) vai até o tio, que dá as costas tentando escapar, e agarra pela gola e pelo cós da calça
    tio.yaw = Math.atan2(praRua.x, praRua.z);
    const atras = tio.pos.clone().addScaledVector(r, .75); atras.y = pat.position.y;
    troca('andar'); await andaAte(atras, praRua, .8); troca('bravo');
    let ossNeck = null, ossHips = null; const ossosTio = [], _pv = new THREE.Vector3(); tio.obj.traverse(o => { if (o.isBone && /Neck$/.test(o.name)) ossNeck = o; if (o.isBone && /Hips$/.test(o.name)) ossHips = o; if (o.isBone && /(Head|Neck|Spine2|Hips|Arm|ForeArm|Hand|UpLeg|Leg|Foot)$/.test(o.name)) ossosTio.push(o); });
    let alto = 0;
    const segura = () => {
      const bF = new THREE.Vector3(Math.sin(pat.rotation.y), 0, Math.cos(pat.rotation.y)), bR = new THREE.Vector3(-bF.z, 0, bF.x);
      const quat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), pat.rotation.y);
      const pos = pat.position.clone().addScaledVector(bF, .55); pos.y = .12 + .25 * alto;
      tio.carregado = { pos, quat };
      return { bF, bR };
    };
    pat.userData.ik = () => {
      const { bF, bR } = segura();
      if (!ossNeck || !ossHips) return;
      tio.obj.position.copy(tio.carregado.pos); tio.obj.quaternion.copy(tio.carregado.quat); tio.obj.updateMatrixWorld(true);
      // não deixa o corpo do tio entrar no do patrão: nenhum osso do tio fica a menos de 35 cm na frente dele
      let perto = 1e9; for (const o of ossosTio) { o.getWorldPosition(_pv); perto = Math.min(perto, _pv.sub(pat.position).dot(bF)); }
      if (perto < .35) { tio.carregado.pos.addScaledVector(bF, .35 - perto); tio.obj.position.copy(tio.carregado.pos); tio.obj.updateMatrixWorld(true); }
      const gola = ossNeck.getWorldPosition(new THREE.Vector3()).addScaledVector(bF, -.1); gola.y += .04;
      const cos = ossHips.getWorldPosition(new THREE.Vector3()).addScaledVector(bF, -.14);
      ikBraco(pat.userData.bracos.R, gola, bR); ikBraco(pat.userData.bracos.L, cos, bR.clone().negate());
    };
    trocar(tio.acts.debatendo ? 'debatendo' : 'flutuar', .2); // o tio se debate
    // "me solta! não quero trabalhar!" enquanto é carregado
    let protesto = Promise.resolve();
    if (fala.resposta2 && fala.resposta3) { bResp.textContent = ''; tio.protestou = true; protesto = falarAudio(fala.resposta2, fala.audio2); }
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; alto = Math.min(1, t / .35); if (t > .7) { res(); return false; } }); });
    // 3) leva até a porta aberta e joga lá dentro
    const beira = porta.clone().addScaledVector(r, 1.3); beira.y = pat.position.y;
    troca('andar'); if (ac.andar) ac.andar.timeScale = 1.6; await andaAte(beira, praRua, 1.0); troca('bravo');
    await Promise.race([protesto, espera(3.5)]); // mesmo reclamando, o patrão joga ele lá dentro
    const ini = tio.carregado.pos.clone(), q0 = tio.carregado.quat.clone();
    pat.userData.ik = null;
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / .5);
      const p = ini.clone().lerp(dentro.clone().setY(.4), k); p.y += Math.sin(k * Math.PI) * 1.0;
      const q = q0.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), k * Math.PI * 1.5));
      tio.carregado = { pos: p, quat: q }; if (k >= 1) { res(); return false; } }); });
    tio.carregado = null; tio.obj.visible = false; tio.pos.copy(porta);
    pat.visible = false; // o patrão sobe atrás
    batida(); const tremor = sacode(1.4, .5); // pancada lá dentro: o caminhão balança
    // 4) bate a porta
    await espera(.15); await abrePorta(0, .2); batida(); await tremor;
    // lá dentro: briga com o patrão (o caminhão balança o tempo todo)
    await espera(.15);
    const briga = efeito('briga', 1.1);
    // o tio grita com o patrão lá de dentro ("toma essa pra aprender que hoje é meu dia de folga!"), depois o AAAHHH
    const gritos = (async () => { await espera(.3); if (fala.briga) { bResp.textContent = ''; await falarAudio(fala.briga, fala.audioBriga); } await espera(.3); })(); // só fala (sem gemido nem grito)
    let somAcabou = false, falaAcabou = false, brigando = true;
    briga.then(() => { somAcabou = true; }); gritos.then(() => { falaAcabou = true; brigando = false; paraEfeito('briga', .3); }); // acabou a fala, acaba a briga
    setTimeout(() => { brigando = false; paraEfeito('briga', .3); }, 6000);
    await new Promise(res => { let t = 0, tParou = null; anima((dt) => { t += dt; if (!brigando && tParou === null) tParou = t; const e = brigando ? 1 : Math.max(0, 1 - (t - tParou) * 3);
      cam.rotation.z = (Math.sin(t * 19) * .05 + Math.sin(t * 31) * .025) * e; cam.position.y = Math.abs(Math.sin(t * 11)) * .1 * e;
      if (!brigando && e <= 0) { cam.rotation.z = 0; cam.position.y = 0; res(); return false; } }); });
    await espera(.15);
  } else {
    trocar('andar', .3); tio.acts.andar.timeScale = 1;
    await new Promise(res => { const ini = tio.pos.clone(), yaw0 = tio.yaw, alvoYaw = Math.atan2(porta.x - ini.x, porta.z - ini.z); let t = 0;
      anima((dt) => { t += dt; const k = Math.min(1, t / 1.4); tio.yaw = lerpAng(yaw0, alvoYaw, Math.min(1, k * 3)); tio.pos.lerpVectors(ini, porta, suave(k)); if (k >= 1) { res(); return false; } }); });
    tio.obj.visible = false;
    await sacode(1, 1.5);
  }
  // 5) silêncio... o tio bota só a cabeça pra fora, em cima do baú, com o olho roxo
  const yawR = Math.atan2(r.x, r.z), qR = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawR);
  const teto = cam.localToWorld(new THREE.Vector3(0, 3.05, -.9)).addScaledVector(r, .55); // perto da beira do lado da calçada
  const chaoY = tio.pos.y;
  trocar('bravo', .01); tio.yaw = yawR;
  tio.carregado = { pos: teto.clone().setY(teto.y - 3), quat: qR.clone() }; tio.obj.visible = true;
  tio.obj.position.copy(tio.carregado.pos); tio.obj.quaternion.copy(qR); tio.mixer.update(.05); tio.obj.updateMatrixWorld(true);
  const altCab = tio.cabeca ? tio.cabeca.getWorldPosition(new THREE.Vector3()).y - tio.obj.position.y : 1.6;
  const pCab = teto.clone().setY(teto.y - altCab + .04), pEsc = pCab.clone().setY(pCab.y - .45);
  tio.carregado = { pos: pEsc.clone(), quat: qR.clone() };
  const planoLargo = tio.planoEvento;
  // abre o alçapão do teto (tuc!)
  const alc = cam.userData.alcapao;
  if (alc) { batida(); await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / .22); alc.rotation.z = -1.95 * (1 - Math.pow(1 - k, 3)); if (k >= 1) { res(); return false; } }); }); }
  await espera(.1);
  botaOlhoRoxo();
  const cabW = teto.clone().setY(teto.y + .22);
  tio.balaoCanto = true; // o balão vai pro canto pra não tampar a cara dele
  tio.planoEvento = { cam: cabW.clone().addScaledVector(r, 1.05).addScaledVector(f, .15).setY(cabW.y + .12), olha: cabW.clone().setY(cabW.y - .03), corte: true }; // zoom na cabeça
  await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = suave(Math.min(1, t / .35)); tio.carregado = { pos: pEsc.clone().lerp(pCab, k), quat: qR.clone() }; if (k >= 1) { res(); return false; } }); });
  await espera(1.5);
  // 6) sobe no teto do baú, olha pros dois lados e pula de cara no chão
  const pouso = porta.clone().addScaledVector(r, 2.1).addScaledVector(f, .8); pouso.y = chaoY;
  const meio = teto.clone().lerp(pouso, .5);
  tio.planoEvento = { cam: meio.clone().addScaledVector(f, 9.5).addScaledVector(r, 3.2).setY(chaoY + 3.1), olha: meio.clone().addScaledVector(r, .3).setY(chaoY + 2.3), corte: true }; // vê o teto e o chão
  const pTeto = teto.clone(); // pés em cima do baú
  if (tio.acts.saltando) trocar('saltando', .15);
  await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / .5); const p = pCab.clone().lerp(pTeto, suave(k)); p.y += Math.sin(k * Math.PI) * .35; tio.carregado = { pos: p, quat: qR.clone() }; if (k >= 1) { res(); return false; } }); });
  trocar('bravo', .25);
  const olha = (y1, T) => new Promise(res => { const y0 = tio.yaw; let t = 0; anima((dt) => { t += dt; const k = suave(Math.min(1, t / T)); tio.yaw = lerpAng(y0, y1, k);
    tio.carregado = { pos: pTeto.clone(), quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), tio.yaw) }; if (k >= 1) { res(); return false; } }); });
  await espera(.1);
  await olha(yawR + 1.0, .3); await espera(.25);
  await olha(yawR - 1.0, .4); await espera(.25);
  await olha(yawR, .2); await espera(.1);
  const porta2 = porta; const saida = porta2.clone().addScaledVector(r, .3); saida.y = chaoY;
  {
    // "peixinho" do teto: voa de barriga pra baixo e cai de cara na calçada
    trocar('flutuar', .1);
    tio.yaw = Math.atan2(r.x * 1.7 + f.x * .8, r.z * 1.7 + f.z * .8);
    const yawQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), tio.yaw);
    const quadDe = (pitch) => yawQ.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), pitch));
    const H = new THREE.Vector3(0, .95, 0); // altura do quadril no boneco
    const q0 = pTeto.clone(); q0.y = pTeto.y + .95;
    const q1 = porta2.clone().addScaledVector(r, 2.1).addScaledVector(f, .8); q1.y = chaoY + .2;
    const T = .8;
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / T);
      const qq = q0.clone().lerp(q1, k); qq.y = q0.y + (q1.y - q0.y) * k * k + Math.sin(k * Math.PI) * .7;
      const qt = quadDe(Math.min(Math.PI / 2, .3 + k * 1.6));
      tio.carregado = { pos: qq.clone().sub(H.clone().applyQuaternion(qt)), quat: qt };
      if (k >= 1) { res(); return false; } }); });
    nuvemPoeira(q1.clone().setY(chaoY), 18); soco(1.4); tio.balaoCanto = false;
    batida(); // pancada no chão
    // desliza um pouco de barriga
    const ini = q1.clone(), fim = q1.clone().addScaledVector(r, .45).addScaledVector(f, .2);
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / .3); const qq = ini.clone().lerp(fim, 1 - Math.pow(1 - k, 2)); const qt = quadDe(Math.PI / 2);
      tio.carregado = { pos: qq.clone().sub(H.clone().applyQuaternion(qt)), quat: qt }; if (k >= 1) { res(); return false; } }); });
    tio.pos.copy(fim).setY(saida.y);
    // do chão para a pose de levantar, sem pular de pé
    const lv0 = tio.acts.levantando, qd = quadDe(Math.PI / 2), pd = fim.clone().sub(H.clone().applyQuaternion(qd));
    const qEm = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), tio.yaw), pEm = tio.pos.clone();
    if (lv0) { lv0.timeScale = 0; lv0.time = 0; trocar('levantando', .3); }
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = suave(Math.min(1, t / .3));
      tio.carregado = { pos: pd.clone().lerp(pEm, k), quat: qd.clone().slerp(qEm, k) }; if (k >= 1) { res(); return false; } }); });
    tio.carregado = null;
  }
  // o patrão (já lá dentro) fecha a porta e vai embora enquanto o tio se levanta
  abrePorta(0, .3);
  if (tio.acts.levantando) {
    tio.acts.levantando.timeScale = 2.3; if (tio.mixer && tio.acts.levantando.getEffectiveWeight() < .9) trocar('levantando', .25);
    const D = tio.acts.levantando.getClip().duration / 2.3;
    setTimeout(() => { if (tio.caminhao) eventoPatraoVai(); }, 900);
    const lv = tio.acts.levantando, Dl = lv.getClip().duration;
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; if (lv.time >= Dl - .3 || t > D * 3) { res(); return false; } }); });
  } else eventoPatraoVai();
  scene.remove(pat || new THREE.Object3D()); if (tio.caminhao) tio.caminhao.patrao = null;
  tio.yaw = Math.atan2(f.x, f.z); trocar('bravo', .4);
}
// nenhuma parte do corpo atravessa o chão: se algum osso desceu abaixo do chão, sobe o corpo todo
const _vc = new THREE.Vector3();
function seguraNoChao() {
  if (!tio.ossosChao || !tio.obj.visible) return;
  const chao = tio.chaoY != null ? tio.chaoY : tio.pos.y;
  if (tio.obj.position.y > chao + 3) return; // lá no alto (céu, carregado): nada a fazer
  tio.obj.updateMatrixWorld(true);
  let falta = 0;
  for (const b of tio.ossosChao) { const y = b.o.getWorldPosition(_vc).y; falta = Math.max(falta, chao + b.f - y); }
  if (falta > .002) { tio.obj.position.y += falta; tio.obj.updateMatrixWorld(true); }
}
// =====================================================================
// ---------------- TOURO: passos, poeira, o touro com a pessoa montada dá uma chifrada e joga o tio no céu
let cenaTouro = null;
function criaTouro() {
  const holder = new THREE.Group();
  const m = cloneSkinned(touroBase); holder.add(m);
  m.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; } });
  const mixer = new THREE.AnimationMixer(m);
  const corre = mixer.clipAction(touroClips[2] || touroClips[0]); corre.timeScale = 2.1; corre.play();
  const parado = touroClips[0] ? mixer.clipAction(touroClips[0]) : null;
  // pescoço (para a chifrada) e lombo (onde a pessoa senta)
  const ossos = {}; m.traverse(o => { if (o.isBone) ossos[o.name.replace(/_\d+$/, '').replace('Quadruped_Skeleton_', '')] = o; });
  holder.userData = { mixer, corre, parado, pescoco: [ossos.Spine5, ossos.Spine6, ossos.Chest1].filter(Boolean), lombo: ossos.Spine2 || ossos.Spine1, chifrada: 0 };
  scene.add(holder);
  return holder;
}
function criaMontador(f) {
  const kit = turmaKit[(hashNome(f.nome || '') >>> 0) % turmaKit.length];
  const pe = clonaPessoa(kit);
  const holder = new THREE.Group(); holder.add(pe.inner); scene.add(holder);
  // sentado: congela a animação "sentar" no momento em que o quadril está mais baixo
  const sen = pe.acts.sentar; let tSen = 0;
  if (sen) { sen.play(); let menor = 1e9; let hips = null; pe.inner.traverse(o => { if (!hips && o.isBone && /Pelvis|Hips|bip[_\s]?\d*_?\d*$/i.test(o.name)) hips = o; });
    for (let t = 0; t < sen.getClip().duration; t += .2) { sen.time = t; pe.mixer.update(0); pe.inner.updateMatrixWorld(true); const y = hips ? hips.getWorldPosition(new THREE.Vector3()).y : 0; if (y < menor) { menor = y; tSen = t; } }
    sen.time = tSen; sen.paused = true; pe.acts.andar.stop(); }
  pe.mixer.update(0); pe.inner.updateMatrixWorld(true);
  const ossosP = {}; pe.inner.traverse(o => { const mm = o.isBone && /bip[_\s]?([LR])[_\s]?(Thigh|Calf)/i.exec(o.name); if (mm && !ossosP[mm[1] + mm[2]]) ossosP[mm[1] + mm[2]] = o; });
  let pelvis = null; pe.inner.traverse(o => { if (!pelvis && o.isBone && /Pelvis/i.test(o.name)) pelvis = o; });
  // altura do quadril sentado (para encaixar no lombo)
  const yQ = ossosP.LThigh ? ossosP.LThigh.getWorldPosition(new THREE.Vector3()).y : kit.alt * .45;
  // cabeça vira a foto
  let osCab = null; pe.inner.traverse(o => { if (!osCab && /^bip[_\s]?Head\d*_\d+$/i.test(o.name)) osCab = o; });
  if (!osCab) pe.inner.traverse(o => { if (!osCab && o.isBone && /head/i.test(o.name) && !/nub|top|end/i.test(o.name)) osCab = o; });
  if (osCab) osCab.scale.setScalar(.001);
  const cab = fotoCabeca(f.foto, f.nome); scene.add(cab);
  const rot = document.createElement('div'); rot.className = 'morador'; const sp = document.createElement('span'); sp.textContent = String(f.nome || f.arroba || '').slice(0, 18); rot.append(sp); // mesmo nome que aparece no balão da mensagem document.getElementById('palco').appendChild(rot);
  return { holder, pe, ossos: ossosBraco(pe.inner), pernas: ossosP, osCab, cab, rot, yQ, alt: kit.alt, tchau: 0 };
}
function hashNome(n) { let h = 0; for (const c of String(n)) h = (h * 31 + c.charCodeAt(0)) | 0; return h; }
function poeira(cena, pos, forte = 1) { // nuvenzinha de poeira que cresce e some
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xb59a76, transparent: true, opacity: .6 * forte, depthWrite: false }));
  m.position.copy(pos); m.position.y += .3 + Math.random() * .5; m.position.x += (Math.random() - .5) * 1.2; m.position.z += (Math.random() - .5) * 1.2;
  const s0 = 1 + Math.random(); m.scale.setScalar(s0); scene.add(m); cena.poeiras.push({ m, t: 0, s0, vida: 2 + Math.random() * 1.2 });
}
function feixeTouro(pos) { // feixe de luz de cima (sem luz de verdade: não recompila nada)
  const g = new THREE.Group(); g.position.copy(pos);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1.9, 9, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, opacity: .0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  cone.position.y = 4.5; g.add(cone);
  const disco = new THREE.Mesh(new THREE.CircleGeometry(2, 32), new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  disco.rotation.x = -Math.PI / 2; disco.position.y = .2; g.add(disco);
  scene.add(g);
  let alvo = 1, v = 0; anima((dt) => { v += (alvo - v) * Math.min(1, dt * 6); cone.material.opacity = .22 * v; disco.material.opacity = .35 * v; if (alvo === 0 && v < .02) { scene.remove(g); return false; } });
  return { some: () => { alvo = 0; } };
}
function fimTouro() {
  const c = cenaTouro; if (!c) return; cenaTouro = null; tio.musicaCena = null; // a trilha volta
  for (const p of c.poeiras) scene.remove(p.m);
  for (const n of c.nuvens || []) scene.remove(n);
  if (c.touro) scene.remove(c.touro);
  if (c.mont) { scene.remove(c.mont.holder); scene.remove(c.mont.cab); c.mont.rot.remove(); }
  tio.carregado = null; tio.cenaLivre = false; tio.obj.visible = true;
}
async function eventoTouro(f) {
  const espera = (T) => new Promise(res => { let t = 0; anima((dt) => { t += dt; if (t > T) { res(); return false; } }); });
  const { r } = eixosTio();
  // f: da rua, no sentido em que o tio estava andando (o touro vem de trás dele)
  let fw = new THREE.Vector3(Math.sin(tio.yaw), 0, Math.cos(tio.yaw)); const ax = new THREE.Vector3(-r.z, 0, r.x); if (fw.dot(ax) < 0) ax.negate(); const F = ax;
  tio.estado = 'evento'; tio.cenaLivre = true; trocar('bravo', .4);
  const base = tio.pos.clone();
  const c = cenaTouro = { poeiras: [], nuvens: [], lento: 1 };
  // câmera parada na frente do tio, olhando para trás dele (de onde o touro vem)
  tio.planoEvento = { cam: base.clone().addScaledVector(F, 5.2).addScaledVector(r, .9).setY(base.y + 1.9), olha: base.clone().addScaledVector(F, -6).setY(base.y + 1.1), corte: true };
  const touro = c.touro = criaTouro(); const T = touro.userData;
  const ini = base.clone().addScaledVector(F, -34); ini.y = base.y - .16;
  touro.position.copy(ini); touro.rotation.y = Math.atan2(F.x, F.z); touro.visible = false;
  const mont = c.mont = criaMontador(f);
  // a cada quadro: anima o touro, encaixa a pessoa no lombo, pernas abertas, mãos na "rédea" (ou dando tchau), foto e @
  anima((dt) => {
    if (cenaTouro !== c) return false;
    if (T.pescocoBase) T.pescoco.forEach((b, i) => b.quaternion.copy(T.pescocoBase[i])); // desfaz a chifrada do quadro anterior
    T.mixer.update(dt * c.lento); mont.pe.mixer.timeScale = c.lento;
    // chifrada: abaixa a cabeça e joga pra cima (sem acumular)
    if (T.pescoco.length) { T.pescocoBase = T.pescoco.map(b => b.quaternion.clone()); const a = T.chifrada; for (const b of T.pescoco) b.rotateX(a * .5); }
    touro.updateMatrixWorld(true);
    const lombo = T.lombo ? T.lombo.getWorldPosition(new THREE.Vector3()) : touro.position.clone().setY(1.3);
    mont.holder.position.set(lombo.x, lombo.y + .32 - mont.yQ, lombo.z); mont.holder.rotation.y = touro.rotation.y;
    mont.holder.visible = touro.visible; mont.cab.visible = touro.visible;
    mont.pe.mixer.update(dt); mont.holder.updateMatrixWorld(true);
    const bF = new THREE.Vector3(Math.sin(touro.rotation.y), 0, Math.cos(touro.rotation.y)), bR = new THREE.Vector3(-bF.z, 0, bF.x);
    for (const [L, sg] of [['L', -1], ['R', 1]]) { const th = mont.pernas[L + 'Thigh'], ca = mont.pernas[L + 'Calf']; if (!th || !ca) continue;
      const a = th.getWorldPosition(new THREE.Vector3()), b = ca.getWorldPosition(new THREE.Vector3()), d = b.clone().sub(a);
      const lado = bR.clone().multiplyScalar(sg * Math.sign(bR.dot(a.clone().sub(mont.holder.position)) || sg));
      miraOsso(th, d, d.clone().normalize().addScaledVector(lado, .8).normalize()); }
    if (mont.ossos) {
      const tt = performance.now() / 1000, pul = Math.abs(Math.sin(tt * 7)) * .05;
      const sL = mont.ossos.Lupperarm.getWorldPosition(new THREE.Vector3()), sR = mont.ossos.Rupperarm.getWorldPosition(new THREE.Vector3()), C = sL.clone().add(sR).multiplyScalar(.5);
      const ladoL = sL.clone().sub(C).setY(0).normalize(), ladoR = sR.clone().sub(C).setY(0).normalize();
      const redea = C.clone().addScaledVector(bF, .32); redea.y -= .28 - pul;
      ikBraco([mont.ossos.Lupperarm, mont.ossos.Lforearm, mont.ossos.Lhand], redea.clone().addScaledVector(ladoL, .1), ladoL);
      if (mont.tchau > 0) { const w = sR.clone().addScaledVector(ladoR, .3 + Math.sin(tt * 9) * .12); w.y += .42; ikBraco([mont.ossos.Rupperarm, mont.ossos.Rforearm, mont.ossos.Rhand], w, ladoR); }
      else ikBraco([mont.ossos.Rupperarm, mont.ossos.Rforearm, mont.ossos.Rhand], redea.clone().addScaledVector(ladoR, .1), ladoR);
    }
    if (mont.osCab) { mont.osCab.getWorldPosition(mont.cab.position); mont.cab.position.y += .1 * mont.alt / 1.75; }
    // @ em cima da foto
    const pr = mont.cab.position.clone(); pr.y += .3; pr.project(camera);
    const vis = touro.visible && pr.z < 1 && Math.abs(pr.x) < 1.1 && Math.abs(pr.y) < 1.1;
    mont.rot.style.display = vis ? 'flex' : 'none';
    if (vis) mont.rot.style.transform = `translate(${Math.round((pr.x * .5 + .5) * SW)}px, ${Math.round((-pr.y * .5 + .5) * SH)}px) translate(-50%, -100%)`;
    // poeira
    for (let i = c.poeiras.length - 1; i >= 0; i--) { const p = c.poeiras[i]; p.t += dt * c.lento; const k = p.t / p.vida; p.m.scale.setScalar(p.s0 * (1 + k * 3)); p.m.material.opacity = .6 * (1 - k); p.m.position.y += dt * .4; if (k >= 1) { scene.remove(p.m); c.poeiras.splice(i, 1); } }
  });
  const corre = (de, ate, vel, cada) => new Promise(res => { const d = de.distanceTo(ate), dir = ate.clone().sub(de).normalize(); touro.rotation.y = Math.atan2(dir.x, dir.z); let s = 0, acc = 0;
    anima((dt) => { if (cenaTouro !== c) { res(); return false; } s = Math.min(d, s + vel * dt * c.lento); touro.position.copy(de).addScaledVector(dir, s); acc += dt; if (acc > .06) { acc = 0; poeira(c, touro.position, 1); } if (cada) cada(s / d); if (s >= d) { res(); return false; } }); });
  // 1) passos e mugido lá longe; o tio para e olha pra trás
  tio.musicaCena = 'tensao'; // para a trilha e entra a música de tensão
  efeito('passos', .5); efeito('passos', .5);
  const yaw0 = tio.yaw, yawOlha = Math.atan2(-F.x + r.x * .6, -F.z + r.z * .6);
  anima((dt) => { if (cenaTouro !== c) return false; tio.yaw = lerpAng(tio.yaw, yawOlha, Math.min(1, dt * 4)); if (Math.abs(tio.yaw - yawOlha) < .02) return false; });
  // nuvem de poeira crescendo no fundo da rua
  let nuvem = true; (async () => { while (nuvem && cenaTouro === c) { for (let k = 0; k < 3; k++) poeira(c, ini, 1.3); await espera(.12); } })();
  await espera(2.6); // fica olhando a poeira, se perguntando o que é aquilo
  // 2) preocupado: "Meu Deus, o que é aquilo? Logo hoje!"
  efeito('passos', .7);
  await falarAudio(f.resposta, f.audio);
  // 3) o touro sai da poeira e PARA, sob um feixe de luz, com a câmera nele por 3 s (música de ação, sempre do começo)
  touro.visible = true; tio.musicaCena = 'acao'; efeito('touroBravo', 1); efeito('passos', 1);
  const atras = base.clone().addScaledVector(F, -1.9); atras.y = ini.y;
  const fora = ini.clone().addScaledVector(F, 5.5); // poucos metros pra fora da poeira
  setTimeout(() => { nuvem = false; }, 900);
  const planoTio = tio.planoEvento;
  const close = { cam: new THREE.Vector3(), olha: new THREE.Vector3(), corte: true };
  let foco = true;
  anima(() => { if (!foco || cenaTouro !== c) return false;
    close.cam.copy(touro.position).addScaledVector(F, 4.2).addScaledVector(r, 1.6); close.cam.y = touro.position.y + 1.9;
    close.olha.copy(mont.cab.position); close.olha.y -= .35;
    close.corte = true; tio.planoEvento = close; });
  await corre(ini, fora, 7);
  // parado, bufando, iluminado
  if (T.parado) { T.parado.reset().play(); T.parado.crossFadeFrom(T.corre, .3, false); }
  const luz = feixeTouro(touro.position); efeito('mugido', .9);
  await espera(3);
  // o tio vira pra frente tentando fugir; a câmera volta pro tio e o touro dispara
  luz.some(); foco = false; planoTio.corte = true; tio.planoEvento = planoTio;
  { const yF = Math.atan2(F.x, F.z); anima((dt) => { if (cenaTouro !== c) return false; tio.yaw = lerpAng(tio.yaw, yF, Math.min(1, dt * 6)); if (Math.abs(tio.yaw - yF) < .02) return false; }); }
  if (T.parado) { T.corre.reset().play(); T.corre.crossFadeFrom(T.parado, .2, false); }
  efeito('touroBravo', 1); efeito('passos', 1); setTimeout(() => efeito('passos', 1), 1400);
  await corre(fora, atras, 11, (k) => { T.chifrada = k > .9 ? -(k - .9) * 10 : 0; });
  // 4) chifrada de baixo pra cima: o tio voa e sai pelo alto da tela
  efeito('mugido', .8); batida();
  const tGrito = performance.now(); const gritando = efeito('grito', 1.1); efeito('subindo', .9); // AAAAHHH + efeito de desenho subindo
  let ch = 0; anima((dt) => { ch += dt; T.chifrada = ch < .18 ? -1 + ch / .18 * 2.2 : Math.max(0, 1.2 - (ch - .18) * 3); if (ch > .8) { T.chifrada = 0; return false; } });
  trocar(tio.acts.debatendo ? 'debatendo' : 'flutuar', .1);
  const H = new THREE.Vector3(0, .95, 0);
  const q0 = base.clone(); q0.y = base.y + .95;
  await new Promise(res => { let t = 0; anima((dt) => { t += dt; const p = q0.clone().addScaledVector(F, t * 2.2); p.y += t * 13 - t * t * 1.5;
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), tio.yaw).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -t * 5));
    tio.carregado = { pos: p.sub(H.clone().applyQuaternion(q)), quat: q }; if (t > 1.3) { res(); return false; } }); });
  // o touro diminui o passo e fica bufando no lugar
  T.corre.timeScale = .9;
  // 5) corta para o céu: o tio lá no alto, se debatendo e reclamando
  const ceu = base.clone(); ceu.y = 380;
  const camC = ceu.clone().addScaledVector(F, 4.6).addScaledVector(r, .6); camC.y -= .4;
  tio.planoEvento = { cam: camC, olha: ceu.clone().setY(ceu.y + 1.7), corte: true };
  const nuvemMat = new THREE.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, opacity: .85, depthWrite: false, fog: false });
  for (let k = 0; k < 14; k++) { const n = new THREE.Sprite(nuvemMat); n.position.copy(ceu).addScaledVector(F, -18 - Math.random() * 14).addScaledVector(r, (Math.random() - .5) * 40); n.position.y += (Math.random() - .3) * 30; n.scale.set(9 + Math.random() * 8, 4 + Math.random() * 3, 1); scene.add(n); c.nuvens.push(n); }
  let noAr = true, giro = 0;
  anima((dt) => { if (!noAr || cenaTouro !== c) return false; giro += dt;
    for (const n of c.nuvens) { n.position.y -= dt * 7; if (n.position.y < ceu.y - 20) n.position.y += 45; } // as nuvens "descem": ele está subindo
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-F.x, -F.z) + Math.sin(giro * 1.3) * .5).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.sin(giro * 2.1) * .35));
    const p = ceu.clone(); p.y += 1.0 + Math.sin(giro * 2.5) * .15; tio.carregado = { pos: p.sub(H.clone().applyQuaternion(q)), quat: q }; });
  await Promise.race([gritando, espera(3.2)]); await espera(.15); // ainda gritando lá no alto antes de falar
  await falarAudio(f.resposta2 || 'Pra que fazer isso?! Eu não posso pegar atestado, sou pai de família!', f.audio2);
  // começa a cair: as nuvens passam a subir, com o som de queda
  noAr = false; efeito('caindo', 1);
  await new Promise(res => { let t = 0; anima((dt) => { t += dt; for (const n of c.nuvens) n.position.y += dt * (8 + t * 14);
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-F.x, -F.z)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2 * Math.min(1, t)));
    const p = ceu.clone(); p.y += 1 - t * t * 3; tio.carregado = { pos: p.sub(H.clone().applyQuaternion(q)), quat: q }; if (t > 1.3) { res(); return false; } }); });
  for (const n of c.nuvens) scene.remove(n); c.nuvens = [];
  // 6) volta pra rua: cai de cara no chão, todo quebrado; o touro vai embora com a pessoa dando tchau
  tio.planoEvento = { cam: base.clone().addScaledVector(F, 5.6).addScaledVector(r, .9).setY(base.y + 2.1), olha: base.clone().addScaledVector(F, -2).setY(base.y + .7), corte: true };
  const saiDe = base.clone().addScaledVector(F, -7).addScaledVector(r, -2.6); saiDe.y = ini.y;
  const saiAte = base.clone().addScaledVector(F, 30).addScaledVector(r, -2.6); saiAte.y = ini.y;
  T.corre.timeScale = 2.1; touro.position.copy(saiDe); mont.tchau = 1; efeito('bizarro', .8);
  corre(saiDe, saiAte, 6.5).then(() => { if (cenaTouro === c) touro.visible = false; });
  const chao = base.clone().addScaledVector(F, .6); chao.y = base.y + .2;
  const yawCai = Math.atan2(F.x, F.z);
  const qCai = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawCai).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2));
  trocar('flutuar', .1);
  await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / .9); const p = chao.clone(); p.y += (1 - k * k) * 14;
    tio.carregado = { pos: p.sub(H.clone().applyQuaternion(qCai)), quat: qCai }; if (k >= 1) { res(); return false; } }); });
  paraEfeito('caindo', .1); efeito('impacto', 1.2);
  for (let k = 0; k < 14; k++) poeira(c, chao, .9);
  tio.yaw = yawCai; tio.pos.copy(chao).setY(base.y);
  // fica deitado de cara no chão, esticado, gemendo e reclamando
  const deitado = { pos: chao.clone().sub(H.clone().applyQuaternion(qCai)), quat: qCai.clone() };
  tio.carregado = deitado;
  const fl = tio.acts.flutuar; if (fl) { fl.time = .35; fl.timeScale = 0; } // fica estirado, parado
  await espera(.8);
  if (f.audio3) { tocaAudio(f.audio3); await espera(2.2); } // "aiii... minhas costas..."
  await espera(.4);
  // do chão para a pose de levantar (de joelhos), sem pulo
  { const lv0 = tio.acts.levantando, qEm = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawCai), pEm = tio.pos.clone();
    if (lv0) { lv0.timeScale = 0; lv0.time = 0; trocar('levantando', .5); }
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = suave(Math.min(1, t / .5));
      tio.carregado = { pos: deitado.pos.clone().lerp(pEm, k), quat: deitado.quat.clone().slerp(qEm, k) }; if (k >= 1) { res(); return false; } }); });
    tio.carregado = null; if (fl) fl.timeScale = 1; }
  if (tio.acts.levantando) {
    tio.acts.levantando.timeScale = .75; // levanta devagar, com dificuldade
    const lv = tio.acts.levantando, Dl = lv.getClip().duration;
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; if (lv.time >= Dl - .3 || t > 16) { res(); return false; } }); });
  } else await espera(2);
  // 7) já de pé, ainda dolorido, reclama com quem montou o touro
  trocar('bravo', .3); await espera(.4);
  if (f.resposta3) { bResp.textContent = ''; await falarAudio(f.resposta3, f.audio4); }
  await espera(.8);
  fimTouro(); tio.planoEvento = null;
  saiEvento();
}
// =====================================================================
// ---------------- BALÕES: cada rosa amarra um balão de gás nas costas do tio; com 100 ele sai voando
// =====================================================================
const BAL_MAX = 50; // com 50 rosas ele voa
const CORES_BALAO = [0xff3b5c, 0xffc02e, 0x37c3ff, 0x7be04a, 0xb46bff, 0xff7a2f, 0xff6ec7, 0x2ee6c4, 0xfff04a, 0x4a7bff];
// tudo num desenho só (InstancedMesh): 100 balões custam o mesmo que 1 (cena lisa, sem travar)
const geoBalao = new THREE.SphereGeometry(1, 20, 14);
const bal_geo = (() => { const no = new THREE.ConeGeometry(.16, .22, 8); no.rotateX(Math.PI); no.translate(0, -1.06, 0); // nozinho embaixo, na mesma malha
  return mergeGeometries([geoBalao.toNonIndexed(), no.toNonIndexed()]); })();
const bal = { lista: [], malha: null, linhas: null, voo: false, alvoN: 0, nuvens: [] };
bal.malha = new THREE.InstancedMesh(bal_geo || geoBalao, new THREE.MeshStandardMaterial({ roughness: .22, metalness: .05, transparent: true, opacity: .9, emissive: 0xffffff, emissiveIntensity: .06 }), BAL_MAX);
bal.malha.instanceMatrix.setUsage(THREE.DynamicDrawUsage); bal.malha.count = 0; bal.malha.frustumCulled = false; bal.malha.renderOrder = 2;
for (let i = 0; i < BAL_MAX; i++) bal.malha.setColorAt(i, new THREE.Color(0xffffff));
scene.add(bal.malha);
{ // barbantes: uma linha por balão (um único objeto, barato)
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(BAL_MAX * 2 * 3 + 6), 3));
  bal.linhas = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xf4f1ea, transparent: true, opacity: .75 }));
  bal.linhas.frustumCulled = false; scene.add(bal.linhas);
}
const somBalao = () => temVoz || CFG.modoTeste;
const raioBalao = (n) => Math.max(.062, Math.min(.15, .15 * Math.pow(8 / (8 + n), .35))); // vai diminuindo com a quantidade
// lugar de cada balão num cacho em pé (bola um pouco alta, distribuição de girassol); guardado pra não recalcular todo quadro
const _lugares = new Map();
function lugaresDoCacho(n) {
  if (_lugares.has(n)) return _lugares.get(n);
  const ga = Math.PI * (3 - Math.sqrt(5)), L = [];
  for (let i = 0; i < n; i++) { const k = (i + .5) / n, y = 1 - 2 * k, rr = Math.sqrt(Math.max(0, 1 - y * y)), th = i * ga, d = Math.cbrt((i * .618034 % 1) * .85 + .15);
    L.push(new THREE.Vector3(Math.cos(th) * rr * d, y * d * 1.05, Math.sin(th) * rr * d)); }
  _lugares.set(n, L); return L;
}
function novoBalao(anima_ = true) {
  const cor = new THREE.Color(CORES_BALAO[(bal.lista.length * 7 + Math.floor(Math.random() * 3)) % CORES_BALAO.length]);
  const b = { cor, s: anima_ ? 0 : 1, fase: Math.random() * 6.28, rel: null, vel: new THREE.Vector3(), pos: new THREE.Vector3() };
  bal.malha.setColorAt(bal.lista.length, cor); bal.malha.instanceColor.needsUpdate = true;
  bal.lista.push(b);
  if (anima_ && somBalao()) somEnche();
  return b;
}
function tiraBalao(estoura = false) {
  const b = bal.lista.pop(); if (!b) return;
  if (estoura) { estilhaco(b.pos, b.cor, raioBalao(bal.lista.length + 1)); if (somBalao()) somEstouro(); }
  bal.malha.count = bal.lista.length;
}
// mostra n balões (os novos entram um de cada vez, com som)
let timerEnche = null;
function mostraBaloes(n, animar) {
  n = Math.max(0, Math.min(BAL_MAX, n | 0)); bal.alvoN = n;
  try { if (!CFG.modoTeste) { localStorage.setItem('tioBaloes', String(n)); localStorage.setItem('tioBaloesT', String(Date.now())); } } catch { }
  if (bal.voo) { atualizaContador(n); return; } // no meio do voo a cena cuida dos balões
  clearTimeout(timerEnche);
  if (!animar) { while (bal.lista.length > n) tiraBalao(); while (bal.lista.length < n) novoBalao(false); atualizaContador(n); return; }
  while (bal.lista.length > n) tiraBalao();
  atualizaContador(bal.lista.length);
  // cada balão novo só sobe com a tela livre (sem cena e sem balão de mensagem), pro chat ver e ouvir ele subindo
  const passo = () => { if (bal.voo || bal.lista.length >= bal.alvoN) return;
    if (!telaLivre()) { timerEnche = setTimeout(passo, 200); return; }
    novoBalao(true); atualizaContador(bal.lista.length); timerEnche = setTimeout(passo, bal.alvoN - bal.lista.length > 20 ? 90 : 180); };
  passo();
}
const telaLivre = () => !bal.voo && tio.estado !== 'evento' && balao.style.display !== 'block';
const faltamBaloes = () => !bal.voo && bal.lista.length < bal.alvoN;
// antes da próxima mensagem: se tem balão esperando pra subir, espera eles subirem (no máximo 6 s)
async function esperaBaloes() { const t0 = performance.now(); while (faltamBaloes() && performance.now() - t0 < 6000) await new Promise(r => setTimeout(r, 100)); }
function atualizaContador(n) {
  const el = document.getElementById('cont-baloes'); if (el) el.textContent = `🎈 ${n}/${BAL_MAX}`;
  const bar = document.getElementById('barra-baloes'); if (bar) bar.style.width = (100 * n / BAL_MAX) + '%';
}
const _ancora = new THREE.Vector3(), _ancAnt = new THREE.Vector3(), _velA = new THREE.Vector3(), _fw = new THREE.Vector3(), _esq = new THREE.Vector3(), _alvo = new THREE.Vector3(), _bx = new THREE.Vector3(), _mB = new THREE.Matrix4(), _qB = new THREE.Quaternion(), _sB = new THREE.Vector3(), _eB = new THREE.Euler();
let _temAnt = false;
function atualizaBaloes(dt) {
  if (CFG.jogo) { if (bal.malha) bal.malha.visible = false; if (bal.linhas) bal.linhas.visible = false; return; } // no modo jogo não tem balão nas costas
  const n = bal.lista.length;
  const vis = n > 0 && tio.obj && tio.obj.visible && (bal.voo || tio.estado !== 'evento');
  bal.malha.visible = vis; bal.linhas.visible = vis;
  if (!vis) { for (const b of bal.lista) b.rel = null; _temAnt = false; return; }
  _fw.set(0, 0, 1).applyQuaternion(tio.obj.quaternion); _fw.y = 0; if (_fw.lengthSq() < 1e-4) _fw.set(0, 0, 1); _fw.normalize();
  (tio.peito || tio.obj).getWorldPosition(_ancora); _ancora.addScaledVector(_fw, -.17); // nas costas
  // quanto o tio andou (só na horizontal): o cacho fica um pouquinho pra trás quando ele anda; subindo, os balões continuam em cima
  if (_temAnt && dt > 0) { _velA.subVectors(_ancora, _ancAnt).divideScalar(dt); _velA.y = 0; if (_velA.length() > 6) _velA.setLength(6); } else _velA.set(0, 0, 0);
  _ancAnt.copy(_ancora); _temAnt = true;
  // esquerda da tela (assim o cacho não fica atrás do cardápio, que fica à direita)
  _esq.set(-1, 0, 0).applyQuaternion(camera.quaternion); _esq.y = 0; _esq.normalize();
  const r = raioBalao(n), R = r * 1.2 * Math.cbrt(n) + r;
  const lado = bal.voo ? 0 : .15 + R * .2;
  const t = performance.now() / 1000;
  const arr = bal.linhas.geometry.attributes.position.array;
  for (let i = 0; i < n; i++) {
    const b = bal.lista[i], L = lugaresDoCacho(n)[i];
    if (b.s < 1) b.s = Math.min(1, b.s + dt * 3.2);
    const cresce = b.s < 1 ? 1 - Math.pow(1 - b.s, 3) * (1 - .25 * Math.sin(b.s * 9)) : 1; // enche com um "boing"
    // alvo RELATIVO às costas: em pé, bem em cima dele (o gás puxa pra cima), um pouco pra esquerda da tela
    _alvo.set(L.x * R, .75 + R * 1.05 + L.y * R, L.z * R).addScaledVector(_fw, -.18).addScaledVector(_esq, lado).addScaledVector(_velA, -.06);
    _alvo.x += Math.sin(t * .9 + b.fase) * r * .25; _alvo.y += Math.sin(t * 1.3 + b.fase * 1.7) * r * .2; _alvo.z += Math.cos(t * .8 + b.fase) * r * .25;
    if (!b.rel) b.rel = b.s < 1 ? new THREE.Vector3(0, 0, 0) : _alvo.clone();
    // mola relativa: balanço suave sem ficar pra trás quando ele sobe
    _bx.copy(_alvo).sub(b.rel).multiplyScalar(18 * dt); b.vel.add(_bx); b.vel.multiplyScalar(Math.exp(-dt * 5)); b.rel.addScaledVector(b.vel, dt * 3);
    b.pos.copy(_ancora).add(b.rel);
    _eB.set(0, 0, Math.sin(t + b.fase) * .1); _qB.setFromEuler(_eB);
    _sB.set(r * cresce, r * 1.18 * cresce, r * cresce);
    _mB.compose(b.pos, _qB, _sB); bal.malha.setMatrixAt(i, _mB);
    const o = i * 6; arr[o] = _ancora.x; arr[o + 1] = _ancora.y; arr[o + 2] = _ancora.z;
    arr[o + 3] = b.pos.x; arr[o + 4] = b.pos.y - r * 1.25 * cresce; arr[o + 5] = b.pos.z;
  }
  bal.malha.count = n; bal.malha.instanceMatrix.needsUpdate = true;
  bal.linhas.geometry.setDrawRange(0, n * 2); bal.linhas.geometry.attributes.position.needsUpdate = true;
}
function estilhaco(pos, cor, s) { // pedacinhos de borracha voando quando estoura
  const mat = new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: 1, side: THREE.DoubleSide });
  const ps = []; const geo = new THREE.PlaneGeometry(s * .35, s * .22);
  for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(geo, mat); m.position.copy(pos); scene.add(m); ps.push({ m, v: new THREE.Vector3((Math.random() - .5) * 5, Math.random() * 3, (Math.random() - .5) * 5), w: Math.random() * 12 }); }
  let t = 0; anima((dt) => { t += dt; for (const p of ps) { p.v.y -= 9 * dt; p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += p.w * dt; p.m.rotation.y += p.w * .7 * dt; } mat.opacity = Math.max(0, 1 - t / .6);
    if (t > .6) { for (const p of ps) scene.remove(p.m); geo.dispose(); mat.dispose(); return false; } });
}
// ---- sons feitos aqui mesmo (sem arquivo): balão enchendo e estourando
function ctxSom() { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state !== 'running') { try { actx.resume(); } catch { } } return actx.state === 'running' ? actx : null; }
let ultimoEnche = 0;
function somEnche() { // "fuuup" macio de ar + rangidinho de borracha
  const ac = ctxSom(); if (!ac) return; const t0 = Math.max(ac.currentTime, ultimoEnche); ultimoEnche = t0 + .05;
  try {
    const dur = .42, n = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = n.getChannelData(0);
    let b = 0; for (let i = 0; i < d.length; i++) { b = b * .6 + (Math.random() * 2 - 1) * .4; d[i] = b; }
    const ns = ac.createBufferSource(); ns.buffer = n;
    const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2.2; const f0 = 380 + Math.random() * 120;
    bp.frequency.setValueAtTime(f0, t0); bp.frequency.exponentialRampToValueAtTime(f0 * 3.6, t0 + dur);
    const g = ac.createGain(); g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.55, t0 + .08); g.gain.setValueAtTime(.55, t0 + dur * .7); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    ns.connect(bp); bp.connect(g); g.connect(saida()); ns.start(t0);
    // rangido da borracha (curtinho, no fim)
    const o = ac.createOscillator(); o.type = 'triangle'; const t1 = t0 + dur * .78, fo = 700 + Math.random() * 300;
    o.frequency.setValueAtTime(fo, t1); o.frequency.linearRampToValueAtTime(fo * 1.5, t1 + .09);
    const vib = ac.createOscillator(); vib.frequency.value = 38; const vg = ac.createGain(); vg.gain.value = 60; vib.connect(vg); vg.connect(o.frequency);
    const go = ac.createGain(); go.gain.setValueAtTime(.0001, t1); go.gain.exponentialRampToValueAtTime(.16, t1 + .02); go.gain.exponentialRampToValueAtTime(.0001, t1 + .11);
    o.connect(go); go.connect(saida()); o.start(t1); vib.start(t1); o.stop(t1 + .13); vib.stop(t1 + .13);
  } catch { }
}
function somEstouro(forte = 1) { // POP seco e brilhante
  const ac = ctxSom(); if (!ac) return; const t0 = ac.currentTime;
  try {
    const dur = .09, n = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 6);
    const ns = ac.createBufferSource(); ns.buffer = n; ns.playbackRate.value = .85 + Math.random() * .4;
    const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 700;
    const g = ac.createGain(); g.gain.value = 1.3 * forte; ns.connect(hp); hp.connect(g); g.connect(saida()); ns.start(t0);
    const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(260 + Math.random() * 80, t0); o.frequency.exponentialRampToValueAtTime(70, t0 + .07);
    const go = ac.createGain(); go.gain.setValueAtTime(.9 * forte, t0); go.gain.exponentialRampToValueAtTime(.001, t0 + .09); o.connect(go); go.connect(saida()); o.start(t0); o.stop(t0 + .1);
  } catch { }
}

// ---- vento forte (arquivo vento.mp3, em loop): liga no começo do voo, some quando ele vai cair
const vento = { el: null, v: 0, alvo: 0, vel: 1 };
function ventoVol(v, t = .8) {
  if (!vento.el) { vento.el = new Audio('sons/vento.mp3'); vento.el.loop = true; vento.el.volume = 0; }
  vento.alvo = somBalao() ? v : 0; vento.vel = 1 / Math.max(.1, t);
  if (vento.alvo > 0 && vento.el.paused) vento.el.play().catch(() => { });
}
setInterval(() => { if (!vento.el) return; const d = vento.alvo - vento.v, p = .05 * vento.vel; vento.v += Math.abs(d) < p ? d : Math.sign(d) * p;
  vento.el.volume = Math.max(0, Math.min(1, vento.v)); if (vento.v <= .001 && vento.alvo === 0 && !vento.el.paused) vento.el.pause(); }, 50);
// ---- a cena: os balões levantam o tio, ele dá uma volta no céu reclamando, os balões estouram e ele cai de cara no chão
async function eventoVoo(f) {
  const espera = (T) => new Promise(res => { let t = 0; anima((dt) => { t += dt; if (t > T) { res(); return false; } }); });
  bal.voo = true; clearTimeout(timerEnche);
  while (bal.lista.length < BAL_MAX) novoBalao(false); // garante o cacho cheio (teste ou tela que abriu no meio)
  tio.estado = 'evento'; tio.cenaLivre = true; tio.balaoCanto = true; trocar('bravo', .3);
  const base = tio.pos.clone();
  const F = new THREE.Vector3(Math.sin(tio.yaw), 0, Math.cos(tio.yaw)), Rl = new THREE.Vector3(-F.z, 0, F.x);
  const H = new THREE.Vector3(0, .95, 0);
  const quatYaw = (y, inclina = 0, lado = 0) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), y).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(inclina, 0, lado)));
  const yaw0 = tio.yaw;
  // 1) o cacho puxa: ele olha pra cima assustado e sai do chão
  tio.planoEvento = { cam: base.clone().addScaledVector(F, 6).addScaledVector(Rl, 1.2).setY(base.y + 1.4), olha: base.clone().setY(base.y + 2.4), corte: true, ceu: true };
  // a trilha de fundo some; entra o vento forte e a introdução da música. O cacho dá uns puxões...
  tio.musicaCena = 'voo'; ventoVol(.7, 1);
  await new Promise(res => { let t = 0; anima((dt) => { t += dt;
    const puxa = t > 1.6 ? Math.max(0, Math.sin((t - 1.6) * 5)) * Math.min(.18, (t - 1.6) * .08) : 0; // na ponta do pé, quase saindo do chão
    const q = quatYaw(yaw0, 0, Math.sin(t * 6) * .04 * Math.min(1, t)); tio.carregado = { pos: base.clone().add(H).setY(base.y + H.y + puxa).sub(H.clone().applyQuaternion(q)), quat: q };
    if (t > 4) { res(); return false; } }); });
  // ...e quando ele sai do chão as crianças começam a cantar
  trocar(tio.acts.debatendo ? 'debatendo' : 'flutuar', .25);
  efeito('subindo', .9); ventoVol(.35, 2); // o vento baixa pra música aparecer
  const quadril = base.clone().add(H);
  const ruaV = eixosTio(); const camSobe = base.clone().addScaledVector(F.dot(ruaV.f) >= 0 ? ruaV.f : ruaV.f.clone().negate(), 7.5).addScaledVector(ruaV.r, -1.8); naRua(camSobe);
  const nuvemMat = new THREE.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, opacity: .8, depthWrite: false, fog: false });
  const nuvens = bal.nuvens = [];
  const cN = quadril.clone().addScaledVector(F, 2).setY(quadril.y + 25);
  for (let k = 0; k < 16; k++) { const n = new THREE.Sprite(nuvemMat); n.position.copy(cN).addScaledVector(F, (Math.random() - .3) * 60).addScaledVector(Rl, (Math.random() - .5) * 60); n.position.y += 6 + Math.random() * 14; n.scale.set(9 + Math.random() * 8, 4 + Math.random() * 3, 1); scene.add(n); nuvens.push(n); }
  let pos = quadril.clone(), yawV = yaw0;
  await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / 3.8);
    pos = quadril.clone(); pos.y += k * k * 25; pos.addScaledVector(F, k * k * 2);
    const q = quatYaw(yawV, 0, Math.sin(t * 4) * .12); tio.carregado = { pos: pos.clone().sub(H.clone().applyQuaternion(q)), quat: q };
    // câmera no corredor da rua (nunca entra nos prédios), subindo junto com ele
    tio.planoEvento = { cam: camSobe.clone().setY(base.y + 1.4 + k * k * 21), olha: pos.clone().setY(pos.y + 1.2), corte: true };
    if (k >= 1) { res(); return false; } }); });
  // 2) a volta pelo céu: uma curva larga, a câmera colada nele, esperneando e reclamando com o chat
  const c0 = pos.clone();
  let noCeu = true, tc = 0, pCeu = pos.clone(), camSuave = null;
  const curva = (t) => { // S largo: vai pra frente e faz a curva pra um lado e pro outro, subindo devagar
    const p = c0.clone().addScaledVector(F, t * 2.4).addScaledVector(Rl, Math.sin(t * .45) * 7); p.y += Math.min(1, t / 4) * 4 + Math.sin(t * .9) * .8; return p; };
  anima((dt) => { if (!noCeu) return false; tc += dt;
    const p = curva(tc), p2 = curva(tc + .2), dir = p2.clone().sub(p); dir.y = 0; dir.normalize();
    pCeu.copy(p);
    // câmera na frente dele (do lado de fora da curva), olhando pra ele: rosto e pernas esperneando
    const lado = Rl.clone().multiplyScalar(Math.cos(tc * .45) >= 0 ? -1 : 1);
    const camAlvo = p.clone().addScaledVector(dir, 4.8).addScaledVector(lado, 1.4); camAlvo.y += .55;
    camSuave = camSuave ? camSuave.lerp(camAlvo, Math.min(1, dt * 3)) : camAlvo.clone();
    const olhaCam = camSuave.clone().sub(p); yawV = lerpAng(yawV, Math.atan2(olhaCam.x, olhaCam.z), Math.min(1, dt * 4));
    const q = quatYaw(yawV, Math.sin(tc * 2.2) * .1, Math.sin(tc * 3.1) * .18);
    tio.carregado = { pos: p.clone().sub(H.clone().applyQuaternion(q)), quat: q };
    tio.planoEvento = { cam: camSuave.clone(), olha: p.clone().setY(p.y + .75), corte: true, ceu: true };
  });
  await espera(.6);
  await falarAudio(f.resposta || 'Me desce daqui, pessoal! Pra que tanto balão?!', f.audio);
  await espera(.4);
  // 3) os balões começam a estourar, um atrás do outro, cada vez mais rápido (o último fica)
  let iv = .2;
  while (bal.lista.length > 1) { tiraBalao(true); await espera(iv); iv = Math.max(.035, iv * .93); }
  await espera(.35);
  // 4) só sobrou um: a câmera trava nele, parado no ar... ele olha pra câmera, desesperado
  noCeu = false;
  const pAr = pCeu.clone();
  const qAr = quatYaw(yawV);
  tio.carregado = { pos: pAr.clone().sub(H.clone().applyQuaternion(qAr)), quat: qAr };
  const frente = new THREE.Vector3(Math.sin(yawV), 0, Math.cos(yawV));
  tio.planoEvento = { cam: pAr.clone().addScaledVector(frente, 2.4).setY(pAr.y + .75), olha: pAr.clone().setY(pAr.y + .65), corte: true, ceu: true };
  await espera(.5);
  tiraBalao(true); // estoura o último
  // a música some, o vento quase some: silêncio... ele PLANA no ar, encarando a câmera (aquele segundo de desenho animado)
  tio.musicaCena = 'silencio'; ventoVol(.08, .3);
  trocar(tio.acts.flutuar ? 'flutuar' : 'bravo', .25);
  let planando = true;
  anima((dt) => { if (!planando) return false; const tt = performance.now() / 1000; const p = pAr.clone(); p.y += Math.sin(tt * 2.2) * .06;
    const q = quatYaw(yawV, 0, Math.sin(tt * 1.7) * .05); tio.carregado = { pos: p.sub(H.clone().applyQuaternion(q)), quat: q }; });
  await espera(1);
  // últimas palavras: "Ferrou." / "Dancei."
  await falarAudio(f.ultimas || 'Ferrou.', f.audioUltimas);
  await espera(.35);
  planando = false;
  // 5) AAAAHHH: despenca
  ventoVol(0, .2);
  efeito('grito', 1.1); efeito('caindo', 1);
  trocar(tio.acts.debatendo ? 'debatendo' : 'flutuar', .1);
  await new Promise(res => { let t = 0; anima((dt) => { t += dt; for (const n of nuvens) n.position.y += dt * (8 + t * 16);
    const q = quatYaw(yawV, Math.PI / 2 * Math.min(1, t * 1.2)); const p = pAr.clone(); p.y -= t * t * 7;
    tio.carregado = { pos: p.sub(H.clone().applyQuaternion(q)), quat: q };
    tio.planoEvento = { cam: pAr.clone().addScaledVector(frente, 2.6).setY(pAr.y + 1.2), olha: pAr.clone().setY(pAr.y - t * t * 6), corte: true, ceu: true };
    if (t > 1.1) { res(); return false; } }); });
  for (const n of nuvens) scene.remove(n); nuvemMat.dispose();
  // 6) de volta à rua: cai de cara no chão, a poeira sobe
  const chao = base.clone().addScaledVector(F, .6); chao.y = base.y + .2;
  const yawCai = Math.atan2(F.x, F.z);
  const qCai = quatYaw(yawCai, Math.PI / 2);
  tio.planoEvento = { cam: base.clone().addScaledVector(F, 5.6).addScaledVector(Rl, .9).setY(base.y + 2.1), olha: base.clone().addScaledVector(F, -2).setY(base.y + .7), corte: true, ceu: true };
  trocar('flutuar', .1);
  await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / .8); const p = chao.clone(); p.y += (1 - k * k) * 14;
    tio.carregado = { pos: p.sub(H.clone().applyQuaternion(qCai)), quat: qCai }; if (k >= 1) { res(); return false; } }); });
  paraEfeito('caindo', .1); efeito('impacto', 1.2); nuvemPoeira(chao.clone().setY(base.y), 22);
  tio.yaw = yawCai; tio.pos.copy(chao).setY(base.y);
  const deitado = { pos: chao.clone().sub(H.clone().applyQuaternion(qCai)), quat: qCai.clone() };
  tio.carregado = deitado;
  const fl = tio.acts.flutuar; if (fl) { fl.time = .35; fl.timeScale = 0; }
  await espera(.9);
  if (f.audio3) { tocaAudio(f.audio3); await espera(2.2); } // "aiii... minhas costas..."
  await espera(.3);
  { const lv0 = tio.acts.levantando, qEm = quatYaw(yawCai), pEm = tio.pos.clone();
    if (lv0) { lv0.timeScale = 0; lv0.time = 0; trocar('levantando', .5); }
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = suave(Math.min(1, t / .5));
      tio.carregado = { pos: deitado.pos.clone().lerp(pEm, k), quat: deitado.quat.clone().slerp(qEm, k) }; if (k >= 1) { res(); return false; } }); });
    tio.carregado = null; if (fl) fl.timeScale = 1; }
  if (tio.acts.levantando) {
    tio.acts.levantando.timeScale = .8;
    const lv = tio.acts.levantando, Dl = lv.getClip().duration;
    await new Promise(res => { let t = 0; anima((dt) => { t += dt; if (lv.time >= Dl - .3 || t > 14) { res(); return false; } }); });
  } else await espera(2);
  // 7) de pé, dolorido: pede pro chat parar com os balões
  trocar('bravo', .3); tio.balaoCanto = false; await espera(.4);
  if (f.resposta2) { bResp.textContent = ''; await falarAudio(f.resposta2, f.audio2); }
  await espera(.6);
  fimVoo();
}
function fimVoo() {
  ventoVol(0, .3); if (tio.musicaCena === 'voo' || tio.musicaCena === 'silencio') tio.musicaCena = null;
  while (bal.lista.length) tiraBalao();
  for (const n of bal.nuvens || []) scene.remove(n); bal.nuvens = [];
  bal.voo = false; bal.alvoN = 0; atualizaContador(0);
  try { if (!CFG.modoTeste) localStorage.setItem('tioBaloes', '0'); } catch { }
  tio.carregado = null; tio.cenaLivre = false; tio.balaoCanto = false; tio.obj.visible = true;
  const fl = tio.acts.flutuar; if (fl) fl.timeScale = 1;
  if (window.__sock && window.__sock.connected) window.__sock.emit('vooFim');
  saiEvento();
}
// =====================================================================
// ---------------- OVERREACT: o tio vira de costas e volta de vestido rosa e peruca loira, dançando contrariado
let roupaDiva = null, divaAtiva = false;
// peruca loira: montada na hora, com o tio parado, olhando para a frente do corpo (assim o cabelo nunca cai na cara)
function fazPeruca(hp, topo) {
  tio.obj.updateMatrixWorld(true);
  const fw = new THREE.Vector3(0, 0, 1).transformDirection(tio.obj.matrixWorld); fw.y = 0; fw.normalize();
  const lado = new THREE.Vector3(-fw.z, 0, fw.x);
  const H = topo - hp.y, Rh = Math.max(.1, H * .5);
  const loiro = new THREE.MeshStandardMaterial({ color: 0xf5d26b, roughness: .65 });
  const peruca = [];
  const bola = (r, pos, esc) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), loiro); m.position.copy(pos); if (esc) m.scale.copy(esc); m.lookAt(pos.clone().add(fw)); scene.add(m); peruca.push(m); return m; };
  bola(Rh * 1.02, new THREE.Vector3(hp.x, topo - Rh * .45, hp.z).addScaledVector(fw, -Rh * .8), new THREE.Vector3(1.2, .9, 1.0));   // volume em cima, puxado pra trás
  bola(Rh * 1.0, new THREE.Vector3(hp.x, hp.y - Rh * .3, hp.z).addScaledVector(fw, -Rh * 1.25), new THREE.Vector3(1.25, 1.8, .6));  // cabelo comprido atrás
  for (const sg of [-1, 1]) bola(Rh * .42, new THREE.Vector3(hp.x, hp.y - Rh * .05, hp.z).addScaledVector(lado, sg * Rh * 1.2).addScaledVector(fw, -Rh * .6), new THREE.Vector3(1, 2, 1)); // cachos dos lados, atrás das orelhas
  bola(Rh * .42, new THREE.Vector3(hp.x, topo + Rh * .02, hp.z).addScaledVector(fw, Rh * .1), new THREE.Vector3(1.7, .45, .6));      // topete, em cima da testa
  for (const m of peruca) tio.cabeca.attach(m);
  return peruca;
}
function trocaPeruca() { // refaz a peruca com o tio parado (na hora da cena)
  if (!roupaDiva) return;
  const velhas = roupaDiva.pecas.filter(p => p.userData.peruca);
  for (const p of velhas) { p.parent && p.parent.remove(p); p.geometry.dispose(); }
  tio.obj.updateMatrixWorld(true);
  const hp = tio.cabeca.getWorldPosition(new THREE.Vector3());
  const nova = fazPeruca(hp, hp.y + roupaDiva.alturaCabeca);
  for (const p of nova) { p.userData.peruca = true; p.visible = false; }
  roupaDiva.pecas = roupaDiva.pecas.filter(p => !p.userData.peruca).concat(nova);
}
function montaRoupaDiva() {
  if (roupaDiva) return roupaDiva;
  const m0 = tio.malhas[0]; if (!m0 || !m0.material.map) return null;
  // 1) o macacão azul vira rosa (só os pixels azuis da textura; pele, sapato e crachá ficam iguais)
  const img = m0.material.map.image, cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
  const g = cv.getContext('2d'); g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, cv.width, cv.height), px = d.data;
  for (let i = 0; i < px.length; i += 4) { const R = px[i], G = px[i + 1], B = px[i + 2];
    if (B > R + 18 && B >= G + 6) { const L = Math.min(1.25, Math.max(.35, (R + G + B) / 3 / 70)); px[i] = Math.min(255, 245 * L); px[i + 1] = Math.min(255, 75 * L); px[i + 2] = Math.min(255, 165 * L); } }
  g.putImageData(d, 0, 0);
  const rosa = new THREE.CanvasTexture(cv); rosa.colorSpace = m0.material.map.colorSpace; rosa.flipY = m0.material.map.flipY; rosa.needsUpdate = true;
  // 2) medidas da cabeça e do quadril (para a peruca e a saia)
  tio.obj.updateMatrixWorld(true);
  let hip = null; tio.obj.traverse(o => { if (!hip && o.isBone && /Hips$/.test(o.name)) hip = o; });
  const hp = tio.cabeca.getWorldPosition(new THREE.Vector3()), qp = hip.getWorldPosition(new THREE.Vector3()), v = new THREE.Vector3();
  let topo = hp.y + .2, cint = .2;
  for (const m of tio.malhas) { const pa = m.geometry.attributes.position; for (let k = 0; k < pa.count; k += 3) { v.fromBufferAttribute(pa, k); m.applyBoneTransform(k, v); v.applyMatrix4(m.matrixWorld);
    const dh = Math.hypot(v.x - hp.x, v.z - hp.z); if (dh < .13 && v.y > hp.y) topo = Math.max(topo, v.y);
    const dq = Math.hypot(v.x - qp.x, v.z - qp.z); if (Math.abs(v.y - (qp.y + .02)) < .05 && dq < .3) cint = Math.max(cint, dq); } } // (ignora as mãos)
  const peruca = fazPeruca(hp, topo);

  // 3) saia rodada presa no quadril
  const SR = { rt: cint * 1.08, rb: cint * 1.9, h: .58, rad: 28, seg: 6 };
  const saia = new THREE.Mesh(new THREE.CylinderGeometry(SR.rt, SR.rb, SR.h, SR.rad, SR.seg, true), new THREE.MeshStandardMaterial({ color: 0xff4fa3, roughness: .45, metalness: .15, side: THREE.DoubleSide }));
  saia.position.copy(qp); saia.position.y -= .22; scene.add(saia); hip.attach(saia);
  saia.userData.sr = SR;
  const osso = (re) => { let b = null; tio.obj.traverse(o => { if (!b && o.isBone && re.test(o.name)) b = o; }); return b; };
  saia.userData.pernas = [osso(/LeftLeg$/), osso(/LeftFoot$/), osso(/RightLeg$/), osso(/RightFoot$/)].filter(Boolean);
  // a cada quadro: a saia "levanta" por cima da perna que chuta (antes a perna atravessava o pano)
  anima(() => { if (saia.visible) dobraSaia(saia); });
  for (const p of peruca) p.userData.peruca = true;
  roupaDiva = { rosa, azul: m0.material.map, pecas: [...peruca, saia], alturaCabeca: topo - hp.y };
  for (const p of roupaDiva.pecas) p.visible = false;
  return roupaDiva;
}
const _sk = new THREE.Vector3();
function dobraSaia(saia) {
  const { rt, rb, h, rad, seg } = saia.userData.sr, pa = saia.geometry.attributes.position;
  saia.updateMatrixWorld(true);
  const ks = saia.userData.pernas.map(b => saia.worldToLocal(b.getWorldPosition(_sk.clone())));
  const L = Math.hypot(h, rb - rt), a0 = Math.atan2(rb - rt, h);
  for (let x = 0; x <= rad; x++) {
    const th = x / rad * Math.PI * 2, ux = Math.sin(th), uz = Math.cos(th);
    let a = a0;
    for (const K of ks) {
      const kh = Math.hypot(K.x, K.z); if (kh < 1e-4) continue;
      const cosang = (K.x * ux + K.z * uz) / kh; const w = Math.min(1, Math.max(0, (cosang - .55) / .35)); if (w <= 0) continue;
      const dx = kh - rt, dy = h / 2 - K.y; if (dy < -.05) continue;
      if (Math.hypot(dx, dy) > L * 1.35) continue; // perna longe da saia
      const aK = Math.atan2(dx, Math.max(dy, .01)) + .22;
      if (aK > a0) a = Math.max(a, a0 + (Math.min(aK, 2.2) - a0) * w);
    }
    for (let y = 0; y <= seg; y++) {
      const sF = y / seg, i = y * (rad + 1) + x, rr = rt + Math.sin(a) * L * sF;
      pa.setXYZ(i, rr * ux, h / 2 - Math.cos(a) * L * sF, rr * uz);
    }
  }
  pa.needsUpdate = true; saia.geometry.computeVertexNormals();
}
// holofote de estrela: o bairro escurece e um feixe de luz cai em cima do tio
let holo = null;
function holofote(on, pos) {
  if (!holo) {
    const g = new THREE.Group();
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(.18, 1.25, 7, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    cone.position.y = 3.5; g.add(cone);
    const chao = new THREE.Mesh(new THREE.CircleGeometry(1.25, 32), new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    chao.rotation.x = -Math.PI / 2; chao.position.y = .03; g.add(chao);
    const luz = new THREE.SpotLight(0xfff1cc, 0, 12, .32, .45, 1); luz.position.set(0, 7, 0); g.add(luz); g.add(luz.target);
    scene.add(g); holo = { g, cone, chao, luz, k: 0, alvo: 0 };
    anima((dt) => { const h = holo; h.k += (h.alvo - h.k) * Math.min(1, dt * 6);
      h.cone.material.opacity = .28 * h.k; h.chao.material.opacity = .35 * h.k; h.luz.intensity = 60 * h.k; h.g.visible = h.k > .01;
      renderer.toneMappingExposure = 1.12 - .5 * h.k; // o resto escurece
      if (tio.obj) h.g.position.set(tio.pos.x, tio.pos.y - .16, tio.pos.z); });
  }
  holo.alvo = on ? 1 : 0;
}
function vesteDiva(on) {
  const r = montaRoupaDiva(); if (!r) return;
  for (const m of tio.malhas) { m.material.map = on ? r.rosa : r.azul; m.material.needsUpdate = true; }
  for (const p of r.pecas) p.visible = on;
}
function fimDiva() { divaAtiva = false; try { vesteDiva(false); holofote(false); } catch { } paraEfeito('survive', .3); paraEfeito('surviveIntro', .3); }
async function eventoDiva(f) {
  const espera = (T) => new Promise(res => { let t = 0; anima((dt) => { t += dt; if (t > T) { res(); return false; } }); });
  const gira = (de, ate, T) => new Promise(res => { let t = 0; anima((dt) => { t += dt; const k = Math.min(1, t / T); tio.yaw = de + (ate - de) * suave(k); if (k >= 1) { res(); return false; } }); });
  tio.estado = 'evento'; tio.cenaLivre = true; trocar('bravo', .3);
  const y0 = tio.yaw, fw = new THREE.Vector3(Math.sin(y0), 0, Math.cos(y0));
  const base = tio.pos.clone();
  tio.planoEvento = { cam: base.clone().addScaledVector(fw, 4.3).setY(base.y + 1.6), olha: base.clone().setY(base.y + 1.15), corte: true };
  montaRoupaDiva(); trocar('bravo', .01); tio.mixer.update(.5); trocaPeruca();
  // vira de costas ao som da introdução no piano (a música toca inteira, do começo, sem cortes)
  divaAtiva = true;
  const t0 = performance.now();
  const musica = efeito('survive', 1.1);
  await gira(y0, y0 + Math.PI, .6);
  vesteDiva(true);
  while (performance.now() - t0 < 5100) await espera(.05); // fim da introdução: entra a voz
  // ...cai um feixe de luz em cima dele, como uma estrela, e ele vira de frente já de vestido
  holofote(true, base);
  await gira(y0 + Math.PI, y0 + Math.PI * 2, .6);
  tio.yaw = y0;
  // dança enquanto a música toca (~13 s), trocando entre passos sorteados para não repetir sempre igual
  const pool = ['cancan', 'silly', 'salsa', 'maraschino', 'salsa2'].filter(n => tio.acts[n]);
  for (let i = pool.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [pool[i], pool[k]] = [pool[k], pool[i]]; }
  if (!pool.length) pool.push('danca1', 'danca2');
  const baixa = (v) => { const e = efTocando.survive; if (e) e.g.gain.setTargetAtTime(e.base / 1.1 * v, actx.currentTime, .15); };
  baixa(.85);
  const fim = t0 + 24000; // (5 s a mais de dança) a música segue tocando até ele sair do personagem
  let np = 0; const proxPasso = () => { trocar(pool[np++ % pool.length], .35); };
  proxPasso();
  let trocaEm = performance.now() + 4200;
  let dancando = true;
  anima(() => { if (!divaAtiva || !dancando) return false; if (performance.now() > trocaEm) { proxPasso(); trocaEm = performance.now() + 4200; } });
  await espera(.5);
  baixa(.45); await falarAudio(f.resposta, f.audio); baixa(.85);
  await espera(1.2);
  if (f.resposta2) { bResp.textContent = ''; baixa(.45); await falarAudio(f.resposta2, f.audio2); baixa(.85); }
  baixa(1.1); // parou de falar: a música sobe e ele só dança
  const fimDanca = Math.max(fim + 4000, performance.now() + 6000); // +4 s de dança no fim (pelo menos 6 s depois da última fala)
  while (performance.now() < fimDanca) await espera(.1);
  dancando = false;
  await espera(.3);
  // acabou: vira de costas e volta de macacão
  trocar('bravo', .3);
  await gira(y0, y0 + Math.PI, .5);
  vesteDiva(false); holofote(false);
  await gira(y0 + Math.PI, y0 + Math.PI * 2, .5);
  tio.yaw = y0;
  paraEfeito('survive', 1); divaAtiva = false; // a música só para quando ele volta de macacão
  trocar('bravo', .3);
  if (f.resposta3) { bResp.textContent = ''; await espera(.6); await falarAudio(f.resposta3, f.audio4); }
  tio.cenaLivre = false; tio.planoEvento = null;
  saiEvento();
}
// ---------------- trilha sonora de fundo (cada live começa por uma parte sorteada, depois alterna, em loop); abaixa quando o tio fala
const TRILHA = ['sons/trilha2.mp3', 'sons/trilha1.mp3'];
const trilhaVol = Math.max(0, Math.min(1, parseFloat(qs.get('musica') ?? '0.35')));
const trilha = { el: null, i: Math.random() < .5 ? 0 : 1, vol: 0, tocando: false };
function trilhaToca() {
  if (!trilha.el) { trilha.el = new Audio(); trilha.el.preload = 'auto'; trilha.el.onended = () => { trilha.i = (trilha.i + 1) % TRILHA.length; trilha.el.src = TRILHA[trilha.i]; trilha.el.play().catch(() => { trilha.tocando = false; }); }; trilha.el.src = TRILHA[trilha.i]; trilha.el.volume = 0; }
  trilha.el.play().then(() => { trilha.tocando = true; }).catch(() => { trilha.tocando = false; });
}
// cena rolando fica por cima do cardápio de presentes: o cardápio some
// (ajudante da rosa, cenas do modo jogo e eventos) e volta quando ela acaba
setInterval(() => {
  const emCena = !!window.__cenaAtual || tio.estado === 'evento' || !!cenaTouro || divaAtiva
    || !!(trabalho && trabalho.ajudantes && trabalho.ajudantes() > 0);
  document.documentElement.classList.toggle('cena-ativa', emCena);
}, 150);
setInterval(() => {
  if (trilhaVol <= 0) return;
  const deveTocar = pronto && temVoz; // toca também no teste (só na tela que tem a voz)
  if (deveTocar && !trilha.tocando) trilhaToca();
  if (!trilha.el) return;
  const alvo = !deveTocar || divaAtiva || tio.musicaCena ? 0 : (tio.falando || window.__gritando > performance.now()) ? trilhaVol * (CFG.jogo ? .24 : .4) : trilhaVol; // a fala do tio é o mais importante (no jogo a música abaixa mais)
  trilha.vol += (alvo - trilha.vol) * .25; trilha.el.volume = Math.max(0, Math.min(1, trilha.vol));
  // músicas das cenas: patrão (continua de onde parou a cada Dino) e tensão (touro, sempre do começo)
  if (tio.musicaCena && tio.estado !== 'evento' && !window.__cenaJogo) { if ((trilha.foraCena = (trilha.foraCena || 0) + 1) > 30) { tio.musicaCena = null; trilha.foraCena = 0; } } else trilha.foraCena = 0; // segurança: cena acabou e a música ficou
  for (const m of MUS_CENA) {
    const liga = deveTocar && tio.musicaCena === m.nome;
    if (liga && !m.ligada) { m.ligada = true; if (!m.el) { m.el = new Audio(m.url); m.el.loop = true; m.el.volume = 0; } if (m.doComeco) m.el.currentTime = 0; m.el.play().catch(() => { }); }
    if (!liga && m.ligada) m.ligada = false;
    if (!m.el) continue;
    const a = liga ? (tio.falando ? m.vol * Math.min(1, m.naFala * 1.2) : m.vol) : 0; // falando: a música abaixa um pouco menos (+20%)
    m.v += (a - m.v) * (liga ? (m.entrada || .2) : .2); m.el.volume = Math.max(0, Math.min(1, m.v)); // bc entra rápido: o refrão cai bem na hora da câmera
    if (!liga && m.v < .01 && !m.el.paused) m.el.pause(); // pausa (não volta pro começo)
  }
}, 100);
const MUS_CENA = [
  { nome: 'patrao', url: 'sons/patrao_musica.mp3', vol: .85, naFala: .65, doComeco: false, v: 0 },
  { nome: 'tensao', url: 'sons/tensao.mp3', vol: .55, naFala: .7, doComeco: true, v: 0 },
  { nome: 'cafe', url: 'sons/aura.mp3', vol: .62, naFala: .5, doComeco: true, v: 0 }, // pastilha: Aura (o drop cai quando a luz desce)
  { nome: 'bc', url: 'sons/descer_bc.mp3', vol: .95, naFala: .8, doComeco: true, entrada: .55, v: 0 }, // empilhadeira: refrão de Descer pra BC na altura da voz, bem na hora em que a câmera foca quem chega
  { nome: 'acao', url: 'sons/acao_touro.mp3', vol: .38, naFala: .6, doComeco: true, v: 0 }, // Eye of the Tiger: carrinho e touro
  { nome: 'voo', url: 'sons/balao_magico.mp3', vol: .55, naFala: .5, doComeco: true, v: 0 }, // voo dos balões
];
// já deixa a música do voo e o vento baixados (senão a música atrasa e as crianças não começam a cantar na hora em que ele sobe)
setTimeout(() => { for (const m of MUS_CENA) if ((m.nome === 'cafe' || m.nome === 'bc' || m.nome === 'acao') && !m.el) { m.el = new Audio(m.url); m.el.preload = 'auto'; m.el.loop = true; m.el.volume = 0; m.el.load(); } }, 6000);
setTimeout(() => { const m = MUS_CENA.find(x => x.nome === 'voo'); if (!m.el) { m.el = new Audio(m.url); m.el.preload = 'auto'; m.el.loop = true; m.el.volume = 0; m.el.load(); } if (!vento.el) { vento.el = new Audio('sons/vento.mp3'); vento.el.loop = true; vento.el.volume = 0; vento.el.preload = 'auto'; vento.el.load(); } }, 8000);
document.addEventListener('pointerdown', () => { if (!trilha.tocando && trilha.el) trilhaToca(); });
function eventoPatraoVai() {
  const c = tio.caminhao; if (!c) return; tio.caminhao = null;
  const { cam, f } = c; let t = 0, v = 0;
  anima((dt) => { t += dt; v = Math.min(12, v + dt * 4.5); cam.position.addScaledVector(f, v * dt); for (const w of cam.userData.rodas) w.rotation.x += v * dt / .48; if (t > 7) { scene.remove(cam); for (const [k, X, Z, y] of parados) cars.set(k, X, Z, y); cars.commit(); return false; } });
}

// ---------- 🐹 turma do bairro (quem mandou presente de 30+ anda junto com o tio)
let npcKit = null; // preenchido quando o modelo dos pedestres carrega
const turma = []; // { nome, obj, mixer, act, pos, yaw, rotulo, k }
const rastro = []; // caminho por onde o tio passou (para a turma seguir)
let ultimoRastro = null;
function gravaRastro() {
  if (!ultimoRastro || Math.hypot(tio.pos.x - ultimoRastro.x, tio.pos.z - ultimoRastro.z) > .25) {
    ultimoRastro = { x: tio.pos.x, z: tio.pos.z }; rastro.unshift(ultimoRastro); if (rastro.length > 160) rastro.pop();
  }
}
function pontoAtras(dist) { // ponto do rastro a "dist" metros atrás do tio + direção do caminho
  let acc = Math.hypot(tio.pos.x - (rastro[0]?.x ?? tio.pos.x), tio.pos.z - (rastro[0]?.z ?? tio.pos.z));
  let prev = { x: tio.pos.x, z: tio.pos.z };
  for (let i = 0; i < rastro.length; i++) {
    const p = rastro[i], seg = Math.hypot(p.x - prev.x, p.z - prev.z);
    if (acc + seg >= dist && seg > 0) { const k = (dist - acc) / seg; return { x: prev.x + (p.x - prev.x) * k, z: prev.z + (p.z - prev.z) * k, dx: (prev.x - p.x) / seg, dz: (prev.z - p.z) / seg }; }
    acc += seg; prev = p;
  }
  const yaw = tio.yaw; return { x: tio.pos.x - Math.sin(yaw) * dist, z: tio.pos.z - Math.cos(yaw) * dist, dx: Math.sin(yaw), dz: Math.cos(yaw) };
}
function hashCor(nome) { let h = 0; for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
function criaMorador(p) {
  if (!turmaKit || !turmaKit.length) return null;
  const h = hashCor(p.nome);
  const usados = new Set(turma.map(t => t.k));
  let k = (h + (p.troca || 0)) % turmaKit.length; for (let i = 0; i < turmaKit.length && usados.has(k); i++) k = (k + 1) % turmaKit.length;
  const kit = turmaKit[k]; const pe = clonaPessoa(kit);
  const holder = new THREE.Group(); holder.add(pe.inner);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.42, 16), new THREE.MeshBasicMaterial({ map: glowTex(), color: 0x000000, transparent: true, opacity: .35, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .18; holder.add(sh);
  const cx = criaCaixote(.44 * kit.alt / 1.75); cx.position.set(0, .22 * kit.alt / 1.75, -.12); cx.visible = false; holder.add(cx);
  scene.add(holder);
  const rot = document.createElement('div'); rot.className = 'morador';
  const im = document.createElement('img'); im.alt = ''; im.src = p.foto || 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">' + (p.nome || '?')[0].toUpperCase() + '</text></svg>');
  const sp = document.createElement('span'); sp.textContent = (p.nome || p.arroba).slice(0, 18);
  im.onerror = () => { im.onerror = null; im.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">' + (p.nome || '?')[0].toUpperCase() + '</text></svg>'); };
  rot.append(sp); document.getElementById('palco').appendChild(rot);
  // a cabeça do boneco vira a foto da pessoa (a cabeça 3D encolhe até sumir)
  // a foto vira uma "cabeça" de verdade dentro da cena 3D: quem estiver na frente (o tio, um poste) tampa ela, e não o contrário
  const cab = fotoCabeca(p.foto, p.nome); scene.add(cab);
  // nó da cabeça ("bip Head..."): em alguns bonecos a cabeça é uma peça separada pendurada nele, por isso não exige ser osso
  let osCab = null; pe.inner.traverse(o => { if (!osCab && /^bip[_\s]?Head\d*_\d+$/i.test(o.name)) osCab = o; });
  if (!osCab) pe.inner.traverse(o => { if (!osCab && o.isBone && /head/i.test(o.name) && !/nub|top|end/i.test(o.name)) osCab = o; });
  if (osCab) osCab.scale.setScalar(.001);
  const fala = document.createElement('div'); fala.className = 'fala-morador'; document.getElementById('palco').appendChild(fala);
  const ini = pontoAtras(8 + turma.length * 1.2);
  return { nome: p.nome, foto: p.foto || '', arroba: p.arroba || '', troca: p.troca || 0, ossos: ossosBraco(pe.inner), palma: 0, k, obj: holder, mixer: pe.mixer, acts: pe.acts, act: pe.acts.andar, vel: (tio.passo || 1.5) * kit.alt / 1.78, pos: new THREE.Vector3(ini.x, .16, ini.z), yaw: Math.atan2(ini.dx, ini.dz), rotulo: rot, cab, osCab, fala, caixote: cx, alt: kit.alt, estado: 'andar', resto: 0 };
}
// o próprio morador pede um movimento no chat ("dança", "capoeira"...)
export function moradorAcao(nome, acao) {
  const mo = turma.find(t => t.nome === nome); if (!mo || mo.estado === 'acao') return;
  const clip = acao === 'danca' ? 'danca1' : acao; const a = mo.acts[clip], cfg = ACOES[acao]; if (!a || !cfg) return;
  mo.estado = 'acao'; mo.resto = cfg.dur; mo.acaoAtual = acao;
  for (const [nm, x] of Object.entries(mo.acts)) if (nm !== clip && x.isRunning()) x.fadeOut(.35);
  a.reset().setEffectiveWeight(1).fadeIn(.35).play(); a.timeScale = 1;
  mo.caixote.visible = acao === 'sentar';
}
// balãozinho com o que o morador escreveu no chat
export function moradorFala(nome, texto) {
  const mo = turma.find(t => t.nome === nome); if (!mo || !texto) return;
  mo.fala.textContent = texto.length > 70 ? texto.slice(0, 68) + '…' : texto;
  mo.fala.classList.add('mostra'); mo.falaAte = performance.now() + Math.max(5000, texto.length * 90);
}
// "@trocar": troca o boneco da pessoa por outro, no mesmo lugar
export function moradorTroca(nome, troca) {
  const i = turma.findIndex(t => t.nome === nome); if (i < 0 || !turmaKit) return;
  const velho = turma[i];
  const novo = criaMorador({ nome, foto: velho.foto, arroba: velho.arroba, troca: troca ?? velho.troca + 1 }); if (!novo) return;
  // garante um modelo diferente do anterior
  novo.pos.copy(velho.pos); novo.yaw = velho.yaw;
  if (velho.falaAte) { novo.fala.textContent = velho.fala.textContent; novo.falaAte = velho.falaAte; }
  turma[i] = novo; tiraMorador(velho);
}
// foto redonda com borda laranja, desenhada numa textura (a foto passa pelo nosso servidor para poder virar textura)
function fotoCabeca(url, nome) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const desenha = (img) => {
    g.clearRect(0, 0, 256, 256);
    g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(128, 128, 127, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f97316'; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
    g.save(); g.beginPath(); g.arc(128, 128, 106, 0, Math.PI * 2); g.clip();
    if (img) { const sz = Math.min(img.width, img.height); g.drawImage(img, (img.width - sz) / 2, (img.height - sz) / 2, sz, sz, 22, 22, 212, 212); }
    else { g.fillStyle = '#0f5132'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.font = 'bold 120px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((nome || '?')[0].toUpperCase(), 128, 136); }
    g.restore(); tex.needsUpdate = true;
  };
  desenha(null);
  if (url) { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => desenha(im); im.src = /^https?:/.test(url) ? 'foto?u=' + encodeURIComponent(url) : url; }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, alphaTest: .5, depthTest: true, depthWrite: true }));
  sp.scale.set(.44, .44, 1); sp.renderOrder = 1;
  return sp;
}
function tiraMorador(mo) {
  scene.remove(mo.obj); mo.rotulo.classList.add('sai'); setTimeout(() => mo.rotulo.remove(), 600); mo.fala.remove(); scene.remove(mo.cab); mo.cab.material.map.dispose(); mo.cab.material.dispose();
  mo.obj.traverse(o => { if (o.isMesh) { o.material.map?.dispose(); o.material.dispose(); } });
}
let turmaPendente = null;
export function sincronizaTurma(lista) {
  if (!turmaKit) { turmaPendente = lista; return; }
  const nomes = new Set(lista.map(p => p.nome));
  for (let k = turma.length - 1; k >= 0; k--) if (!nomes.has(turma[k].nome)) { tiraMorador(turma[k]); turma.splice(k, 1); }
  for (const p of lista) { const mo = turma.find(t => t.nome === p.nome); if (mo && (p.troca || 0) !== mo.troca) moradorTroca(p.nome, p.troca || 0); }
  for (const p of lista) if (!turma.some(t => t.nome === p.nome)) { const mo = criaMorador(p); if (mo) turma.push(mo); }
  // mesma ordem da lista do servidor (o mais antigo primeiro)
  turma.sort((a, b) => lista.findIndex(p => p.nome === a.nome) - lista.findIndex(p => p.nome === b.nome));
}
const _lv = new THREE.Vector3();
let aplaudindo = false;
// lugar de cada um atrás do tio: [metros atrás, metros para o lado] (lado + = para o lado da rua)
// até 4: duplas; mais que isso: fileiras de 3 desencontradas, ocupando a calçada toda
function lugarNaTurma(i, n) {
  // calçada larga: 1ª fileira com 5 lado a lado, 2ª fileira com 4 nos espaços entre eles, e o 10º atrás, no meio
  // (a ordem enche primeiro os lados, para ninguém ficar escondido bem atrás do tio)
  const F1 = [-.85, .85, -1.7, 1.7, 0], F2 = [-.425, .425, -1.275, 1.275];
  if (i < 5) return [2.1, F1[i]];
  if (i < 9) return [3.15, F2[i - 5]];
  return [4.2, 0];
}
// ossos dos braços (para as palmas)
function ossosBraco(raiz) {
  const o = {}; raiz.traverse(b => { const m = b.isBone && /bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(b.name); if (m && !o[m[1].toUpperCase() + m[2].toLowerCase()]) o[m[1].toUpperCase() + m[2].toLowerCase()] = b; });
  return o.Lupperarm && o.Lforearm && o.Lhand && o.Rupperarm && o.Rforearm && o.Rhand ? o : null;
}
const _pa = { S: new THREE.Vector3(), E: new THREE.Vector3(), H: new THREE.Vector3(), T: new THREE.Vector3(), E2: new THREE.Vector3(), C: new THREE.Vector3(), q: new THREE.Quaternion(), qw: new THREE.Quaternion(), qp: new THREE.Quaternion(), a: new THREE.Vector3(), b: new THREE.Vector3(), d: new THREE.Vector3(), p: new THREE.Vector3() };
function miraOsso(osso, de, para) { // gira o osso (no mundo) para que a direção "de" vire "para"
  _pa.a.copy(de).normalize(); _pa.b.copy(para).normalize();
  _pa.q.setFromUnitVectors(_pa.a, _pa.b);
  osso.getWorldQuaternion(_pa.qw); _pa.qw.premultiply(_pa.q);
  osso.parent.getWorldQuaternion(_pa.qp); osso.quaternion.copy(_pa.qp.invert().multiply(_pa.qw));
  osso.updateMatrixWorld(true);
}
// leva a mão até "alvo" dobrando o cotovelo para baixo/fora (IK de 2 ossos, funciona em qualquer esqueleto)
function ikBraco([up, fo, ha], alvo, fora) {
  if (!up || !fo || !ha) return;
  const S = up.getWorldPosition(new THREE.Vector3()), E = fo.getWorldPosition(new THREE.Vector3()), H = ha.getWorldPosition(new THREE.Vector3());
  const l1 = S.distanceTo(E), l2 = E.distanceTo(H);
  const ST = alvo.clone().sub(S); const dd = Math.min(ST.length(), (l1 + l2) * .995); ST.normalize();
  const aa = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd), hh = Math.sqrt(Math.max(0, l1 * l1 - aa * aa));
  const pol = new THREE.Vector3(0, -1, 0).addScaledVector(fora, .7); pol.addScaledVector(ST, -pol.dot(ST)).normalize();
  const E2 = S.clone().addScaledVector(ST, aa).addScaledVector(pol, hh);
  miraOsso(up, E.clone().sub(S), E2.clone().sub(S));
  fo.getWorldPosition(E); ha.getWorldPosition(H);
  miraOsso(fo, H.clone().sub(E), S.clone().addScaledVector(ST, dd).sub(E));
}
function bateePalma(mo, w, t) {
  const o = mo.ossos, esc = mo.alt / 1.75;
  const fw = new THREE.Vector3(Math.sin(mo.yaw), 0, Math.cos(mo.yaw));
  const sL = o.Lupperarm.getWorldPosition(new THREE.Vector3()), sR = o.Rupperarm.getWorldPosition(new THREE.Vector3());
  _pa.C.copy(sL).add(sR).multiplyScalar(.5);
  const abre = (.5 + .5 * Math.sin(t * Math.PI * 2 * 2.3)); // ~2 palmas por segundo
  for (const L of ['L', 'R']) {
    const up = o[L + 'upperarm'], fo = o[L + 'forearm'], ha = o[L + 'hand'];
    up.getWorldPosition(_pa.S); fo.getWorldPosition(_pa.E); ha.getWorldPosition(_pa.H);
    const l1 = _pa.S.distanceTo(_pa.E), l2 = _pa.E.distanceTo(_pa.H);
    const lado = _pa.d.copy(_pa.S).sub(_pa.C); lado.y = 0; lado.normalize();
    // mão alvo: na frente do peito, abrindo e fechando
    _pa.T.copy(_pa.C).addScaledVector(fw, .3 * esc).addScaledVector(lado, (.035 + .13 * abre) * esc); _pa.T.y -= .1 * esc;
    _pa.T.lerpVectors(_pa.H, _pa.T, w);
    // cotovelo: IK de 2 ossos, dobrando para baixo e para fora
    const ST = _pa.a.copy(_pa.T).sub(_pa.S); let dd = Math.min(ST.length(), (l1 + l2) * .995); ST.normalize();
    const aa = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd), hh = Math.sqrt(Math.max(0, l1 * l1 - aa * aa));
    _pa.p.set(0, -1, 0).addScaledVector(lado, .6); _pa.p.addScaledVector(ST, -_pa.p.dot(ST)).normalize();
    _pa.E2.copy(_pa.S).addScaledVector(ST, aa).addScaledVector(_pa.p, hh);
    _pa.E2.lerpVectors(_pa.E, _pa.E2, w);
    miraOsso(up, _pa.b.copy(_pa.E).sub(_pa.S), _pa.d.copy(_pa.E2).sub(_pa.S));
    fo.getWorldPosition(_pa.E); ha.getWorldPosition(_pa.H);
    miraOsso(fo, _pa.b.copy(_pa.H).sub(_pa.E), _pa.d.copy(_pa.T).sub(_pa.E));
  }
}
let tioBox = null;
function atualizaTurma(dt) {
  if (tio.obj) { // retângulo do tio na tela
    const a = tio.pos.clone(); a.y += .1; a.project(camera); const b = tio.pos.clone(); b.y += 1.95; b.project(camera);
    const d = tio.pos.distanceTo(camera.position), wpx = .42 / Math.max(.5, d) / Math.tan(camera.fov * Math.PI / 360) * SH / 2;
    const cx = (a.x * .5 + .5) * SW; tioBox = { x0: cx - wpx, x1: cx + wpx, y0: (-b.y * .5 + .5) * SH, y1: (-a.y * .5 + .5) * SH };
  }
  if (turmaPendente && turmaKit) { const l = turmaPendente; turmaPendente = null; sincronizaTurma(l); }
  const n = turma.length; if (!n) return;
  const parado = tio.estado !== 'andar';
  for (let i = 0; i < n; i++) {
    const mo = turma[n - 1 - i]; // o mais novo anda mais perto do tio
    const [atras, lateral] = lugarNaTurma(i, n);
    const p = pontoAtras(atras);
    const lx = p.dz, lz = -p.dx; // perpendicular ao caminho
    const tx = p.x + lx * lateral, tz = p.z + lz * lateral;
    const dx = tx - mo.pos.x, dz = tz - mo.pos.z, dist = Math.hypot(dx, dz);
    let v = (parado && dist < .6) || (trabalho && trabalho.estado.fase === 'moto') ? 0 : Math.min(mo.vel * (dist > 2 ? 1.6 : 1), dist / Math.max(dt, 1e-3) * .9);
    if (mo.estado === 'acao') {
      v = 0;
      if ((mo.resto -= dt) <= 0) { mo.estado = 'andar'; const cur = mo.acts[mo.acaoAtual === 'danca' ? 'danca1' : mo.acaoAtual]; cur && cur.fadeOut(.45); mo.act.reset().setEffectiveWeight(1).fadeIn(.45).play(); setTimeout(() => { mo.caixote.visible = false; }, 450); }
    }
    if (dist > .02) { mo.pos.x += dx / dist * v * dt; mo.pos.z += dz / dist * v * dt; }
    const alvoYaw = mo.estado === 'acao' ? mo.yaw : v > .15 ? Math.atan2(dx, dz) : Math.atan2(tio.pos.x - mo.pos.x, tio.pos.z - mo.pos.z);
    mo.yaw = lerpAng(mo.yaw, alvoYaw, Math.min(1, dt * 5));
    if (mo.estado === 'andar') mo.act.timeScale = Math.min(1.6, v / mo.vel);
    mo.mixer.update(dt);
    mo.obj.position.copy(mo.pos); mo.obj.rotation.y = mo.yaw;
    // bate palma enquanto o tio agradece um presente ou dança (o foco é o tio)
    const querPalma = (aplaudindo || tio.estado === 'acao') && mo.estado !== 'acao' && v < .2;
    mo.palma = Math.max(0, Math.min(1, mo.palma + (querPalma ? dt * 3 : -dt * 4)));
    if (mo.palma > 0 && mo.ossos) { mo.obj.updateMatrixWorld(true); bateePalma(mo, mo.palma, performance.now() / 1000 + mo.k * .37); }
    const perto = Math.hypot(mo.pos.x - camera.position.x, mo.pos.z - camera.position.z) < 1.6;
    mo.obj.visible = !perto;
    // nome e foto em cima da cabeça (a posição final é decidida depois, para nenhum cobrir o outro)
    // centro da cabeça (onde fica a foto)
    if (mo.osCab) { mo.obj.updateMatrixWorld(true); mo.osCab.getWorldPosition(_lv); _lv.y += .1 * mo.alt / 1.75; } else { _lv.copy(mo.pos); _lv.y += mo.alt - .1; }
    const dist3 = _lv.distanceTo(camera.position);
    _lv.project(camera);
    mo._vis = !perto && _lv.z < 1 && Math.abs(_lv.x) < 1.15 && Math.abs(_lv.y) < 1.15;
    if (mo._vis) {
      mo._dc = dist3;
      mo._esc = Math.max(.55, Math.min(1, 6 / dist3)); // perto: tamanho da foto do balão; longe: um pouco menor (senão vira uma pilha)
      mo._hx = (_lv.x * .5 + .5) * SW; mo._hy = (-_lv.y * .5 + .5) * SH;
      const P = SW * .105 * mo._esc; // perto: mesmo tamanho da foto do balão de pergunta
      mo._x = mo._hx; mo._y = mo._hy - P / 2 - 3; // o @ fica logo acima da foto
      // atrás do tio (do ponto de vista da câmera)? a foto fica bem clarinha para não tampar o tio
      const tioD = tio.pos.distanceTo(camera.position);
      mo._atras = tioBox && dist3 > tioD && mo._hx > tioBox.x0 && mo._hx < tioBox.x1 && mo._hy > tioBox.y0 && mo._hy < tioBox.y1;
    }
  }
  // fotos no lugar da cabeça (ficam sempre na cabeça; a mais perto da câmera fica por cima)
  for (const mo of turma) {
    if (mo.osCab) { mo.osCab.getWorldPosition(mo.cab.position); mo.cab.position.y += .1 * mo.alt / 1.75; } else { mo.cab.position.copy(mo.pos); mo.cab.position.y += mo.alt - .1; }
    mo.cab.visible = mo.obj.visible !== false;
  }
  // arruma os rótulos: o mais perto da câmera fica no lugar; quem encostar em outro sobe um pouco
  const vis = turma.filter(m => m._vis).sort((a, b) => a._dc - b._dc), postos = [];
  let bal = null; // retângulo do balão do tio (os nomes nunca ficam embaixo dele)
  if (vis.length && balao.style.display === 'block') { const pr = palco.getBoundingClientRect(), br = balao.getBoundingClientRect(); bal = { x0: br.left - pr.left - 4, x1: br.right - pr.left + 4, y0: br.top - pr.top - 4, y1: br.bottom - pr.top + 4 }; }
  const noBalao = (x, y, w, h) => bal && x + w / 2 > bal.x0 && x - w / 2 < bal.x1 && y > bal.y0 && y - h < bal.y1;
  const foraDoBalao = (x, y, w, h) => { // empurra para o lado com mais espaço; se não couber, vai para baixo do balão
    if (!noBalao(x, y, w, h)) return [x, y];
    const esq = bal.x0 - w / 2, dir = bal.x1 + w / 2;
    const cabeE = esq >= w / 2 + 2, cabeD = dir <= SW - w / 2 - 2;
    if (cabeE && (!cabeD || x - esq < dir - x)) return [esq, y];
    if (cabeD) return [dir, y];
    return [x, bal.y1 + h + 2];
  };
  for (const mo of turma) if (!mo._vis) { mo.rotulo.style.display = 'none'; mo.fala.style.display = 'none'; }
  for (const mo of vis) {
    if (mo.rotulo.style.display !== 'flex') { mo.rotulo.style.display = 'flex'; mo.rotW = mo.rotulo.offsetWidth; mo.rotH = mo.rotulo.offsetHeight; }
    const eR = Math.max(.75, mo._esc), w = mo.rotW * eR, h = mo.rotH * eR;
    let x = Math.max(w / 2 + 2, Math.min(SW - w / 2 - 2, mo._x)), y = mo._y;
    for (let tent = 0; tent < 12; tent++) {
      [x, y] = foraDoBalao(x, y, w, h);
      const bate = postos.find(r => Math.abs(r.x - x) < (r.w + w) / 2 + 3 && Math.abs((r.y - r.h / 2) - (y - h / 2)) < (r.h + h) / 2 + 2);
      if (!bate) break;
      y = bate.y - bate.h - 3; // fica logo acima de quem já está ali
    }
    postos.push({ x, y, w, h });
    mo.rotulo.style.zIndex = String(100 - Math.round(mo._dc));
    mo.rotulo.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, -100%) scale(${eR.toFixed(2)})`;
    if (mo.falaAte && performance.now() < mo.falaAte) {
      if (mo.fala.style.display !== 'block') { mo.fala.style.display = 'block'; mo.falaW = mo.fala.offsetWidth; mo.falaH = mo.fala.offsetHeight; }
      const py = y - h - 6;
      let fx = Math.max(mo.falaW / 2 + 4, Math.min(SW - mo.falaW / 2 - 4, x)), fy = Math.max(mo.falaH + 4, py);
      [fx, fy] = foraDoBalao(fx, fy, mo.falaW, mo.falaH); fx = Math.max(mo.falaW / 2 + 4, Math.min(SW - mo.falaW / 2 - 4, fx));
      mo.fala.style.zIndex = String(200 - Math.round(mo._dc));
      mo.fala.style.transform = `translate(${Math.round(fx - mo.falaW / 2)}px, ${Math.round(fy - mo.falaH)}px)`;
    } else if (mo.fala.style.display !== 'none') { mo.fala.style.display = 'none'; mo.falaAte = 0; }
  }
}
// prepara na placa de vídeo, logo no começo, tudo o que só aparece nos eventos
// (sem isso, a primeira garça / caminhão / pessoa nova dava um soluço de uma fração de segundo na live)
let preaquecido = false;
function preaquece() {
  if (preaquecido || !pronto || !turmaKit || !patraoBase || !gaivotaBase || !touroBase) return;
  preaquecido = true;
  try {
    const t0 = performance.now();
    holofote(false); // a luz do holofote já existe desde o começo (senão tudo recompila na hora e a tela pisca)
    try { montaRoupaDiva(); } catch (e) { relata('roupa diva: ' + e.message); }
    const grp = new THREE.Group();
    if (roupaDiva) for (const p of roupaDiva.pecas) { p.visible = true; }
    const add = (o) => { if (!o) return; if (o.parent) o.parent.remove(o); grp.add(o); };
    add(criaGarca()); add(criaCaminhao()); add(criaPatrao()); if (touroBase) { const t = criaTouro(); add(t); }
    for (const kit of turmaKit) add(clonaPessoa(kit).inner);
    texCoco = texCoco || texturaCoco();
    add(new THREE.Mesh(new THREE.PlaneGeometry(.3, .36), new THREE.MeshBasicMaterial({ map: texCoco, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })));
    add(new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf7f6ef })));
    add(new THREE.Mesh(new THREE.CircleGeometry(.42, 16), new THREE.MeshBasicMaterial({ map: glowTex(), color: 0x000000, transparent: true, opacity: .35, depthWrite: false })));
    add(criaCaixote(.44));
    add(new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, opacity: .85, depthWrite: false, fog: false })));
    add(new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xb59a76, transparent: true, opacity: .6, depthWrite: false })));
    grp.position.copy(camera.position); scene.add(grp); grp.updateMatrixWorld(true);
    renderer.compile(grp, camera, scene);
    grp.traverse(o => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) if (m.map) renderer.initTexture(m.map); });
    scene.remove(grp);
    if (roupaDiva) { renderer.compile(scene, camera); for (const p of roupaDiva.pecas) p.visible = false; if (roupaDiva.rosa) renderer.initTexture(roupaDiva.rosa); }
    console.log('eventos pré-carregados em', Math.round(performance.now() - t0), 'ms');
  } catch (e) { relata('pré-carga falhou: ' + e.message); }
}
const _pq = setInterval(() => { preaquece(); if (preaquecido) clearInterval(_pq); }, 1500);
window.__criaPatrao = () => criaPatrao(); window.__turma = sincronizaTurma; window.__mAcao = moradorAcao; window.__mFala = moradorFala; window.__mTroca = moradorTroca; window.__touro = () => receberFalaJa({ nome: 'Maria', arroba: 'maria_teste', foto: '', pergunta: '', presenteImg: 'img/capivara.png', resposta: 'Meu Deus, o que é aquilo? Logo hoje!', resposta2: 'Ai! Ui! Maria, pra que isso?! Ai, minha coluna!', resposta3: 'Ai, Maria... nunca mais faz isso comigo, viu?', tipo: 'presente', evento: 'touro' }); window.__diva = () => receberFalaJa({ nome: 'Joao', foto: '', pergunta: '', presenteImg: 'img/caracol.png', resposta: 'Joao! Que vergonha! Meus vizinhos tão tudo vendo isso!', resposta2: 'Essa peruca nem é minha! Se rasgar, quem paga é você!', resposta3: 'Joao, nunca mais me faz passar uma humilhação dessas, viu?', tipo: 'presente', evento: 'diva' }); window.__palmas = (v) => { aplaudindo = v; }; window.__suja = (n) => { for (let i = 0; i < n; i++) sujaFarda(); }; window.__manchas = manchas;
window.__cabOk = () => turma.map(m => [m.k, m.osCab ? m.osCab.name : null]);
window.__naEsquina = () => naEsquina(); window.__offs = () => { const off = (v) => { const l = ((v - nodePos(0)) % P + P) % P; return Math.abs(l < P / 2 ? l : l - P); }; const f = (p) => { const a = off(p.x), b = off(p.z); return +(a < 9 && (b >= 9 || a < b) ? a : b).toFixed(2); }; return { tio: f(tio.pos), turma: turma.map(m => f(m.pos)) }; };
window.__evento = (ev, qtd = 1) => receberFala({ qtd, nome: 'teste', foto: '', pergunta: '', presenteImg: ({ garca: 'img/coracao.png', patrao: 'img/dino.png', touro: 'img/capivara.png', diva: 'img/caracol.png' })[ev] || 'img/coracao.png', resposta: ev === 'patrao' ? 'Não acredito que você chamou meu patrão!' : 'Ah, como você faz uma coisa dessas?', resposta2: ev === 'patrao' ? 'Me solta! Me solta! Eu não quero trabalhar!' : null, resposta3: ev === 'patrao' ? 'Olha meu olho roxo! Hoje é minha folga!' : null, briga: ev === 'patrao' ? 'Toma essa pra aprender que hoje é meu dia de folga!' : null, tipo: 'presente', evento: ev });

// ---------------- loop
const clock = new THREE.Clock(); const perf = { n: 0, t: 0, hist: [], bloqSobe: 0, rel: { soma: 0, k: 0, min: 999, t0: performance.now() } };
let danceTimer = performance.now() + 90000;
function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), .05), now = performance.now();
  if (pronto) {
    // movimento do tio
    if (tio.estado === 'andar' && trabalho) trabalho.mover(dt);
    else if (tio.estado === 'andar') {
      const w = tio.walker;
      while (w.pts.length < 4) nextSegment(w);
      const tgt = w.pts[0];
      const dx = tgt.x - tio.pos.x, dz = tgt.y - tio.pos.z, dist = Math.hypot(dx, dz);
      if (dist < .7) w.pts.shift();
      const want = Math.atan2(dx, dz);
      let dy = want - tio.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      tio.yaw += Math.sign(dy) * Math.min(Math.abs(dy), 2.2 * dt);
      const VEL = tio.passo || 1.5, v = VEL * (1 - Math.min(.5, Math.abs(dy) / 2));
      tio.pos.x += Math.sin(tio.yaw) * v * dt; tio.pos.z += Math.cos(tio.yaw) * v * dt;
      tio.acts.andar.timeScale = v / VEL;
    } else if (tio.estado === 'acao' && (tio.restoAcao -= dt) <= 0) {
      tio.estado = 'andar'; trocar('andar', tio.acaoAtual === 'sentar' ? .7 : .5);
      if (caixote && caixote.visible) setTimeout(() => { if (tio.estado !== 'acao' || tio.acaoAtual !== 'sentar') caixote.visible = false; }, 650);
    }
    if (tio.carregado) { tio.obj.position.copy(tio.carregado.pos); tio.obj.quaternion.copy(tio.carregado.quat); }
    else { tio.obj.position.copy(tio.pos); tio.obj.rotation.set(0, tio.yaw, 0); }
    if (tio.cabeca && tio.cabBase) tio.cabeca.quaternion.copy(tio.cabBase); // desfaz o balanço do quadro anterior
    tio.mixer.update(dt);
    seguraNoChao();
    // cabeça acompanha a fala (balanço pequeno, sem acumular)
    if (tio.cabeca) { (tio.cabBase = tio.cabBase || new THREE.Quaternion()).copy(tio.cabeca.quaternion);
      if (tio.falando && !tio.falaOutro) { tio.cabeca.rotateX(Math.sin(now / 160) * .05); tio.cabeca.rotateY(Math.sin(now / 410) * .06); } }

    if (tio.estado === 'andar') gravaRastro();
    atualizaAnimadores(dt);
    // a cena mexeu no tio neste quadro: aplica já (senão ele fica 1 quadro atrás da câmera e treme quando a câmera o segue)
    if (tio.carregado) { tio.obj.position.copy(tio.carregado.pos); tio.obj.quaternion.copy(tio.carregado.quat); }
    atualizaTurma(dt); atualizaBaloes(dt);
    atualizaNpcs(dt); atualizaPombos(dt); city.atualizaSemaforos(now / 1000); atualizaNoite(dt, now);
    // carros em movimento
    for (let k = 0; k < movers.length; k++) {
      const m = movers[k], w = m.w;
      while (w.pts.length < 4) nextSegment(w);
      const t = w.pts[0], dx = t.x - m.x, dz = t.y - m.z, dist = Math.hypot(dx, dz);
      if (dist < 1.2) w.pts.shift();
      const want = Math.atan2(dx, dz); let dy = want - m.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      m.yaw += Math.sign(dy) * Math.min(Math.abs(dy), 1.6 * dt);
      const ahead = Math.hypot(tio.pos.x - (m.x + Math.sin(m.yaw) * 4), tio.pos.z - (m.z + Math.cos(m.yaw) * 4));
      let perto = ahead < 4.5;
      if (!perto) { const ax = m.x + Math.sin(m.yaw) * 4, az = m.z + Math.cos(m.yaw) * 4; for (const n of npcs) if (Math.abs(n.pos.x - ax) < 2.5 && Math.abs(n.pos.z - az) < 2.5) { perto = true; break; } }
      const vv = perto ? 0 : m.v * (1 - Math.min(.6, Math.abs(dy)));
      m.x += Math.sin(m.yaw) * vv * dt; m.z += Math.cos(m.yaw) * vv * dt;
      if (Math.hypot(m.x - tio.pos.x, m.z - tio.pos.z) > 90) { // carro foi longe: volta para perto do tio
        const [ni, nj] = nodeNear(); m.w = makeWalker(1.25, ni, nj); m.w.d = dirs[Math.floor(rnd() * 4)]; nextSegment(m.w, false); nextSegment(m.w);
        const p = m.w.pts.shift(); m.x = p.x; m.z = p.y;
      }
      if ((tio.caminhao || tio.cenaLivre) && Math.hypot(m.x - tio.pos.x, m.z - tio.pos.z) < 50) { cars.set(PARK + k, 999, 999, 0); continue; } // cena do patrão: rua livre
      if (trabalho && trabalho.ruaLivre && trabalho.ruaLivre(m.x, m.z)) { cars.set(PARK + k, 999, 999, 0); continue; } // no trecho do jogo não passa carro (a câmera fica na beira da rua)
      cars.set(PARK + k, m.x, m.z, m.yaw - Math.PI / 2);
    }
    cars.commit();

    // vapor
    for (let n = 0; n < puffN; n++) {
      const src = city.steam[(n / PUFF) | 0]; let t = puffT[n] += dt; if (t > 4) t = puffT[n] -= 4;
      const k = t / 4, b = .22 * Math.sin(Math.PI * k);
      puffPos[n * 3] = src.x + Math.sin(t * 1.3) * .4 * k; puffPos[n * 3 + 1] = .3 + k * 3.2; puffPos[n * 3 + 2] = src.z + Math.cos(t) * .3 * k;
      puffCol[n * 3] = b; puffCol[n * 3 + 1] = b * .97; puffCol[n * 3 + 2] = b * .94;
    }
    puffGeo.attributes.position.needsUpdate = true; puffGeo.attributes.color.needsUpdate = true;

    // câmera
    const modo = 'frente'; // câmera sempre de frente para ele (andando, virando, dançando)
    const [cp, cl] = alvoCamera(modo);
    const k = 1 - Math.exp(-dt * (trabalho && tio.estado !== 'evento' ? 5 : 1.8));
    if ((camCorte || (tio.planoEvento && tio.planoEvento.corte)) && tio.planoEvento) { if (tio.planoEvento.corte) tio.planoEvento.corte = false; camCorte = false; camPos.copy(cp); camLook.copy(cl); } // corte direto para o plano do caminhão (antes a câmera ia deslizando e o caminhão aparecia do nada, do lado errado)
    camPos.lerp(cp, k); if (!(tio.planoEvento && tio.planoEvento.ceu)) naRua(camPos); camLook.lerp(cl, 1 - Math.exp(-dt * 4)); // no céu a câmera passa por cima dos prédios
    camera.position.copy(camPos); camera.lookAt(camLook);
    luzFrente.position.copy(camPos); luzFrente.position.y += 2.5; luzFrente.target.position.copy(tio.pos);
  }
  // boca abre de leve, acompanhando o volume da voz
  if (tio.boca) {
    let alvoB = 0;
    if (tio.falando && !tio.falaOutro) {
      if (volume && !audioEl.paused) { volume.getByteTimeDomainData(_buf); let s2 = 0; for (let i = 0; i < _buf.length; i++) { const d = (_buf[i] - 128) / 128; s2 += d * d; } alvoB = Math.min(1, Math.sqrt(s2 / _buf.length) * 5.5); }
      else alvoB = Math.max(0, Math.sin(now / 95) * .5 + Math.sin(now / 57) * .35 + .25); // sem medir o som: abre e fecha no ritmo de fala
    }
    tio.bocaK = (tio.bocaK || 0) + (alvoB - (tio.bocaK || 0)) * Math.min(1, dt * (alvoB > (tio.bocaK || 0) ? 28 : 16));
    tio.boca.uni.uAbre.value = tio.bocaK * .033;
  }
  renderer.render(scene, camera);
  if (trabalho) trabalho.depoisRender(renderer); // modo jogo: bolinha com o tio de frente na moto
  posicionaBalao();
  // resolução automática: a melhor nitidez que o PC aguenta SEM travar.
  // O teto de quadros é o da tela (no OBS, 30 por segundo; no navegador, 60):
  // se o jogo não alcança o teto, desenha com menos detalhe; se sobra folga, volta a nitidez.
  // durante uma cena, o palco é só dela: o balão dos comentários some (fica só quem mandou o presente)
  if (CFG.jogo) { const emCena = !!window.__cenaAtual && !(falaAtual && (falaAtual.tipo === 'presente' || falaAtual.cenaId || falaAtual.festa)); if (emCena !== balao.classList.contains('some-cena')) balao.classList.toggle('some-cena', emCena); }
  perf.n++; perf.t += dt;
  if (perf.t > 1) { // confere a cada 1 s (reage rápido, antes de engasgar)
    const fps = perf.n / perf.t; perf.n = 0; perf.t = 0;
    perf.hist.push(fps); if (perf.hist.length > 30) perf.hist.shift();
    // teto de quadros: 60 no navegador, 30 no OBS... ou o que o OBS estiver usando (20, 24, 25).
    // Se o jogo roda PARADINHO num número abaixo de 30 (sem oscilar), é o OBS que limita, não o PC travando:
    // aí NÃO baixa a nitidez (antes ficava em 60% a live inteira com o OBS em 20 FPS).
    const mxH = Math.max(...perf.hist), ultH = perf.hist.slice(-10);
    const estavel = ultH.length >= 8 && Math.max(...ultH) - Math.min(...ultH) < 2.5;
    const teto = mxH >= 45 ? 60 : (mxH >= 27 || !estavel) ? 30 : Math.max(15, Math.round(Math.max(...ultH)));
    const agoraP = performance.now();
    // momento pesado (cena, festa ou muitos ajudantes): alivia ANTES de engasgar, pra placa de vídeo sobrar pro OBS
    let pesado = false; try { pesado = !!window.__cenaAtual || (window.__festaAte || 0) > agoraP || (trabalho && trabalho.ajudantes && trabalho.ajudantes() >= 5); } catch { }
    const maxE = pesado ? .8 : 1;
    let alvo = Math.min(escala, maxE);
    if (fps < teto * .9) { alvo = Math.max(.55, Math.min(alvo, escala - .15)); perf.bloqSobe = agoraP + 20000; } // travando: alivia na hora
    else if (fps >= teto * .95 && escala < maxE && agoraP > perf.bloqSobe) alvo = Math.min(maxE, escala + .05); // com folga: volta a nitidez aos poucos
    if (alvo !== escala) { escala = +alvo.toFixed(2); renderer.setPixelRatio(escala); }
    const r = perf.rel; r.soma += fps; r.k++; r.min = Math.min(r.min, fps);
    if (agoraP - r.t0 > 30000) { // a cada 30 s: manda pro servidor como o jogo está rodando (aparece nos registros)
      try { if (window.__sock && window.__sock.connected) window.__sock.emit('fpsJogo', { fps: +(r.soma / r.k).toFixed(1), min: +r.min.toFixed(1), teto, escala, desenhos: renderer.info.render.calls, w: SW, h: SH }); } catch { }
      r.soma = 0; r.k = 0; r.min = 999; r.t0 = agoraP;
    }
  }
}
loop();
window.__info = () => renderer.info.render; window.__mem = () => ({ ...renderer.info.memory, prog: renderer.info.programs ? renderer.info.programs.length : 0, objs: (() => { let n = 0; scene.traverse(() => n++); return n; })(), escala });
window.__dancar = dancar; window.__acao = acao; window.__tio = tio; window.__cam = camera; window.__npcs = npcs;

// ---------------- conexão com o servidor ou modo demonstração
// ---------- novo seguidor: faixa no topo + confete (um de cada vez, sem atrapalhar)
const segEl = document.getElementById('seguiu');
const segFila = [];
let segAtivo = false;
function novoSeguidor(s) {
  if (segFila.length >= 6) segFila.pop(); // muita gente de uma vez: mostra só os primeiros
  segFila.push(s);
  if (!segAtivo) proximoSeguidor();
}
function proximoSeguidor() {
  const s = segFila.shift();
  if (!s) { segAtivo = false; return; }
  segAtivo = true;
  const ini = (s.nome || '?')[0].toUpperCase();
  segEl.querySelector('img').src = s.foto || 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">' + ini + '</text></svg>');
  segEl.querySelector('span').textContent = (s.nome || '').slice(0, 22) + ' seguiu o criador';
  segEl.classList.remove('mostra'); void segEl.offsetWidth; segEl.classList.add('mostra');
  const palco = document.getElementById('palco');
  const cores = ['#f43f5e', '#22c55e', '#3b82f6', '#fbbf24', '#a855f7', '#fff'];
  for (let i = 0; i < 26; i++) {
    const c = document.createElement('div');
    c.className = 'confete';
    c.style.left = (30 + Math.random() * 40) + '%';
    c.style.top = 'calc(var(--u) * ' + (14 + Math.random() * 5).toFixed(1) + ')';
    c.style.background = cores[i % cores.length];
    c.style.setProperty('--dx', 'calc(var(--u) * ' + ((Math.random() - .5) * 30).toFixed(1) + ')');
    c.style.setProperty('--r', ((Math.random() - .5) * 900).toFixed(0) + 'deg');
    c.style.animationDelay = (Math.random() * .25).toFixed(2) + 's';
    palco.appendChild(c);
    setTimeout(() => c.remove(), 2300);
  }
  setTimeout(() => { segEl.classList.remove('mostra'); setTimeout(proximoSeguidor, 300); }, 3800);
}
window.__seguiu = novoSeguidor;

const status = document.getElementById('status');
function setStatus(t, ok) { status.textContent = t; status.className = ok ? 'ok' : ''; status.style.opacity = 1; clearTimeout(setStatus.t); if (ok) setStatus.t = setTimeout(() => status.style.opacity = 0, 6000); }

const DEMO = [
  ['maria_lu', 'Oi tio Julius! De onde o senhor é?', 'Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conheço cada esquina dessas!'],
  ['joaozinho77', 'Tio, o senhor tá indo pra onde?', 'Tô indo pro trabalho, João. Homem que é homem acorda cedo e não reclama!'],
  ['bia_santos', 'Que macacão bonito', 'Obrigado, Bia! Macacão de trabalhador, aguenta tudo e ainda fica elegante.'],
  ['carlos.ff', 'Dança aí tio!', 'Dançar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!'],
  ['ana_paula', 'Boa noite tio, tudo bem?', 'Boa noite, Ana Paula! Tudo ótimo, graças a Deus. E por aí, tudo em paz?'],
];
let demoK = 0;
function demoTick() {
  const [nome, perg, resp] = DEMO[demoK++ % DEMO.length];
  receberFala({ nome, pergunta: perg, resposta: resp, tipo: 'comentario' });
}

// botões só no modo teste (nunca aparecem na live)
let nTeste = 0;
function botoesTeste() {
  if (document.getElementById('testes')) return;
  const box = document.createElement('div'); box.id = 'testes';
  const bt = (txt, fn) => { const b = document.createElement('button'); b.textContent = txt; b.onclick = fn; box.appendChild(b); };
  // pede ao servidor a fala com IA + voz (só para esta tela); se não der, faz uma versão simples aqui mesmo
  const pede = (ev, local) => () => {
    if (!(window.__sock && window.__sock.connected)) return local();
    setStatus('Gerando a fala do teste…', true);
    let respondeu = false; const t = setTimeout(() => { if (!respondeu) { respondeu = true; local(); } }, 25000);
    window.__sock.emit('testeEvento', ev, (f) => {
      if (respondeu) return; respondeu = true; clearTimeout(t);
      if (!f || f.erro) { setStatus(f && f.erro ? 'Teste: ' + f.erro : 'Teste falhou, usando versão simples', false); if (!f || f.erro !== 'espere uns segundos') local(); return; }
      if (ev === 'bairro') { const lista = turma.map(m => ({ nome: m.nome, foto: m.foto, arroba: m.arroba, troca: m.troca })); lista.push({ nome: f.nome, foto: '', arroba: f.nome }); while (lista.length > 10) lista.shift(); f.turma = lista; }
      receberFalaJa(f);
    });
  };
  if (!CFG.jogo) { // botões das cenas antigas: só no modo normal (no jogo não existem)
  bt('🦢 Garça', pede('garca', () => receberFalaJa({ nome: 'teste_garca', foto: '', pergunta: '', presenteImg: 'img/coracao.png', resposta: 'Ah, como você faz uma coisa dessas? Agora vou gastar sabão pra limpar essa farda!', tipo: 'presente', evento: 'garca' })));
  bt('🚚 Patrão', pede('patrao', () => receberFalaJa({ nome: 'teste_patrao', foto: '', pergunta: '', presenteImg: 'img/dino.png', resposta: 'Não acredito que você chamou meu patrão! Eu não tenho paz!', resposta2: 'Hoje é minha folga! Não inventem de me colocar pra trabalhar!', tipo: 'presente', evento: 'patrao' })));
  bt('🐌 Peruca e vestido', pede('diva', () => receberFalaJa({ nome: 'Joao', foto: '', pergunta: '', presenteImg: 'img/caracol.png', resposta: 'Joao! Que vergonha! Meus vizinhos tão tudo vendo isso!', resposta2: 'Essa peruca nem é minha! Se rasgar, quem paga é você!', tipo: 'presente', evento: 'diva' })));
  bt('🐂 Touro', pede('touro', () => receberFalaJa({ nome: 'Maria', arroba: 'maria_teste', foto: '', pergunta: '', presenteImg: 'img/capivara.png', resposta: 'Meu Deus, o que é aquilo? Logo hoje!', resposta2: 'Ai! Ui! Maria, pra que isso?! Ai, minha coluna!', resposta3: 'Ai, Maria... nunca mais faz isso comigo, viu?', tipo: 'presente', evento: 'touro' })));
  bt('🎈 +10 balões', () => { const n = Math.min(BAL_MAX - 1, bal.lista.length + 10); if (window.__sock && window.__sock.connected) window.__sock.emit('testeBaloes', n); else mostraBaloes(n, true); });
  bt('🎈 Voo (50)', pede('voo', () => receberFalaJa({ nome: 'Pedro', foto: '', qtd: 50, pergunta: '', presenteImg: 'img/rosa.png', resposta: 'Me desce daqui, pessoal! Pra que tanto balão?! Eu tenho medo de altura!', resposta2: 'Ai... chega de balão, pessoal. Quem vai pagar meu táxi?', tipo: 'presente', evento: 'voo' })));
  bt('🐹 Entrar no bairro', pede('bairro', () => { nTeste++; const lista = turma.map(m => ({ nome: m.nome, foto: m.foto, arroba: m.arroba, troca: m.troca })); lista.push({ nome: 'morador_' + nTeste, foto: '', arroba: 'morador_' + nTeste }); while (lista.length > 10) lista.shift(); sincronizaTurma(lista); }));
  const ultimo = () => turma[turma.length - 1]?.nome;
  const morador = (texto, acao) => () => { const n = ultimo(); if (!n) return; moradorFala(n, texto); if (acao) moradorAcao(n, acao); };
  bt('💬 Morador fala', morador('Oi tio, tô aqui andando com você!'));
  bt('💃 Morador dança', morador('dança aí, eu também vou dançar!', 'danca'));
  bt('🔄 Morador @trocar', () => { const n = ultimo(); if (!n) return; moradorTroca(n); moradorFala(n, 'trocou de personagem 🔄'); });
  bt('👏 Tio agradece', () => receberFalaJa({ nome: 'teste_rosa', foto: '', qtd: 3, pergunta: '', presenteImg: 'img/coracao.png', resposta: 'Muito obrigado pela rosa! Vou até tomar um banho pra comemorar, reaproveitando a toalha!', tipo: 'presente', acao: 'danca' }));
  bt('🧹 Limpar turma', () => sincronizaTurma([]));
  }
  if (CFG.jogo) {
    bt('🤖 Piloto', () => trabalho && trabalho.piloto(!trabalho.estado.piloto));
    bt('🔄 Zerar placar', () => trabalho && trabalho.controleRemoto({ zera: 1 }));
    bt('👋 Tchau', () => trabalho && trabalho.tchau());
    bt('🌹 1 ajudante', () => trabalho && trabalho.presente({ tipo: 'presente', nome: 'teste', gift: 'Rose', qtd: 1, moedas: 1 }));
    bt('🌹 3 pessoas juntas', () => window.__sock && window.__sock.emit('testeRosasJuntas'));
    bt('🌹 x10 ajudantes', () => trabalho && trabalho.presente({ tipo: 'presente', nome: 'teste', gift: 'Rose', qtd: 10, moedas: 1 }));
    bt('☕ Café (Finger Heart)', () => trabalho && trabalho.presente({ tipo: 'presente', nome: 'teste', gift: 'Finger Heart', qtd: 1, moedas: 5, teste: true }));
    bt('🐦 Passarada (Slow Motion)', () => trabalho && trabalho.presente({ tipo: 'presente', nome: 'teste', gift: 'Slow Motion', qtd: 1, moedas: 1, teste: true }));
    bt('🌪️ Ventania (Tiny Dino)', () => trabalho && trabalho.presente({ tipo: 'presente', nome: 'teste', gift: 'Tiny Dino', qtd: 1, moedas: 10, teste: true }));
    bt('🛒 Carrinho (Capivara)', () => trabalho && trabalho.presente({ tipo: 'presente', nome: 'teste', gift: 'Capybara', qtd: 1, moedas: 30, teste: true }));
    bt('🚜 Empilhadeira (Chapéu)', () => trabalho && trabalho.presente({ tipo: 'presente', nome: 'teste', gift: 'Hat and Mustache', qtd: 1, moedas: 99, teste: true }));
    bt('🎉 Festa', () => trabalho && trabalho.festa && trabalho.festa());
    bt('🌙 Dia / noite', () => window.__trocaNoite());
    bt('😠 Pergunta pro Malvo', () => window.__sock && window.__sock.emit('testeMalvo', 'pergunta'));
    bt('😤 Malvo provoca o tio', () => window.__sock && window.__sock.emit('testeMalvo', 'provoca'));
    bt('🧒 Pergunta pro Chris', () => window.__sock && window.__sock.emit('testeMalvo', 'chris'));
    bt('💬 Chris e Malvo juntos', () => window.__sock && window.__sock.emit('testeMalvo', 'juntos'));
  }
  document.getElementById('palco').appendChild(box);
}
export function iniciar(cfg) {
  Object.assign(CFG, cfg);
  try { localStorage.setItem('tioJulius', JSON.stringify({ usuario: CFG.usuario, voz: CFG.voz })); } catch { }
  document.getElementById('inicio').style.display = 'none';
  if (CFG.modoTeste || !CFG.usuario) botoesTeste();
  if (CFG.demo || typeof io === 'undefined') {
    setStatus('Modo teste (sem servidor): comentários de exemplo', true);
    setTimeout(demoTick, 3000); setInterval(demoTick, 16000);
    return;
  }
  const sock = io();
  sock.on('connect', () => { sock.emit('iniciar', { usuario: CFG.usuario, voz: CFG.voz, teste: CFG.modoTeste, testeAuto: qs.get('testeauto') === '1', jogo: CFG.jogo }); });
  sock.on('jogoCtrl', (d) => { if (trabalho) trabalho.controleRemoto(d); });
  sock.on('torcida', (d) => { if (trabalho) trabalho.torcida(d); });
  sock.on('jogoPresente', (f) => { if (trabalho) try { trabalho.presente(f); } catch (e) { relata('presente no jogo: ' + e.message); } }); // jornais voam na hora
  if (CFG.jogo) setInterval(() => { if (trabalho && sock.connected) { const J = trabalho.estado; sock.emit('jogoEstado', { noite: !!window.__noite, malvo: !!(trabalho.malvo && trabalho.malvo().pronto()), chris: !!(trabalho.chris && trabalho.chris().pronto()), fase: J.fase, nivel: J.nivel, feitos: J.feitos, meta: J.meta, entregas: J.entregas, metaE: J.metaE, carregando: !!J.carregando, piloto: !!J.piloto, ajudantes: trabalho.ajudantes ? trabalho.ajudantes() : 0, caes: 0 }); } }, 5000);
  sock.on('status', (s) => setStatus(s.texto, s.ok));
  sock.on('fala', (f) => { f.onDone = () => sock.emit('tocou', f.id); receberFala(f); });
  sock.on('seguiu', novoSeguidor);
  sock.on('papel', (p) => { temVoz = !!p.voz; if (!temVoz) setStatus('Esta tela está sem voz (a voz sai só na tela do OBS)', true); });
  sock.on('turma', sincronizaTurma);
  // painel do dono da live: recado na tela e movimento na hora
  let timerRecado = null;
  sock.on('recado', (d) => { const el = document.getElementById('recado'), t = document.getElementById('recado-txt'); if (!el || !t || !d || !d.texto) return;
    t.textContent = d.texto; el.classList.add('mostra'); clearTimeout(timerRecado); timerRecado = setTimeout(() => el.classList.remove('mostra'), Math.min(20000, 6000 + d.texto.length * 90)); });
  sock.on('movimentoJa', (m) => { if (m === 'tchau') { if (trabalho && trabalho.tchau) trabalho.tchau(); return; } if (tio.estado !== 'evento') acao(m); });
  sock.on('baloes', (d) => {
    if (d.teste && !CFG.modoTeste) return;
    let guardado = 0; try { guardado = parseInt(localStorage.getItem('tioBaloes') || '0', 10) || 0; } catch { }
    let quando = 0; try { quando = parseInt(localStorage.getItem('tioBaloesT') || '0', 10) || 0; } catch { }
    if (d.inicio && !d.n && guardado > 0 && !CFG.modoTeste && Date.now() - quando < 30 * 60e3) { sock.emit('baloesTela', { n: guardado, t: quando }); return; }
    mostraBaloes(d.n, true); // sempre sobem um por um, com a tela livre (mesmo ao abrir a página)
  });
  sock.on('moradorAcao', (d) => moradorAcao(d.nome, d.acao));
  sock.on('moradorFala', (d) => moradorFala(d.nome, d.texto));
  sock.on('moradorTroca', (d) => moradorTroca(d.nome, d.troca));
  sock.on('disconnect', () => setStatus('Servidor desconectado, tentando de novo…'));
  window.__sock = sock;
}

// tela inicial
document.getElementById('in-user').value = CFG.usuario;
document.getElementById('in-voz').value = CFG.voz;
document.getElementById('btn-live').onclick = () => iniciar({ usuario: document.getElementById('in-user').value.trim().replace(/^@/, ''), voz: document.getElementById('in-voz').value.trim(), modoTeste: false });
document.getElementById('btn-teste').onclick = () => iniciar({ usuario: document.getElementById('in-user').value.trim().replace(/^@/, ''), voz: document.getElementById('in-voz').value.trim(), modoTeste: true });
// link automático: com ?user= conecta na live; sem ele (ou com ?teste=1) entra no modo teste
if (CFG.auto) { const u = (qs.get('user') || '').replace(/^@/, ''); const teste = qs.get('teste') === '1' || !u; iniciar({ usuario: u, modoTeste: teste }); }
window.__careca = () => sujaCareca();
window.__baloes = (n) => mostraBaloes(n, true);
window.__tempoJogo = () => { let t = 0; anima((dt) => { t += dt; window.__tj = t; }); };
window.__receberFala = (f) => receberFala(f);
// gritos do tio no modo jogo (cachorro, tombo): voz guardada no servidor, só na tela que fala
let gritoAte = 0;
function gritoJogo(tipo, forte) { // forte: fala da cena de presente (não espera o intervalo nem a fala do chat)
  if (!temVoz || !window.__sock || (!forte && (tio.falando || performance.now() < gritoAte))) return;
  gritoAte = performance.now() + 4000;
  window.__sock.emit('jogoGrito', tipo, (r) => { if (r && r.url && (forte || !tio.falando)) { window.__gritando = performance.now() + 2500; tocaAudio(r.url, forte); } }); // forte: pelo ganho/compressor da voz, acima do som da cena
}
