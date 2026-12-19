// =====================================================================
// FASE 2 DO MODO JOGO: A PEIXARIA DO MERCADO
// O tio fica atrás da bancada cortando peixe (ESPAÇO = uma facada; 3 facadas = peixe
// cortado, que voa pro balde transparente enorme do lado dele). O balde vai enchendo.
// Os ajudantes (1 por diamante) pegam peixe na caixa do fundo, cortam na mesa de trás
// e jogam no balde também.
// Mesmo "encaixe" que a moto tinha: { M, entra, sai, mover, camera, presente, pip }.
// =====================================================================
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const BASE_PEIXE = new THREE.Vector3(430, 0, 0); // o mercado fica longe do bairro, fechado em paredes

export function criaPeixaria(C, T) {
  const { scene, tio, ctxSom, saida, ikBraco } = C;
  const { J, anim, pop, placar, ruido, guarda, fimEntregas } = T;
  const B = BASE_PEIXE;
  const L = (x, y, z, out = new THREE.Vector3()) => out.set(B.x + x, B.y + y, B.z + z); // local -> mundo
  const M = { ativo: false, peixe: null, postas: [], golpes: 0, golpe: null, prox: 0, voos: [], noBalde: 0, piloto: 0, chega: null };

  const grupo = new THREE.Group(); grupo.position.copy(B); grupo.visible = false; scene.add(grupo);
  const add = (o, x, y, z) => { o.position.set(x, y, z); grupo.add(o); return o; };

  // ---------------- texturas desenhadas
  function tex(w, h, fn, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return t;
  }
  const azulejo = (c1, c2, faixa) => tex(256, 256, (x, w) => {
    x.fillStyle = '#c9cfd3'; x.fillRect(0, 0, w, w);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? c1 : c2; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }
    if (faixa) { x.fillStyle = faixa; x.fillRect(0, 120, w, 16); }
  }, [1, 1]);
  const mat = (cor, r = .7, m = 0, extra = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: r, metalness: m, ...extra });

  // ---------------- o salão: chão, paredes, teto, placas
  { const t = tex(256, 256, (x, w) => { x.fillStyle = '#7d8790'; x.fillRect(0, 0, w, w); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#9aa3ab' : '#8a939b'; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } }, [10, 8]);
    const ch = new THREE.Mesh(new THREE.PlaneGeometry(10, 9), new THREE.MeshStandardMaterial({ map: t, roughness: .55, metalness: .05 })); ch.rotation.x = -Math.PI / 2; ch.receiveShadow = true; add(ch, 0, .005, -.3); }
  { const t = azulejo('#e9f4fb', '#cfe6f5', '#2f7fbf'); t.repeat.set(8, 3);
    const parede = new THREE.Mesh(new THREE.PlaneGeometry(10, 4.6), new THREE.MeshStandardMaterial({ map: t, roughness: .4 })); add(parede, 0, 2.3, -3.2);
    for (const s of [-1, 1]) { const tl = t.clone(); tl.repeat.set(7, 3); tl.needsUpdate = true; const p = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.6), new THREE.MeshStandardMaterial({ map: tl, roughness: .4 })); p.rotation.y = -s * Math.PI / 2; add(p, s * 5, 2.3, 1.2); }
    const teto = new THREE.Mesh(new THREE.PlaneGeometry(10, 9), mat(0x5b4636, .9)); teto.rotation.x = Math.PI / 2; add(teto, 0, 4.6, 1.2);
    for (let i = -4; i <= 4; i += 2) { const v = new THREE.Mesh(new THREE.BoxGeometry(.18, .22, 9), mat(0x3f2f24, .9)); add(v, i, 4.45, 1.2); } }
  { // letreiro
    const t = tex(1024, 220, (x, w, h) => {
      x.fillStyle = '#0b4f8a'; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 34); x.fill(); x.strokeStyle = '#ffd23f'; x.lineWidth = 12; x.stroke();
      x.fillStyle = '#fff'; x.font = '900 92px Arial Black, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('🐟 PEIXARIA DO TIO 🐟', w / 2, h / 2 + 4, w - 70);
    });
    add(new THREE.Mesh(new THREE.PlaneGeometry(3.9, .84), new THREE.MeshStandardMaterial({ map: t, roughness: .5, emissive: 0x111111 })), 0, 3.55, -3.17);
    const tp = tex(512, 600, (x, w, h) => {
      x.fillStyle = '#1d2b22'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a0713f'; x.lineWidth = 26; x.strokeRect(0, 0, w, h);
      x.fillStyle = '#fff'; x.font = '900 52px Arial'; x.textAlign = 'center'; x.fillText('PREÇOS', w / 2, 82);
      x.font = 'bold 40px Arial'; x.textAlign = 'left';
      [['SARDINHA', '9,99'], ['TILÁPIA', '19,90'], ['CABEÇA', 'GRÁTIS*'], ['FIADO', 'AMANHÃ'], ['DESCONTO', 'NÃO TEM']].forEach(([a, b], i) => { x.fillStyle = '#fff'; x.fillText(a, 40, 170 + i * 80); x.fillStyle = '#fde047'; x.textAlign = 'right'; x.fillText(b, w - 40, 170 + i * 80); x.textAlign = 'left'; });
      x.fillStyle = '#9ca3af'; x.font = 'italic 26px Arial'; x.fillText('*levando 3 kg', 40, 575);
    });
    add(new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.35), new THREE.MeshStandardMaterial({ map: tp, roughness: .8 })), -2.75, 2.25, -3.17);
  }
  // toldo listrado em cima da bancada
  { const t = tex(512, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#1f7ad1'; x.fillRect(i * 32, 0, 32, h); } }, [3, 1]);
    const to = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.3), new THREE.MeshStandardMaterial({ map: t, roughness: .8, side: THREE.DoubleSide })); to.rotation.x = -Math.PI / 2 + .45; add(to, 0, 3.6, -.2); }
  // lâmpadas penduradas
  const luzes = [];
  for (const x of [-1.6, 0, 1.6]) {
    const fio = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1.3), mat(0x111111)); add(fio, x, 3.95, .1);
    const cup = new THREE.Mesh(new THREE.ConeGeometry(.22, .18, 16, 1, true), mat(0x2b2b2b, .5, .3, { side: THREE.DoubleSide })); add(cup, x, 3.25, .1);
    const lb = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff3c4 })); add(lb, x, 3.17, .1);
  }
  const luz = new THREE.PointLight(0xfff0d0, 14, 12, 1.6); luz.visible = false; L(0, 3.0, 1.2, luz.position); scene.add(luz); luzes.push(luz);

  // ---------------- a bancada, a tábua e a caixa de peixe com gelo
  { const t = azulejo('#ffffff', '#eef2f5', '#2f7fbf'); t.repeat.set(5, 1.5);
    const frente = new THREE.Mesh(new THREE.BoxGeometry(3.4, .95, .8), [mat(0xdfe5ea), mat(0xdfe5ea), mat(0xdfe5ea), mat(0xdfe5ea), new THREE.MeshStandardMaterial({ map: t, roughness: .4 }), mat(0xdfe5ea)]);
    add(frente, 0, .475, .7);
    add(new THREE.Mesh(new THREE.BoxGeometry(3.5, .05, .88), mat(0xbfc8d0, .28, .75)), 0, .975, .7);
    add(new THREE.Mesh(new THREE.BoxGeometry(.62, .045, .4), mat(0x9c6b3c, .85)), .05, 1.02, .5); // tábua
    // mesa de trás (onde os ajudantes cortam)
    add(new THREE.Mesh(new THREE.BoxGeometry(3.6, .88, .62), mat(0xd7dde2, .5)), -.6, .44, -2.35);
    add(new THREE.Mesh(new THREE.BoxGeometry(3.7, .04, .7), mat(0xbfc8d0, .28, .75)), -.6, .9, -2.35);
    for (const x of [-2.0, -1.25, -.5, .25]) add(new THREE.Mesh(new THREE.BoxGeometry(.55, .035, .36), mat(0x9c6b3c, .85)), x, .935, -2.28);
  }
  { // banquinho alto onde o tio fica sentado
    const b = new THREE.Group(); const metal = mat(0x6b7280, .35, .7);
    const assento = new THREE.Mesh(new THREE.CylinderGeometry(.22, .2, .07, 24), mat(0xb91c1c, .55)); assento.position.y = .8; b.add(assento);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .4; const p = new THREE.Mesh(new THREE.CylinderGeometry(.018, .022, .8, 8), metal); p.position.set(Math.cos(a) * .15, .4, Math.sin(a) * .15); p.rotation.set(Math.sin(a) * .1, 0, -Math.cos(a) * .1); b.add(p); }
    const aro = new THREE.Mesh(new THREE.TorusGeometry(.17, .012, 6, 20), metal); aro.rotation.x = Math.PI / 2; aro.position.y = .32; b.add(aro);
    add(b, 0, 0, -.3);
  }
  const caixa = (w, h, d, cor) => { const g = new THREE.Group(); const cx = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(cor, .6)); cx.position.y = h / 2; g.add(cx);
    const gelo = new THREE.Mesh(new THREE.BoxGeometry(w * .92, .04, d * .92), mat(0xf3fbff, .25, 0, { emissive: 0x223344 })); gelo.position.y = h - .02; g.add(gelo); return g; };
  const caixaFrente = caixa(.42, .22, .42, 0x1f6fd1); add(caixaFrente, -.55, 1.0, .62);
  const caixaFundo = caixa(.9, .42, .7, 0x1f6fd1); add(caixaFundo, -2.85, 0, -1.25);

  // ---------------- o peixe (corpo + rabo num desenho só; cor prateada com a barriga clara)
  const peixeG = (() => {
    const corpo = new THREE.SphereGeometry(1, 16, 10); corpo.scale(.2, .065, .085);
    const rabo = new THREE.ConeGeometry(.08, .14, 4); rabo.rotateZ(-Math.PI / 2); rabo.scale(1, 1, .28); rabo.translate(-.245, 0, 0);
    const bat = new THREE.ConeGeometry(.04, .07, 3); bat.scale(1, 1, .25); bat.translate(.02, .08, 0); // barbatana de cima
    const g = mergeGeometries([corpo.toNonIndexed(), rabo.toNonIndexed(), bat.toNonIndexed()]);
    // cor: costas azuis, barriga clara, listra dourada
    const p = g.attributes.position, cor = new Float32Array(p.count * 3), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); const k = THREE.MathUtils.clamp((y + .05) / .1, 0, 1);
      c.setRGB(.95, .93, .86).lerp(new THREE.Color(.12, .34, .55), Math.pow(k, .8)); if (x < -.17) c.setRGB(.2, .4, .6); if (Math.abs(y) < .012 && x > -.15) c.lerp(new THREE.Color(.95, .62, .25), .55); cor.set([c.r, c.g, c.b], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(cor, 3)); g.computeVertexNormals(); return g;
  })();
  const peixeM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .32, metalness: .35 });
  const olhoG = new THREE.SphereGeometry(.016, 8, 6), olhoM = new THREE.MeshBasicMaterial({ color: 0x111111 });
  function novoPeixe() {
    const g = new THREE.Group(); g.add(new THREE.Mesh(peixeG, peixeM));
    for (const s of [-1, 1]) { const o = new THREE.Mesh(olhoG, olhoM); o.position.set(.15, .018, s * .055); g.add(o); }
    g.scale.setScalar(.92 + Math.random() * .25); scene.add(g); return g;
  }
  const postaG = new THREE.CylinderGeometry(.06, .06, .05, 14); postaG.rotateZ(Math.PI / 2);
  const postaM = [new THREE.MeshStandardMaterial({ color: 0x8b9aa7, roughness: .4, metalness: .3 }), new THREE.MeshStandardMaterial({ color: 0xf2c6b4, roughness: .6 }), new THREE.MeshStandardMaterial({ color: 0xf2c6b4, roughness: .6 })];
  function novaPosta() { const m = new THREE.Mesh(postaG, postaM); m.scale.set(1, .75, 1); scene.add(m); return m; }
  // peixes deitados no gelo das caixas (enfeite)
  for (const [cx, n] of [[caixaFrente, 2], [caixaFundo, 6]]) for (let i = 0; i < n; i++) {
    const p = new THREE.Group(); p.add(new THREE.Mesh(peixeG, peixeM)); p.rotation.set(Math.PI / 2 * (i % 2 ? 1 : -1) * .15, (i * 1.3) % 3, Math.PI / 2 * 0); p.rotation.x = 0; p.rotation.z = 0;
    const cxH = cx === caixaFrente ? .26 : .42; p.position.set((i % 3 - 1) * .2, cxH + .04 + (i > 2 ? .05 : 0), (i % 2 - .5) * .18); p.rotation.y = (i % 2 ? .3 : -.2) + i * .4; if (cx === caixaFrente) { p.scale.setScalar(.75); p.position.x *= .5; p.position.z *= .6; }
    cx.add(p);
  }

  // ---------------- o balde transparente enorme: em cima da bancada, do lado da tábua, de frente pra câmera.
  // Cada peixe cortado aparece caindo lá dentro, com respingo e a água subindo (é o "ASMR" da fase).
  const BALDE = { x: .82, z: .6, y: 1.0, r: .42, h: .98 };
  const FUNDO_Y = BALDE.y + .03;
  { const vidro = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, transparent: true, opacity: .13, roughness: .05, metalness: 0, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1, clearcoatRoughness: .05 });
    const parede = new THREE.Mesh(new THREE.CylinderGeometry(BALDE.r, BALDE.r * .9, BALDE.h, 48, 1, true), vidro); parede.renderOrder = 5; add(parede, BALDE.x, BALDE.y + BALDE.h / 2, BALDE.z);
    const fundo = new THREE.Mesh(new THREE.CylinderGeometry(BALDE.r * .9, BALDE.r * .9, .03, 40), new THREE.MeshStandardMaterial({ color: 0xcfeeff, transparent: true, opacity: .55 })); add(fundo, BALDE.x, BALDE.y + .015, BALDE.z);
    const borda = new THREE.Mesh(new THREE.TorusGeometry(BALDE.r, .025, 10, 48), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .9, roughness: .2 })); borda.rotation.x = Math.PI / 2; add(borda, BALDE.x, BALDE.y + BALDE.h, BALDE.z);
    const alca = new THREE.Mesh(new THREE.TorusGeometry(BALDE.r * .98, .015, 8, 40, Math.PI), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .6 })); alca.rotation.y = Math.PI / 2 + .3; add(alca, BALDE.x, BALDE.y + BALDE.h, BALDE.z);
    // plaquinha na frente da bancada, embaixo do balde (não tampa os peixes)
    const et = tex(512, 140, (x, w, h) => { x.fillStyle = '#0b4f8a'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 26); x.fill(); x.fillStyle = '#fff'; x.font = '900 64px Arial Black, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BALDE DO TIO', w / 2, h / 2 + 4); });
    add(new THREE.Mesh(new THREE.PlaneGeometry(.5, .14), new THREE.MeshBasicMaterial({ map: et })), BALDE.x - .05, .82, 1.105);
  }
  // água azulada que sobe junto com os peixes
  const agua = new THREE.Mesh(new THREE.CylinderGeometry(BALDE.r * .96, BALDE.r * .88, 1, 40), new THREE.MeshStandardMaterial({ color: 0x4fb3ff, transparent: true, opacity: .2, roughness: .1, depthWrite: false }));
  agua.renderOrder = 4; agua.scale.y = .001; add(agua, BALDE.x, FUNDO_Y, BALDE.z);
  const MAXB = 500;
  const noBalde = new THREE.InstancedMesh(peixeG, peixeM, MAXB); noBalde.count = 0; noBalde.frustumCulled = false; grupo.add(noBalde);
  const CORES = [0xffffff, 0xff8a4c, 0xffc857, 0xff5d5d, 0x9be7ff, 0xffffff, 0xffa3c4, 0xb5f28a]; // peixes de várias cores, pra ver bem enchendo
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _cor = new THREE.Color();
  const POR_CAMADA = 13, ALT_CAMADA = .0235;
  const alturaDe = (n) => Math.min(BALDE.h - .06, .03 + Math.ceil(n / POR_CAMADA) * ALT_CAMADA);
  function poeNoBalde(i) {
    const camada = Math.floor(i / POR_CAMADA), a = i * 2.39996 + camada * .9, r = Math.min(BALDE.r * .55, .03 + ((i * 7) % 5) * .055);
    _p.set(BALDE.x + Math.cos(a) * r, FUNDO_Y + .03 + camada * ALT_CAMADA + ((i * 13) % 5) * .004, BALDE.z + Math.sin(a) * r);
    _e.set((i % 3 - 1) * .3, a * 1.7, (i % 2 ? .25 : -.25)); _q.setFromEuler(_e); _s.setScalar(.42 + ((i * 31) % 10) * .01);
    noBalde.setMatrixAt(i, _m.compose(_p, _q, _s));
    noBalde.setColorAt(i, _cor.setHex(CORES[(i * 5) % CORES.length]));
  }
  // cada peixe cortado = um peixe a mais no balde (a altura acompanha a meta do dia)
  function enche(n) {
    const quer = Math.min(MAXB, Math.round(n * Math.min(1.2, (MAXB * .92) / Math.max(1, J.metaE))));
    while (noBalde.count < quer) { poeNoBalde(noBalde.count); noBalde.count++; }
    if (quer < noBalde.count) noBalde.count = quer;
    noBalde.instanceMatrix.needsUpdate = true; if (noBalde.instanceColor) noBalde.instanceColor.needsUpdate = true;
    agua.userData.alvo = noBalde.count ? alturaDe(noBalde.count) + .02 : .001;
  }
  // respingo quando o peixe cai
  const gotaG = new THREE.SphereGeometry(.018, 6, 4), gotaM = new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: .85 });
  const gotas = [];
  function respingo(onde) {
    for (let k = 0; k < 9; k++) { const g = new THREE.Mesh(gotaG, gotaM); g.position.copy(onde); const a = Math.random() * Math.PI * 2, v = .6 + Math.random() * .9;
      gotas.push({ g, v: new THREE.Vector3(Math.cos(a) * v * .6, 1.2 + Math.random() * 1.1, Math.sin(a) * v * .6), t: 0 }); scene.add(g); }
  }
  const bocaBalde = (out = new THREE.Vector3()) => L(BALDE.x, FUNDO_Y + alturaDe(noBalde.count + 1) + .04, BALDE.z, out);

  // ---------------- o cutelo (faca de peixe) na mão do tio
  const cutelo = (() => { const g = new THREE.Group();
    const cabo = new THREE.Mesh(new THREE.CylinderGeometry(.02, .022, .12, 10), mat(0x3d2714, .8)); cabo.position.y = .02; g.add(cabo);
    const lam = new THREE.Mesh(new THREE.BoxGeometry(.13, .16, .008), mat(0xd9dee3, .22, .9)); lam.position.set(-.04, .15, 0); g.add(lam);
    g.visible = false; scene.add(g); return g; })();
  const cuteloAj = []; // os ajudantes também usam um
  function cuteloNovo() { const c = cutelo.clone(); c.visible = true; scene.add(c); return c; }
  const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _mb = new THREE.Matrix4();
  function seguraCutelo(c, mao, ante, lado) { // cabo na mão, lâmina na direção do antebraço -> mão
    mao.getWorldPosition(_p); ante.getWorldPosition(_y); _y.subVectors(_p, _y).normalize();
    _z.copy(lado).addScaledVector(_y, -lado.dot(_y)).normalize(); _x.crossVectors(_y, _z).normalize(); _z.crossVectors(_x, _y);
    _mb.makeBasis(_x, _y, _z); c.quaternion.setFromRotationMatrix(_mb); c.position.copy(_p).addScaledVector(_y, .05);
  }

  // ---------------- ossos do tio
  const os = {};
  tio.obj.traverse(o => { if (!o.isBone) return; const n = o.name.replace(/^mixamorig:?/, ''); if (!os[n]) os[n] = o; });
  const braco = (lado, alvo, fora) => ikBraco([os[lado + 'Arm'], os[lado + 'ForeArm'], os[lado + 'Hand']], alvo, fora);
  const DIR = new THREE.Vector3(-1, 0, 0), ESQ = new THREE.Vector3(1, 0, 0); // o tio olha pra +z: a direita dele é -x

  // ---------------- sons
  const somTac = () => { ruido(.09, 900, 300, .55, 1.6); const a = ctxSom(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.setValueAtTime(180, a.currentTime); o.frequency.exponentialRampToValueAtTime(60, a.currentTime + .08); g.gain.setValueAtTime(.16, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .1); o.connect(g); g.connect(saida()); o.start(); o.stop(a.currentTime + .12); };
  const somPlof = () => { ruido(.28, 1600, 300, .4, .9); const a = ctxSom(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(420, a.currentTime); o.frequency.exponentialRampToValueAtTime(140, a.currentTime + .18); g.gain.setValueAtTime(.14, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .22); o.connect(g); g.connect(saida()); o.start(); o.stop(a.currentTime + .25); };

  // ---------------- o peixe na tábua
  const TABUA = () => L(0, 1.075, .5);
  function proximoPeixe() {
    if (M.peixe || J.fim) return;
    const p = novoPeixe(); M.peixe = p; M.golpes = 0;
    M.chega = { t: 0, de: L(-.55, 1.28, .62), para: TABUA() };
    p.position.copy(M.chega.de); p.rotation.set(0, 0, 0);
  }
  function golpe() { // uma facada
    if (!M.peixe || M.golpe || M.chega || J.fim || performance.now() < M.prox || J.tchauAte > performance.now()) return;
    M.golpe = { t: 0, bateu: false };
  }
  function cortou() { // terceira facada: o peixe cortado voa pro balde
    const p = M.peixe; M.peixe = null;
    const juntos = [p, ...M.postas]; M.postas = [];
    juntos.forEach((o, i) => M.voos.push({ o, de: o.position.clone(), para: bocaBalde().add(_p.set((Math.random() - .5) * .25, 0, (Math.random() - .5) * .25)), t: -i * .05, dur: .5, h: .55, gira: true, conta: i === 0 ? 1 : 0 }));
    M.prox = performance.now() + 120;
    setTimeout(proximoPeixe, 260);
  }
  function chegouNoBalde(n) {
    if (!n) return;
    J.entregas = Math.min(J.metaE, J.entregas + n); enche(J.entregas); somPlof(); placar();
    if (J.entregas % 10 === 0) guarda();
    if (J.entregas >= J.metaE && !J.fim) fimEntregas();
  }

  // ---------------- entra / sai
  function entra() {
    M.ativo = true; grupo.visible = true; luz.visible = true; cutelo.visible = true;
    tio.pos.copy(L(0, 0, -.22)); tio.yaw = 0; tio.yawAlvo = 0;
    anim('pose_sentado_homem', .2);
    enche(J.entregas);
    for (const v of M.voos) scene.remove(v.o); M.voos = [];
    if (M.peixe) { scene.remove(M.peixe); M.peixe = null; } for (const o of M.postas) scene.remove(o); M.postas = []; M.golpe = null; M.chega = null;
    proximoPeixe(); placar();
  }
  function sai() {
    M.ativo = false; grupo.visible = false; luz.visible = false; cutelo.visible = false;
    if (M.peixe) { scene.remove(M.peixe); M.peixe = null; } for (const o of M.postas) scene.remove(o); M.postas = [];
    for (const v of M.voos) scene.remove(v.o); M.voos = []; M.golpe = null; M.chega = null;
  }

  // ---------------- todo quadro (chamado no lugar do "andar" do tio)
  function mover(dt, ent) {
    tio.pos.copy(L(0, 0, -.22)); tio.yaw = 0; tio.yawAlvo = 0;
    if (J.fim) return;
    // sentado no banquinho: conversando com o chat ele gesticula; calado, fica pronto pra cortar
    if (tio.falando && !M.golpe) { if (!M.gesto) M.gesto = Math.random() < .5 ? 'sentado_conversando' : 'sentado_conversando_2'; anim(M.gesto, .35); }
    else { M.gesto = null; anim('pose_sentado_homem', .3); }
    if (ent.acao) golpe();
    // no piloto automático ele para de cortar enquanto conversa (o chat é a graça)
    if (ent.piloto && !tio.falando && performance.now() > M.piloto) { golpe(); M.piloto = performance.now() + 330; }
  }
  const _alvo = new THREE.Vector3(), _ombro = new THREE.Vector3();
  C.anima((dt) => {
    if (!M.ativo) return true;
    const agora = performance.now();
    // peixe chegando da caixa pra tábua
    if (M.chega && M.peixe) {
      M.chega.t += dt / .3; const k = Math.min(1, M.chega.t);
      M.peixe.position.lerpVectors(M.chega.de, M.chega.para, k); M.peixe.position.y += Math.sin(k * Math.PI) * .12;
      if (k >= 1) M.chega = null;
    }
    // facada
    let mao = null;
    if (M.golpe) {
      const g = M.golpe; g.t += dt;
      const off = [-.13, -.02, .09][Math.min(2, M.golpes)];
      const cima = L(off - .1, 1.6, .32), baixo = L(off, 1.1, .5);
      if (g.t < .09) mao = cima.clone().lerp(L(-.25, 1.25, .35), 1 - g.t / .09);
      else if (g.t < .16) mao = cima.clone().lerp(baixo, (g.t - .09) / .07);
      else mao = baixo;
      if (g.t >= .16 && !g.bateu) {
        g.bateu = true; somTac(); M.golpes++;
        if (M.peixe) {
          if (M.golpes < 3) { const po = novaPosta(); po.position.copy(TABUA()).add(_p.set(-.14 + M.postas.length * .02, -.02, .13 + M.postas.length * .02)); M.postas.push(po); M.peixe.scale.x *= .8; M.peixe.position.x += .03; }
          else cortou();
        }
      }
      if (g.t > .24) M.golpe = null;
    }
    // sentado no banquinho: o quadril fica na altura do assento
    if (os.Hips) { tio.obj.updateMatrixWorld(true); const hy = os.Hips.getWorldPosition(_p).y; tio.obj.position.y += (B.y + .9) - hy; tio.obj.updateMatrixWorld(true); }
    // braço direito: tchau, facada, ou descansando com o cutelo em cima da tábua (falando: a animação gesticula sozinha)
    const tchau = J.tchauAte > agora;
    const gesticula = tio.falando && !mao && !tchau;
    if (tchau) { os.RightArm.getWorldPosition(_ombro); _alvo.copy(_ombro).add(_p.set(-.32 + Math.sin(agora / 110) * .13, .45, .12)); braco('Right', _alvo, DIR); }
    else if (mao) braco('Right', mao, DIR);
    else if (gesticula) { /* gestos da animação sentado_conversando */ }
    else braco('Right', L(-.22, 1.2, .42), DIR);
    // mão esquerda segurando o peixe na tábua
    if (!gesticula) { if (M.peixe && !M.chega) braco('Left', L(.2, 1.1, .52), ESQ); else braco('Left', L(.26, 1.12, .4), ESQ); }
    if (os.RightHand && os.RightForeArm) { cutelo.visible = !tchau; seguraCutelo(cutelo, os.RightHand, os.RightForeArm, DIR); }
    // peixes voando pro balde
    for (let i = M.voos.length - 1; i >= 0; i--) {
      const v = M.voos[i]; v.t += dt / v.dur; if (v.t < 0) continue; const k = Math.min(1, v.t);
      v.o.position.lerpVectors(v.de, v.para, k); v.o.position.y += Math.sin(k * Math.PI) * v.h;
      if (v.gira) v.o.rotation.z += dt * 9;
      if (k >= 1) { scene.remove(v.o); M.voos.splice(i, 1); if (v.conta) { chegouNoBalde(v.conta); respingo(v.para); } if (v.fim) v.fim(); }
    }
    for (let i = gotas.length - 1; i >= 0; i--) { const d = gotas[i]; d.t += dt; d.v.y -= 6 * dt; d.g.position.addScaledVector(d.v, dt); if (d.t > .5) { scene.remove(d.g); gotas.splice(i, 1); } }
    { const a = agua.userData.alvo || .001; agua.scale.y += (a - agua.scale.y) * Math.min(1, dt * 4); agua.position.y = FUNDO_Y + agua.scale.y / 2; }
    return true;
  });

  // ---------------- presente: na peixaria quem trabalha são os ajudantes (ajudantes.js)
  function presente() { return false; }

  // ---------------- câmera: de frente pra bancada, pertinho do tio
  function camera(cp, cl) {
    if (J.fim) { L(.25, 2.0, 3.3, cp); L(.25, 1.2, 0, cl); return [cp, cl]; }
    L(.5, 2.0, 3.05, cp); L(.5, 1.3, -.4, cl);
    return [cp, cl];
  }

  // ---------------- o que os ajudantes precisam saber pra trabalhar aqui
  const rotaAjudante = {
    fase: 'moto',
    chao: () => B.y,
    inicio: (i) => L(-4.4, 0, -1.6 - (i % 3) * .35),
    pega: (i) => L(-2.85 + ((i % 3) - 1) * .3, 0, -.6), yawPega: Math.PI,
    origem: () => L(-2.85, .5, -1.25),
    objeto: () => novoPeixe(),
    corta: (i) => ({ pos: L([-2.0, -1.25, -.5, .25][i % 4], 0, -1.6 - Math.floor(i / 4) % 2 * .5), yaw: Math.PI, tabua: L([-2.0, -1.25, -.5, .25][i % 4], .99, -2.26) }),
    joga: (i) => L(.75 + (i % 3) * .3, 0, -.45 - (i % 2) * .3), yawJoga: 0,
    alvo: () => bocaBalde(),
    chegou: (n) => { chegouNoBalde(n); respingo(bocaBalde()); },
    volta: (i) => L(2.4, 0, -1.9 - (i % 3) * .3),
    sai: (i) => L(4.6, 0, -1.6 - (i % 3) * .4),
    cutelo: () => cuteloNovo(),
    tiraCutelo: (c) => scene.remove(c),
    restam: () => Math.max(0, J.metaE - J.entregas - (J.voandoP || 0)),
    reserva: (n) => { J.voandoP = (J.voandoP || 0) + n; }, libera: (n) => { J.voandoP = Math.max(0, (J.voandoP || 0) - n); },
    por: 1, escalaRotulo: .62,
  };

  return { M, pip() { }, entra, sai, mover, camera, presente, rotaAjudante, seguraCutelo, somTac, POR_CAIXA: 1 };
}
