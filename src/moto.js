// =====================================================================
// FASE 2 do modo jogo: o Tio entrega jornal de casa em casa na mobilete velha.
// W acelera · S freia · A/D desvia · ESPAÇO joga o jornal na caixa de correio marcada.
// =====================================================================
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

export function criaMoto(C, T) {
  const { scene, tio, nodePos, ctxSom, saida, batida } = C;
  const { J, anim, pop, aviso, placar, ruido, guarda } = T;

  // ---------------- a rua das entregas (corre no eixo Z, atravessa o bairro inteiro)
  const RX = nodePos(3);
  const RZ0 = nodePos(0) + 6, RZ1 = nodePos(4) - 6;
  const FAIXA = 2.1;                 // até onde a moto vai pros lados (os carros estacionados ficam fora)
  const XCAIXA = 4.9;                // caixas de correio na beira da calçada, dos dois lados
  const VMAX = 9, VTURBO = 12;
  const ehEsquina = (z) => { for (let i = 0; i <= 4; i++) if (Math.abs(z - nodePos(i)) < 13) return true; return false; };

  const M = { ativo: false, pos: new THREE.Vector3(RX + 1.2, 0, RZ0 + 10), dir: 1, v: 0, x: 0, inclina: 0, estado: 'anda', t: 0,
    volta: 0, alvos: [], obst: [], jornais: [], fumaca: [], ultObst: 0, ultAlvo: 0, cdJogo: 0, joga: null, derrapa: 0, cachorro: null, desceu: false };

  // ---------------- a mobilete (montada aqui: frente = +z, chão = 0)
  const moto = new THREE.Group(); moto.visible = false; scene.add(moto);
  const corpo = new THREE.Group(); moto.add(corpo);
  const mat = (c, r = .5, m = .1) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const vermelho = mat(0xb3242a, .35, .2), preto = mat(0x1c1c1c, .8), cromo = mat(0xc9c9c9, .25, .7), couro = mat(0x5a3a22, .7), cinza = mat(0x4a4a4a, .6, .3), madeira = mat(0x9a6b3c, .85);
  const caixa = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); corpo.add(o); return o; };
  const cil = (r, h, m, x, y, z, rx = 0, rz = 0) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 12), m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); corpo.add(o); return o; };
  const rodas = [];
  for (const z of [.62, -.62]) {
    const g = new THREE.Group(); g.position.set(0, .3, z); corpo.add(g);
    const pneu = new THREE.Mesh(new THREE.TorusGeometry(.26, .05, 8, 22), preto); pneu.rotation.y = Math.PI / 2; g.add(pneu);
    for (let k = 0; k < 3; k++) { const raio = new THREE.Mesh(new THREE.BoxGeometry(.015, .48, .015), cromo); raio.rotation.x = k * Math.PI / 3; g.add(raio); }
    const cubo = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .12, 10), cromo); cubo.rotation.z = Math.PI / 2; g.add(cubo);
    rodas.push(g);
    const para = new THREE.Mesh(new THREE.CylinderGeometry(.31, .31, .12, 14, 1, true, 0, Math.PI * .9), vermelho); para.rotation.z = Math.PI / 2; para.rotation.x = z > 0 ? -.2 : .5; para.position.set(0, .3, z); corpo.add(para);
  }
  caixa(.09, .09, 1.05, vermelho, 0, .55, .05).rotation.x = -.18;     // quadro
  caixa(.24, .22, .3, cinza, 0, .36, .02);                              // motor
  caixa(.22, .16, .36, vermelho, 0, .76, .3).rotation.x = -.12;         // tanque
  caixa(.27, .09, .52, couro, 0, .73, -.17);                            // banco
  cil(.022, .66, cromo, .06, .66, .56, -.33); cil(.022, .66, cromo, -.06, .66, .56, -.33); // garfo
  cil(.02, .72, cromo, 0, 1.0, .5, 0, Math.PI / 2);                     // guidão
  for (const s of [-1, 1]) cil(.03, .12, preto, s * .36, 1.0, .5, 0, Math.PI / 2); // manoplas
  { const f = new THREE.Mesh(new THREE.SphereGeometry(.085, 12, 8), cromo); f.position.set(0, .87, .66); corpo.add(f);
    const v = new THREE.Mesh(new THREE.CircleGeometry(.07, 12), new THREE.MeshBasicMaterial({ color: 0xfff3c4 })); v.position.set(0, .87, .745); corpo.add(v); }
  cil(.035, .75, cromo, .16, .3, -.25, Math.PI / 2 - .1);               // escapamento
  caixa(.5, .05, .42, cinza, 0, .86, -.62);                             // bagageiro
  caixa(.46, .26, .4, madeira, 0, 1.02, -.62);                          // caixote de feira com os jornais
  const geoRolo = new THREE.CylinderGeometry(.055, .055, .34, 10);
  const texRolo = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#ece6d6'; x.fillRect(0, 0, 128, 64); x.fillStyle = '#555'; for (let i = 6; i < 64; i += 7) x.fillRect(0, i, 128, 2); x.fillStyle = '#c0392b'; x.fillRect(58, 0, 10, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const matRolo = new THREE.MeshStandardMaterial({ map: texRolo, roughness: .8 });
  const rolosCaixote = [];
  for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(geoRolo, matRolo); r.rotation.z = Math.PI / 2; r.position.set(0, 1.13 + (i % 2) * .02, -.78 + i * .065); corpo.add(r); rolosCaixote.push(r); }
  const SAIDA_ESC = new THREE.Vector3(.16, .2, -.62);
  const GUIDAO = [new THREE.Vector3(-.34, 1.0, .5), new THREE.Vector3(.34, 1.0, .5)]; // esquerda (+x é a esquerda do tio? não: +x local é a esquerda de quem olha pra frente em +z)

  // ---------------- fumaça preta do escapamento
  const matFum = new THREE.MeshBasicMaterial({ color: 0x2a2a2a, transparent: true, opacity: .5, depthWrite: false });
  const geoFum = new THREE.SphereGeometry(.12, 8, 6);
  for (let i = 0; i < 28; i++) { const m = new THREE.Mesh(geoFum, matFum.clone()); m.visible = false; scene.add(m); M.fumaca.push({ m, t: 9 }); }
  let iFum = 0, tFum = 0;
  const _w = new THREE.Vector3();
  function soltaFumaca(forte) {
    const f = M.fumaca[iFum++ % M.fumaca.length]; moto.localToWorld(_w.copy(SAIDA_ESC));
    f.m.position.copy(_w); f.t = 0; f.vida = forte ? 1.6 : 1.1; f.m.visible = true; f.m.scale.setScalar(forte ? 1.3 : .8); f.forte = forte;
  }

  // ---------------- caixas de correio (as casas que esperam o jornal)
  const geoPoste = new THREE.BoxGeometry(.08, 1.0, .08), geoCx = new THREE.BoxGeometry(.32, .26, .46), geoBand = new THREE.BoxGeometry(.03, .16, .1);
  const matCx = mat(0x2f4f7f, .45, .4), matBand = mat(0xd62828, .5), matPoste = mat(0x6b4a2b, .9);
  const geoAnel = new THREE.RingGeometry(1.05, 1.35, 32);
  function novoAlvo(z, lado) {
    const g = new THREE.Group(); g.position.set(RX + lado * XCAIXA, .16, z); g.scale.setScalar(1.35); scene.add(g);
    const p = new THREE.Mesh(geoPoste, matPoste); p.position.y = .5; g.add(p);
    const cx = new THREE.Mesh(geoCx, matCx); cx.position.y = 1.08; g.add(cx);
    const b = new THREE.Mesh(geoBand, matBand); b.position.set(lado * -.18, 1.2, .1); g.add(b);
    const anel = new THREE.Mesh(geoAnel, new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false }));
    anel.rotation.x = -Math.PI / 2; anel.position.y = .03; g.add(anel);
    const seta = new THREE.Mesh(new THREE.ConeGeometry(.32, .65, 4), new THREE.MeshBasicMaterial({ color: 0xffd23f })); seta.rotation.x = Math.PI; seta.position.y = 2.3; g.add(seta);
    const a = { g, z, lado, x: RX + lado * XCAIXA, anel, seta, band: b, feito: false, t: 0 };
    M.alvos.push(a); return a;
  }
  function tiraAlvo(a) { scene.remove(a.g); a.g.traverse(o => { if (o.material && o.material !== matCx && o.material !== matBand && o.material !== matPoste) o.material.dispose && o.material.dispose(); }); }

  // ---------------- obstáculos: buraco, poça, lata de lixo, cachorro
  const geoBur = new THREE.CircleGeometry(.75, 20), matBur = new THREE.MeshBasicMaterial({ color: 0x15120f, transparent: true, opacity: .92, depthWrite: false });
  const matPoca = new THREE.MeshStandardMaterial({ color: 0x4f6f8f, roughness: .05, metalness: .4, transparent: true, opacity: .75, depthWrite: false });
  const geoLata = new THREE.CylinderGeometry(.3, .27, .82, 14), matLata = mat(0x8c939a, .4, .6), geoTampa = new THREE.CylinderGeometry(.33, .33, .06, 14);
  function novoObst(tipo, z, x) {
    let o;
    if (tipo === 'buraco') { o = new THREE.Mesh(geoBur, matBur); o.rotation.x = -Math.PI / 2; o.scale.set(1, 1.35, 1); o.position.set(x, .015, z); }
    else if (tipo === 'poca') { o = new THREE.Mesh(geoBur, matPoca); o.rotation.x = -Math.PI / 2; o.scale.set(1.5, 2.2, 1); o.position.set(x, .012, z); }
    else { o = new THREE.Group(); const l = new THREE.Mesh(geoLata, matLata); l.position.y = .41; o.add(l); const tp = new THREE.Mesh(geoTampa, matLata); tp.position.y = .84; o.add(tp); o.position.set(x, 0, z); }
    scene.add(o);
    const r = { tipo, o, x, z, raio: tipo === 'poca' ? 1.1 : tipo === 'buraco' ? .75 : .45, bateu: false, voa: null };
    M.obst.push(r); return r;
  }
  // cachorro (modelo da biblioteca)
  let cachorroBase = null, cachorroClips = null;
  new GLTFLoader().load('models/jogo/cachorro.glb', (g) => { cachorroBase = g.scene; cachorroClips = g.animations; }, undefined, () => { });
  function soltaCachorro() {
    if (!cachorroBase || M.cachorro) return false;
    const m = SkeletonUtils.clone(cachorroBase); m.traverse(o => { if (o.isMesh) { o.frustumCulled = false; } });
    const box = new THREE.Box3().setFromObject(m); const h = box.max.y - box.min.y; m.scale.setScalar(.62 / Math.max(.01, h));
    const g = new THREE.Group(); g.add(m); scene.add(g);
    const mixer = new THREE.AnimationMixer(m);
    const clip = (n) => cachorroClips.find(c => c.name === n) || cachorroClips[0];
    const corre = mixer.clipAction(clip('galopando')); corre.play();
    const lado = Math.random() < .5 ? -1 : 1;
    g.position.set(RX + lado * 6.5, .16, M.pos.z + M.dir * 16); // sai do quintal lá na frente e corre atrás da moto
    M.cachorro = { g, mixer, corre, t: 0, lado, latido: 0, vai: false };
    pop('🐕 au au!', '#fcd34d');
    return true;
  }
  function latido() {
    const a = ctxSom(); if (!a) return; const t0 = a.currentTime;
    for (let k = 0; k < 2; k++) { const o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter(); o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 2;
      o.frequency.setValueAtTime(520, t0 + k * .18); o.frequency.exponentialRampToValueAtTime(300, t0 + k * .18 + .1);
      g.gain.setValueAtTime(0, t0 + k * .18); g.gain.linearRampToValueAtTime(.18, t0 + k * .18 + .01); g.gain.exponentialRampToValueAtTime(.001, t0 + k * .18 + .12);
      o.connect(f); f.connect(g); g.connect(saida()); o.start(t0 + k * .18); o.stop(t0 + k * .18 + .14); }
  }

  // ---------------- motor (pô-pô-pô) e vidro quebrando
  let motor = null;
  function ligaMotor() {
    const a = ctxSom(); if (!a || motor) return;
    const o = a.createOscillator(); o.type = 'sawtooth'; const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
    const am = a.createGain(); am.gain.value = .5; const lfo = a.createOscillator(); lfo.type = 'square'; const lg = a.createGain(); lg.gain.value = .45; lfo.connect(lg); lg.connect(am.gain);
    const vol = a.createGain(); vol.gain.value = 0; o.connect(lp); lp.connect(am); am.connect(vol); vol.connect(saida()); o.start(); lfo.start();
    motor = { o, lfo, vol, a };
  }
  function desligaMotor() { if (!motor) return; try { motor.vol.gain.setTargetAtTime(0, motor.a.currentTime, .05); const m = motor; setTimeout(() => { try { m.o.stop(); m.lfo.stop(); } catch { } }, 300); } catch { } motor = null; }
  function somMotor() {
    if (!motor) return; const a = motor.a, k = M.v / VMAX;
    motor.o.frequency.setTargetAtTime(48 + k * 70, a.currentTime, .08);
    motor.lfo.frequency.setTargetAtTime(7 + k * 14, a.currentTime, .08);
    motor.vol.gain.setTargetAtTime(M.estado === 'anda' || M.estado === 'volta' ? .045 + k * .035 : 0, a.currentTime, .1);
  }
  function somVidro() {
    ruido(.5, 6000, 3000, .45, .6);
    const a = ctxSom(); if (!a) return; for (let k = 0; k < 5; k++) { const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = 2500 + Math.random() * 3000; const t = a.currentTime + k * .04 + Math.random() * .05; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g); g.connect(saida()); o.start(t); o.stop(t + .3); }
  }
  const somAcerto = () => { const a = ctxSom(); if (!a) return; [784, 1175].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o.frequency.value = f; const t = a.currentTime + i * .09; g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g); g.connect(saida()); o.start(t); o.stop(t + .32); }); };

  // ---------------- braços no guidão (IK de dois ossos)
  const os = {};
  const QUERO = ['Hips', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand'];
  tio.obj.traverse(o => { if (!o.isBone) return; const n = o.name.replace(/^mixamorig:?/, ''); if (QUERO.includes(n) && !os[n]) os[n] = o; });
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _d = new THREE.Vector3(), _e = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
  function mira(osso, filho, alvo) { // gira o osso pra o filho apontar pro alvo
    osso.getWorldPosition(_a); filho.getWorldPosition(_b);
    const atual = _b.sub(_a).normalize(), quer = _c.copy(alvo).sub(_a).normalize();
    _q1.setFromUnitVectors(atual, quer); osso.getWorldQuaternion(_q2); _q2.premultiply(_q1);
    osso.parent.getWorldQuaternion(_q1); osso.quaternion.copy(_q1.invert().multiply(_q2)); osso.updateMatrixWorld(true);
  }
  function braco(lado, alvo, polo) { // lado: 'Left' | 'Right'
    const o1 = os[lado + 'Arm'], o2 = os[lado + 'ForeArm'], o3 = os[lado + 'Hand']; if (!o1 || !o2 || !o3) return;
    const S = o1.getWorldPosition(new THREE.Vector3()), E = o2.getWorldPosition(new THREE.Vector3()), H = o3.getWorldPosition(new THREE.Vector3());
    const a = S.distanceTo(E), b = E.distanceTo(H);
    const eixo = _d.copy(alvo).sub(S); let c = eixo.length(); c = Math.min(c, (a + b) * .995); eixo.normalize();
    const x = (a * a - b * b + c * c) / (2 * c), h = Math.sqrt(Math.max(0, a * a - x * x));
    const p = _e.copy(polo).sub(S); p.addScaledVector(eixo, -p.dot(eixo)).normalize();
    const cot = S.clone().addScaledVector(eixo, x).addScaledVector(p, h);
    mira(o1, o2, cot); mira(o2, o3, alvo);
  }

  // ---------------- entra e sai da fase
  function entra() {
    M.ativo = true; moto.visible = true;
    M.dir = 1; M.v = 0; M.x = 1.0; M.pos.set(RX + 1.0, 0, RZ0 + 14); M.estado = 'anda'; M.t = 0; M.desceu = false;
    for (const a of M.alvos) tiraAlvo(a); M.alvos = []; for (const o of M.obst) scene.remove(o.o); M.obst = [];
    M.ultObst = M.pos.z; M.ultAlvo = M.pos.z;
    tio.pos.copy(M.pos); tio.yaw = 0; tio.yawAlvo = 0;
    anim('pose_sentado_homem', .01, 1);
    ligaMotor(); placar();
  }
  function sai() {
    M.ativo = false; moto.visible = false; desligaMotor(); tio.cenaLivre = false;
    for (const a of M.alvos) tiraAlvo(a); M.alvos = []; for (const o of M.obst) scene.remove(o.o); M.obst = [];
    for (const j of M.jornais) scene.remove(j.o); M.jornais = [];
    if (M.cachorro) { scene.remove(M.cachorro.g); M.cachorro = null; }
    tio.obj.rotation.z = 0;
  }

  // ---------------- arremesso do jornal
  const G = 9.8, TV = .78; // tempo de voo
  function jogaJornal(alvoForcado, auto) {
    if (M.estado !== 'anda' || (!auto && M.cdJogo > 0)) return;
    M.cdJogo = .55;
    // escolhe a caixa: a mais perto na frente (onde o jornal vai cair andando junto com a moto)
    let alvo = alvoForcado || null;
    if (!alvo) { let melhor = 1e9; for (const a of M.alvos) { if (a.feito) continue; const dz = (a.z - M.pos.z) * M.dir; if (dz > -3 && dz < 22 && dz < melhor) { melhor = dz; alvo = a; } } }
    const lado = alvo ? alvo.lado : (Math.random() < .5 ? 1 : -1);
    const de = new THREE.Vector3(M.pos.x + lado * .35, 1.35, M.pos.z);
    // sem caixa por perto: o jornal vai direto na janela de alguém
    const xFim = alvo ? alvo.x : RX + lado * 9.85, yFim = alvo ? .3 : 1.9;
    const t = TV, vx = (xFim - de.x) / t, vz = auto && alvo ? (alvo.z - de.z) / t : M.v * M.dir, vy = (yFim - de.y + .5 * G * t * t) / t;
    const o = new THREE.Mesh(geoRolo, matRolo); o.position.copy(de); scene.add(o);
    M.jornais.push({ o, v: new THREE.Vector3(vx, vy, vz), t: 0, dur: t, alvo, janela: !alvo, lado, auto });
    M.joga = { t: 0, lado }; // o braço faz o movimento
    ruido(.25, 600, 1800, .3, 1.2);
    const r = rolosCaixote[(J.entregas + M.jornais.length) % rolosCaixote.length]; if (r) { r.visible = false; setTimeout(() => { r.visible = true; }, 900); }
  }
  function caiuJornal(j) {
    const p = j.o.position;
    if (j.janela) {
      somVidro(); pop('💥 vidraça!', '#fca5a5'); M.vidros = (M.vidros || 0) + 1;
      setTimeout(() => scene.remove(j.o), 600); return;
    }
    // acertou a caixa de correio?
    if (j.alvo && (j.auto || j.quem != null)) { if (!j.alvo.feito) entregou(j.alvo, j.quem); scene.remove(j.o); return; } // presente e piloto: vai certinho
    let acertou = null;
    for (const a of M.alvos) if (!a.feito && Math.abs(a.z - p.z) < 2.3 && Math.abs(a.x - p.x) < 1.8) { acertou = a; break; }
    if (acertou) { entregou(acertou, j.quem); scene.remove(j.o); }
    else { pop('😬 errou', '#e5e7eb'); setTimeout(() => scene.remove(j.o), 2500); }
  }
  function entregou(a, quem) {
    a.feito = true; a.t = 0; a.band.rotation.x = Math.PI / 2; a.band.position.y = 1.1;
    J.entregas++; somAcerto(); placar(); guarda();
    pop('📰 ' + (quem ? '+1 ' + quem : 'entregue!'), '#fde68a');
    if (J.entregas >= J.metaE && !J.fim) T.fimEntregas();
  }

  // ---------------- queda (buraco, lata, cachorro): o tio voa da moto, cai de cara e levanta
  function cai(motivo) {
    if (M.estado !== 'anda') return;
    M.estado = 'queda'; M.t = 0; M.vQueda = Math.max(3, M.v); M.v = 0; M.motoQueda = true;
    batida(); anim('caindo_de_cara', .08, 1.35);
    pop(motivo === 'cachorro' ? '🐕 mordeu!' : motivo === 'lata' ? '🗑️ pou!' : '🕳️ buraco!', '#fca5a5');
  }

  // ---------------- piloto automático da moto
  function pilotoMoto() {
    const out = { acel: 1, freia: 0, lat: 0, joga: null };
    // desvia dos obstáculos na faixa
    let alvoX = 0;
    for (const o of M.obst) { const dz = (o.z - M.pos.z) * M.dir; if (dz > 0 && dz < 14 && Math.abs(o.x - M.pos.x) < o.raio + .9 && o.tipo !== 'poca') { alvoX = o.x - RX > 0 ? -1.6 : 1.6; break; } }
    const dx = (RX + alvoX) - M.pos.x; out.lat = Math.abs(dx) > .2 ? Math.sign(dx) : 0;
    // jornal na hora certa
    for (const a of M.alvos) { if (a.feito || a.mirado) continue; const dz = (a.z - M.pos.z) * M.dir; if (dz > 0 && Math.abs(dz - M.v * TV) < 1.2) { a.mirado = true; out.joga = a; break; } }
    if (M.cachorro && !M.cachorro.vai) out.acel = 1;
    return out;
  }

  // ---------------- todo quadro em que o tio está livre (estado 'andar')
  const _f = new THREE.Vector3();
  function mover(dt, ent) {
    if (!M.ativo) return;
    M.t += dt; M.cdJogo -= dt; tio.cenaLivre = true;
    const agora = performance.now();
    // presente de cena (garça, patrão...): ele encosta a moto e desce pra cena acontecer
    if (M.esperaCena) {
      M.v = Math.max(0, M.v - 12 * dt);
      if (M.v === 0 && !M.desceu) desce();
    }
    if (M.desceu) { // a pé, do lado da moto parada
      anim('parado', .25, 1);
      if (!M.esperaCena && M.t > 1) sobe();
      return;
    }
    let acel = 0, freia = 0, lat = 0;
    if (ent.piloto) { const p = pilotoMoto(); acel = p.acel; lat = p.lat; if (p.joga) jogaJornal(p.joga, true); }
    else { acel = ent.w; freia = ent.s; lat = ent.a - ent.d; } // A vai pra esquerda da tela
    if (ent.acao) jogaJornal(null, false);
    if (M.estado === 'anda') {
      const vmax = agora < J.boost ? VTURBO : VMAX;
      if (freia) M.v = Math.max(0, M.v - 11 * dt);
      else if (acel) M.v = Math.min(vmax, M.v + (agora < J.boost ? 8 : 4.5) * dt);
      else M.v = Math.max(0, M.v - 2.2 * dt);
      if (M.v > vmax) M.v = Math.max(vmax, M.v - 6 * dt);
      if (M.derrapa > 0) { M.derrapa -= dt; lat += Math.sin(M.t * 18) * .9; }
      // a esquerda da tela depende do sentido: indo pra +z, a esquerda é +x
      M.x = Math.max(-FAIXA, Math.min(FAIXA, M.x + lat * M.dir * 3.6 * dt * Math.min(1, .35 + M.v / 6)));
      M.pos.z += M.dir * M.v * dt; M.pos.x = RX + M.x;
      M.inclina += ((-lat * .28 * Math.min(1, M.v / 5)) - M.inclina) * Math.min(1, dt * 6);
      // fim da rua: faz a volta
      if ((M.dir > 0 && M.pos.z > RZ1) || (M.dir < 0 && M.pos.z < RZ0)) { M.estado = 'volta'; M.t = 0; M.yaw0 = M.dir > 0 ? 0 : Math.PI; }
      // obstáculos
      for (const o of M.obst) {
        if (o.bateu) continue;
        const dz = Math.abs(o.z - M.pos.z), dx = Math.abs(o.x - M.pos.x);
        if (dz < o.raio + .55 && dx < o.raio + .3) {
          o.bateu = true;
          if (o.tipo === 'poca') { M.derrapa = 1.1; M.v *= .65; ruido(.4, 900, 400, .35, .7); pop('💦 escorregou', '#93c5fd'); }
          else if (o.tipo === 'buraco') { if (M.v > 3.5) cai('buraco'); else { M.v *= .4; batida(); } }
          else { o.voa = { v: new THREE.Vector3((Math.random() - .5) * 3, 4, M.dir * M.v * .8), r: 0 }; if (M.v > 2.5) cai('lata'); else batida(); }
        }
      }
      // fumaça
      if ((tFum -= dt) <= 0) { tFum = agora < J.boost ? .05 : M.v > .5 ? .11 : .35; soltaFumaca(agora < J.boost); }
    } else if (M.estado === 'volta') { // dá a volta no fim da rua
      const k = Math.min(1, M.t / 1.4); M.v = 0;
      tio.yaw = M.yaw0 + Math.PI * k; tio.yawAlvo = tio.yaw;
      if (k >= 1) { M.dir *= -1; M.estado = 'anda'; M.t = 0; M.pos.z = Math.max(RZ0 + .5, Math.min(RZ1 - .5, M.pos.z)); }
    } else if (M.estado === 'queda') {
      if (M.t < .7) { M.pos.z += M.dir * M.vQueda * .55 * dt; }
      if (M.t > 1.7 && M.passo !== 2) { M.passo = 2; anim('levantando_do_chao', .2, 2.5); }
      if (M.t > 5.1) { M.estado = 'anda'; M.passo = 0; M.t = 0; anim('pose_sentado_homem', .25, 1); }
    }
    if (M.estado === 'anda') { anim('pose_sentado_homem', .25, 1); tio.yaw = M.dir > 0 ? -M.inclina * .4 : Math.PI - M.inclina * .4; }
    tio.pos.copy(M.pos);
    criaCoisas();
    somMotor();
  }
  function desce() { M.desceu = true; M.t = 0; desligaMotor(); tio.pos.set(RX + (M.dir > 0 ? -1 : 1) * 4.6, .16, M.pos.z); tio.yaw = M.dir > 0 ? 0 : Math.PI; }
  function sobe() { M.desceu = false; M.estado = 'anda'; M.t = 0; M.v = 0; tio.pos.copy(M.pos); ligaMotor(); anim('pose_sentado_homem', .2, 1); }

  // cria caixas de correio e obstáculos na frente (e tira os que ficaram pra trás)
  function criaCoisas() {
    const z = M.pos.z, d = M.dir;
    const naRua = (zz) => zz > RZ0 + 4 && zz < RZ1 - 4;
    const ativos = M.alvos.filter(a => !a.feito && (a.z - z) * d > -4).length;
    if (ativos < 3 && (J.entregas + ativos) < J.metaE + 2) {
      let zz = Math.max((M.ultAlvo - z) * d, 8) + 8 + Math.random() * 12; zz = z + d * zz;
      for (let k = 0; k < 6 && ehEsquina(zz); k++) zz += d * 6;
      if (naRua(zz) && !ehEsquina(zz)) { novoAlvo(zz, Math.random() < .5 ? -1 : 1); M.ultAlvo = zz; }
      else if (!naRua(zz)) M.ultAlvo = z; // perto do fim da rua: espera a volta
    }
    if ((z - M.ultObst) * d > 17 + Math.random() * 10) {
      const zz = z + d * (26 + Math.random() * 10);
      if (naRua(zz)) {
        const r = Math.random(), tipo = r < .42 ? 'buraco' : r < .72 ? 'poca' : 'lata';
        const x = RX + (Math.random() * 2 - 1) * (FAIXA - .3);
        novoObst(tipo, zz, x);
        if (Math.random() < .12 && !M.cachorro) soltaCachorro();
      }
      M.ultObst = z;
    }
    // limpa o que ficou pra trás
    for (let i = M.alvos.length - 1; i >= 0; i--) { const a = M.alvos[i]; if ((a.z - z) * d < -18 || (a.feito && a.t > 2.5)) { tiraAlvo(a); M.alvos.splice(i, 1); } }
    for (let i = M.obst.length - 1; i >= 0; i--) { const o = M.obst[i]; if ((o.z - z) * d < -20 || Math.abs(o.z - z) > 70) { scene.remove(o.o); M.obst.splice(i, 1); } }
  }

  // ---------------- todo quadro, depois do esqueleto: moto, tio sentado, braços, jornais voando, fumaça, cachorro
  C.anima((dt) => {
    if (!M.ativo) return true;
    const agora = performance.now();
    // a moto
    const montado = tio.estado === 'andar' && !M.desceu && M.estado !== 'queda';
    if (M.estado === 'queda') {
      const k = Math.min(1, M.t / .45); moto.rotation.set(0, M.dir > 0 ? 0 : Math.PI, (M.dir > 0 ? 1 : -1) * 1.35 * k);
      if (M.t < 1.2) moto.position.z += M.dir * Math.max(0, 1 - M.t / 1.2) * M.vQueda * .6 * dt;
      if (M.motoQueda) { M.motoQueda = false; moto.position.set(M.pos.x, 0, M.pos.z - M.dir * .2); }
    } else if (M.desceu || tio.estado !== 'andar') {
      moto.position.set(M.pos.x, 0, M.pos.z); moto.rotation.set(0, M.dir > 0 ? 0 : Math.PI, .12);
    } else {
      moto.position.set(M.pos.x, 0, M.pos.z); moto.rotation.set(0, tio.yaw, M.inclina);
    }
    for (const r of rodas) r.rotation.x += M.v * dt / .3;
    // o tio sentado no banco (quadril em cima do banco)
    if (montado) {
      moto.updateMatrixWorld(true);
      tio.obj.position.set(M.pos.x, 0, M.pos.z).addScaledVector(_f.set(Math.sin(tio.yaw), 0, Math.cos(tio.yaw)), -.1);
      tio.obj.rotation.set(0, tio.yaw, 0); tio.obj.rotateZ(M.inclina * .9);
      tio.obj.updateMatrixWorld(true);
      if (os.Hips) { const hy = os.Hips.getWorldPosition(_a).y; tio.obj.position.y += .80 - hy; tio.obj.updateMatrixWorld(true); }
      // mãos no guidão (e a do lado do arremesso faz o movimento)
      const cab = _c; // guidão no mundo
      for (const [i, lado] of [[0, 'Right'], [1, 'Left']]) { // GUIDAO[0] = -x local = direita do tio
        const alvo = moto.localToWorld(GUIDAO[i].clone());
        if (M.joga && ((M.joga.lado < 0) === (M.dir > 0 ? lado === 'Right' : lado === 'Left'))) {
          const k = M.joga.t; const sh = os[lado + 'Arm'] ? os[lado + 'Arm'].getWorldPosition(new THREE.Vector3()) : alvo;
          const fora = new THREE.Vector3(M.joga.lado * .7, .15, .1 * M.dir).add(sh);
          const tras = new THREE.Vector3(M.joga.lado * .25, .45, -.25 * M.dir).add(sh);
          if (k < .14) alvo.lerp(tras, k / .14); else if (k < .32) alvo.copy(tras).lerp(fora, (k - .14) / .18); else alvo.copy(fora).lerp(alvo, Math.min(1, (k - .32) / .3));
        }
        const polo = moto.localToWorld(new THREE.Vector3(i === 0 ? -.7 : .7, .5, -.3));
        braco(lado, alvo, polo);
      }
      if (M.joga && (M.joga.t += dt) > .7) M.joga = null;
    } else if (M.estado === 'queda' && tio.estado === 'andar') {
      tio.obj.position.set(tio.pos.x, 0, tio.pos.z); tio.obj.rotation.set(0, tio.yaw, 0);
    }
    // jornais voando
    for (let i = M.jornais.length - 1; i >= 0; i--) {
      const j = M.jornais[i]; j.t += dt;
      if (j.t >= j.dur) { M.jornais.splice(i, 1); caiuJornal(j); continue; }
      j.o.position.addScaledVector(j.v, dt); j.v.y -= G * dt; j.o.rotation.x += dt * 12; j.o.rotation.y += dt * 3;
    }
    // caixas de correio: anel pisca, seta balança
    for (const a of M.alvos) { a.t += dt; if (!a.feito) { a.anel.material.opacity = .45 + .4 * Math.sin(a.t * 6); a.seta.position.y = 2.3 + Math.sin(a.t * 4) * .15; a.seta.rotation.y += dt * 2; } else { a.seta.visible = false; a.anel.material.color.set(0x4ade80); a.anel.material.opacity = Math.max(0, .8 - a.t * .4); } }
    // latas voando
    for (const o of M.obst) if (o.voa) { o.o.position.addScaledVector(o.voa.v, dt); o.voa.v.y -= G * dt; o.o.rotation.x += dt * 8; if (o.o.position.y < 0) { o.o.position.y = 0; o.voa.v.set(0, 0, 0); o.voa = null; o.o.rotation.set(Math.PI / 2, 0, 0); o.o.position.y = .3; } }
    // fumaça
    for (const f of M.fumaca) { if (f.t > 8) continue; f.t += dt; const k = f.t / f.vida; if (k >= 1) { f.m.visible = false; f.t = 9; continue; } f.m.position.y += dt * .5; f.m.position.z -= M.dir * dt * .4; f.m.scale.setScalar((f.forte ? 1.3 : .8) + k * 2.2); f.m.material.opacity = (f.forte ? .65 : .45) * (1 - k); }
    // cachorro correndo atrás
    const cc = M.cachorro;
    if (cc) {
      cc.t += dt; cc.mixer.update(dt);
      const alvo = cc.vai ? _b.set(RX + cc.lado * 9, 0, cc.g.position.z + M.dir * 4) : _b.set(M.pos.x + cc.lado * .5, 0, M.pos.z - M.dir * .9);
      const dx = alvo.x - cc.g.position.x, dz = alvo.z - cc.g.position.z, d = Math.hypot(dx, dz);
      const vel = cc.vai ? 7 : Math.min(9.5, Math.max(6.5, M.v + 1.5));
      if (d > .1) { cc.g.position.x += dx / d * Math.min(d, vel * dt); cc.g.position.z += dz / d * Math.min(d, vel * dt); cc.g.rotation.y = Math.atan2(dx, dz); }
      if ((cc.latido -= dt) <= 0) { cc.latido = .7 + Math.random() * .6; if (!cc.vai) latido(); }
      if (!cc.vai && d < 1.0 && M.v < 5 && M.estado === 'anda' && montado) { cai('cachorro'); cc.vai = true; cc.t = 0; }
      if (!cc.vai && cc.t > 8) { cc.vai = true; cc.t = 0; pop('🐕 desistiu', '#e5e7eb'); }
      if (cc.vai && cc.t > 3) { scene.remove(cc.g); M.cachorro = null; }
    }
    return true;
  });

  // ---------------- presentes nessa fase
  function presente(f) {
    if (!M.ativo) return false;
    if (f.evento) { M.esperaCena = performance.now(); return true; } // encosta a moto e desce
    const nome = (f.nome || '').slice(0, 16), g = String(f.gift || '');
    if (/^gg$/i.test(g.trim())) { // atrapalha: buraco na frente ou cachorro
      if (!soltaCachorro()) { novoObst('buraco', M.pos.z + M.dir * 12, M.pos.x); pop('🕳️ ' + nome, '#fca5a5'); }
      return true;
    }
    if (J.fim) return true;
    const faltam = Math.max(0, J.metaE - J.entregas); if (!faltam) return true;
    const n = Math.max(1, Math.min(faltam, Number(f.valor) || Number(f.qtd) || 1));
    // o jornal sai voando sozinho da moto e cai certinho na caixa (cria caixas na frente se precisar)
    let feitos = 0;
    for (let i = 0; i < Math.min(n, 6); i++) {
      setTimeout(() => {
        if (!M.ativo) return;
        let a = M.alvos.find(x => !x.feito && !x.mirado && (x.z - M.pos.z) * M.dir > 2);
        if (!a) { let zz = M.pos.z + M.dir * (10 + i * 3); if (ehEsquina(zz)) zz += M.dir * 14; a = novoAlvo(zz, i % 2 ? 1 : -1); }
        a.mirado = true;
        const de = new THREE.Vector3(M.pos.x, 1.4, M.pos.z), t = 1.1;
        const o = new THREE.Mesh(geoRolo, matRolo); o.position.copy(de); scene.add(o);
        M.jornais.push({ o, v: new THREE.Vector3((a.x - de.x) / t, (.3 - de.y + .5 * G * t * t) / t, (a.z - de.z) / t), t: 0, dur: t, alvo: a, janela: false, quem: nome || '' });
      }, i * 250);
      feitos++;
    }
    if (n > feitos) setTimeout(() => { for (let k = feitos; k < n && J.entregas < J.metaE; k++) { J.entregas++; } placar(); guarda(); if (J.entregas >= J.metaE && !J.fim) T.fimEntregas(); }, feitos * 250 + 1300);
    return true;
  }
  // quando a cena acabar, ele volta pra moto
  let viuEvento = false;
  setInterval(() => {
    if (!M.ativo || !M.esperaCena) return;
    if (!viuEvento && performance.now() - M.esperaCena > 40e3) { M.esperaCena = false; return; } // a cena não veio
    if (tio.estado === 'evento') viuEvento = true;
    else if (viuEvento && tio.estado === 'andar') { viuEvento = false; M.esperaCena = false; M.t = 0; }
  }, 300);

  function camera(cp, cl) {
    const d = M.dir, sobre = M.estado === 'volta' ? 0 : 1;
    if (M.desceu) { cp.set(tio.pos.x - d * 1.5, 2.4, tio.pos.z + d * 5.5); cl.set(tio.pos.x, 1.2, tio.pos.z); return [cp, cl]; }
    if (M.estado === 'queda') { // vira pra frente e mostra o tombo
      cp.set(M.pos.x - d * 2.2, 2.6, M.pos.z + d * 5.5); cl.set(M.pos.x, .6, M.pos.z); return [cp, cl];
    }
    cp.set(M.pos.x + d * .8 * sobre, 4.6, M.pos.z - d * 7.4);
    cl.set(M.pos.x + d * .2, .9, M.pos.z + d * 9);
    return [cp, cl];
  }

  return { M, entra, sai, mover, camera, presente, soltaCachorro, jogaJornal: () => jogaJornal(null, false), RX };
}
