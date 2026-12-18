// =====================================================================
// FASE 2 do modo jogo: o Tio entrega jornal pela cidade inteira na mobilete velha (estilo GTA).
// W acelera · S freia/ré · A/D vira · ESPAÇO joga o jornal na caixa de correio mais perto.
// =====================================================================
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

export function criaMoto(C, T) {
  const { scene, tio, nodePos, ctxSom, saida, batida } = C;
  const { J, anim, pop, aviso, placar, ruido, guarda, rotulos } = T;

  // ---------------- o bairro: ruas em grade (5 no sentido X, 5 no sentido Z). A moto anda só no asfalto.
  const NOS = [0, 1, 2, 3, 4].map(nodePos), LO = NOS[0], HI = NOS[4];
  const PISTA = 3.5;             // meia largura do asfalto onde a moto pode andar
  const CALC = 4.9;              // caixas de correio na beira da calçada
  const VMAX = 10, VTURBO = 13, VRE = -3;
  const POR_CAIXA = 5;           // cada caixa de correio = 5 jornais entregues
  const ruaV = (x) => NOS.findIndex(n => Math.abs(x - n) < PISTA);  // está numa rua que corre em Z?
  const ruaH = (z) => NOS.findIndex(n => Math.abs(z - n) < PISTA);  // numa rua que corre em X?
  const FIM = 2.2; // as ruas terminam numa barreira (pista bloqueada) logo depois da última esquina
  const dentro = (v) => v > LO - FIM && v < HI + FIM;
  const pode = (x, z) => (ruaV(x) >= 0 && dentro(z)) || (ruaH(z) >= 0 && dentro(x));
  const ehEsquina1 = (v) => NOS.some(n => Math.abs(v - n) < 13);
  const M = { ativo: false, pos: new THREE.Vector3(NOS[3], 0, LO + 20), yaw: 0, v: 0, inclina: 0, estado: 'anda', t: 0,
    alvos: [], obst: [], jornais: [], fumaca: [], ultObst: new THREE.Vector3(), cdJogo: 0, joga: null, derrapa: 0, cachorro: null, desceu: false, rota: [], rotaAlvo: null };
  const frente = () => _fr.set(Math.sin(M.yaw), 0, Math.cos(M.yaw));
  const _fr = new THREE.Vector3();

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
  function novoAlvo(x, z, rotY, rua) {
    const g = new THREE.Group(); g.position.set(x, .16, z); g.rotation.y = rotY; g.scale.setScalar(1.35); scene.add(g); const lado = 1;
    const p = new THREE.Mesh(geoPoste, matPoste); p.position.y = .5; g.add(p);
    const cx = new THREE.Mesh(geoCx, matCx); cx.position.y = 1.08; g.add(cx);
    const b = new THREE.Mesh(geoBand, matBand); b.position.set(lado * -.18, 1.2, .1); g.add(b);
    const anel = new THREE.Mesh(geoAnel, new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false }));
    anel.rotation.x = -Math.PI / 2; anel.position.y = .03; g.add(anel);
    const seta = new THREE.Mesh(new THREE.ConeGeometry(.32, .65, 4), new THREE.MeshBasicMaterial({ color: 0xffd23f })); seta.rotation.x = Math.PI; seta.position.y = 2.3; g.add(seta);
    const a = { g, z, x, rua, anel, seta, band: b, feito: false, t: 0 };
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
  // cachorros: cada rosa na fase da moto solta um (corre 15 s atrás do tio; se alcançar, derruba). No máximo 14 na tela; o resto espera a vez
  M.caes = []; M.filaCaes = [];
  const MAX_CAES = 14;
  function soltaCachorro(quem, dur = 9, foto = '', calado = false) {
    if (!cachorroBase) return false;
    if (M.caes.length >= MAX_CAES) { M.filaCaes.push({ quem, dur, foto }); return true; }
    const m = SkeletonUtils.clone(cachorroBase); m.traverse(o => { if (o.isMesh) { o.frustumCulled = false; } });
    const box = new THREE.Box3().setFromObject(m); const h = box.max.y - box.min.y; m.scale.setScalar(.62 / Math.max(.01, h));
    const g = new THREE.Group(); g.add(m); scene.add(g);
    const mixer = new THREE.AnimationMixer(m);
    const clip = (n) => cachorroClips.find(c => c.name === n) || cachorroClips[0];
    const corre = mixer.clipAction(clip('galopando')); corre.play();
    const lado = Math.random() < .5 ? -1 : 1;
    const f = frente(); g.position.set(M.pos.x + f.x * 16 + f.z * lado * 5, .16, M.pos.z + f.z * 16 - f.x * lado * 5); // sai de um quintal lá na frente e corre atrás da moto
    mixer.timeScale = .9 + Math.random() * .3;
    const cc = { g, mixer, corre, t: -Math.random() * .6, lado, latido: Math.random() * .8, vai: false, dur, vel: 8.2 + Math.random() * 3.3, quem: quem || '', sp: null };
    if (quem && rotulos) { cc.sp = rotulos.pega(quem, foto); cc.sp.scale.multiplyScalar(1.15); scene.add(cc.sp); } // nome e foto de quem soltou, em cima do cachorro
    M.caes.push(cc);
    if (M.caes.length === 1 || Math.random() < .25) setTimeout(() => { if (!cc.vai && C.grito) C.grito('cachorro'); }, 1800);
    if (!calado) pop('🐕 ' + (quem ? quem : 'au au!'), '#fcd34d');
    return true;
  }
  function tiraCao(cc) { scene.remove(cc.g); if (cc.sp) { rotulos.solta(cc.quem, cc.sp); cc.sp = null; } }
  // quando o tio fala (ou grita), motor e latidos abaixam pra voz ficar bem por cima
  const baixa = () => (tio.falando || window.__gritando > performance.now()) ? .3 : 1;
  function latido() {
    const a = ctxSom(); if (!a) return; const t0 = a.currentTime;
    for (let k = 0; k < 2; k++) { const o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter(); o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 2;
      o.frequency.setValueAtTime(520, t0 + k * .18); o.frequency.exponentialRampToValueAtTime(300, t0 + k * .18 + .1);
      g.gain.setValueAtTime(0, t0 + k * .18); g.gain.linearRampToValueAtTime(.42 * baixa(), t0 + k * .18 + .01); g.gain.exponentialRampToValueAtTime(.001, t0 + k * .18 + .12);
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
    if (!motor) return; const a = motor.a, k = Math.abs(M.v) / VMAX;
    motor.o.frequency.setTargetAtTime(48 + k * 70, a.currentTime, .08);
    motor.lfo.frequency.setTargetAtTime(7 + k * 14, a.currentTime, .08);
    motor.vol.gain.setTargetAtTime(M.estado === 'anda' ? (.045 + Math.abs(k) * .035) * baixa() : 0, a.currentTime, .1);
  }
  function somVidro() {
    ruido(.5, 6000, 3000, .45, .6);
    const a = ctxSom(); if (!a) return; for (let k = 0; k < 5; k++) { const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = 2500 + Math.random() * 3000; const t = a.currentTime + k * .04 + Math.random() * .05; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g); g.connect(saida()); o.start(t); o.stop(t + .3); }
  }
  const somAcerto = () => { const a = ctxSom(); if (!a) return; [784, 1175].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o.frequency.value = f; const t = a.currentTime + i * .09; g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g); g.connect(saida()); o.start(t); o.stop(t + .32); }); };

  // ---------------- braços no guidão (IK de dois ossos)
  const os = {};
  const QUERO = ['Head', 'Hips', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand'];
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


  // ---------------- barreiras no fim das ruas: "PISTA BLOQUEADA"
  const barreiras = new THREE.Group(); barreiras.visible = false; scene.add(barreiras);
  { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d');
    for (let i = -2; i < 20; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#d62828'; x.beginPath(); x.moveTo(i * 40, 0); x.lineTo(i * 40 + 40, 0); x.lineTo(i * 40 + 10, 128); x.lineTo(i * 40 - 30, 128); x.fill(); }
    x.fillStyle = 'rgba(255,214,63,.96)'; x.fillRect(70, 30, 372, 68); x.strokeStyle = '#111'; x.lineWidth = 5; x.strokeRect(70, 30, 372, 68);
    x.fillStyle = '#111'; x.font = '900 44px Arial Black, Arial'; x.textAlign = 'center'; x.fillText('PISTA BLOQUEADA', 256, 80);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const placaG = new THREE.PlaneGeometry(7.6, 1.2), placaM = new THREE.MeshStandardMaterial({ map: tex, roughness: .6, side: THREE.DoubleSide });
    const posteG = new THREE.BoxGeometry(.12, 1.7, .12), posteM = mat(0x333333, .6);
    const coneG = new THREE.ConeGeometry(.28, .7, 12), coneM = mat(0xff6a00, .5);
    const poe = (x, z, rot) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; barreiras.add(g);
      const pl = new THREE.Mesh(placaG, placaM); pl.position.y = 1.15; g.add(pl);
      for (const s of [-1, 1]) { const p = new THREE.Mesh(posteG, posteM); p.position.set(s * 3.5, .85, 0); g.add(p); }
      for (const s of [-2.6, -.9, .9, 2.6]) { const co = new THREE.Mesh(coneG, coneM); co.position.set(s, .35, .8); g.add(co); }
    };
    for (const n of NOS) { poe(n, LO - FIM - .6, 0); poe(n, HI + FIM + .6, Math.PI); poe(LO - FIM - .6, n, Math.PI / 2); poe(HI + FIM + .6, n, -Math.PI / 2); }
  }

  // ---------------- entra e sai da fase
  function entra() {
    M.ativo = true; moto.visible = true;
    M.v = 0; M.yaw = 0; M.pos.set(NOS[3] + 1.2, 0, LO + 22); M.estado = 'anda'; M.t = 0; M.desceu = false;
    for (const a of M.alvos) tiraAlvo(a); M.alvos = []; for (const o of M.obst) scene.remove(o.o); M.obst = [];
    M.ultObst.copy(M.pos); M.rota = []; M.rotaAlvo = null;
    tio.pos.copy(M.pos); tio.yaw = 0; tio.yawAlvo = 0;
    anim('pose_sentado_homem', .01, 1);
    seta.visible = true; barreiras.visible = true; ligaMotor(); placar();
  }
  function sai() {
    M.ativo = false; moto.visible = false; seta.visible = false; barreiras.visible = false; desligaMotor(); tio.cenaLivre = false;
    for (const a of M.alvos) tiraAlvo(a); M.alvos = []; for (const o of M.obst) scene.remove(o.o); M.obst = [];
    for (const j of M.jornais) scene.remove(j.o); M.jornais = [];
    for (const cc of M.caes) tiraCao(cc); M.caes = []; M.filaCaes = [];
    tio.obj.rotation.z = 0;
  }

  // ---------------- seta amarela em cima da moto apontando a caixa de correio mais perto
  const seta = new THREE.Group(); seta.visible = false; scene.add(seta);
  { const forma = new THREE.Shape(); forma.moveTo(0, .55); forma.lineTo(.38, 0); forma.lineTo(.14, 0); forma.lineTo(.14, -.45); forma.lineTo(-.14, -.45); forma.lineTo(-.14, 0); forma.lineTo(-.38, 0); forma.closePath();
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: .08, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: 0xffd23f }));
    m.rotation.x = Math.PI / 2 - .45; m.position.y = 0; seta.add(m);
    const borda = new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: .05, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: 0x3b2a00 })); borda.rotation.x = Math.PI / 2 - .45; borda.scale.setScalar(1.18); borda.position.set(0, -.03, -.02); seta.add(borda); seta.scale.setScalar(1.3); }
  const maisPerto = () => { let m = null, md = 1e9; for (const a of M.alvos) { if (a.feito || a.extra) continue; const d = Math.hypot(a.x - M.pos.x, a.z - M.pos.z); if (d < md) { md = d; m = a; } } return m; };

  // ---------------- arremesso do jornal: vai na caixa mais perto (até 11 m); longe disso cai no chão
  const G = 9.8;
  function jogaJornal(alvoForcado, auto) {
    if (M.estado !== 'anda' || (!auto && M.cdJogo > 0)) return;
    M.cdJogo = .5;
    let alvo = alvoForcado || null;
    if (!alvo) { const a = maisPerto(); if (a && Math.hypot(a.x - M.pos.x, a.z - M.pos.z) < 11) alvo = a; }
    const f = frente(), dir = _a.set(f.z, 0, -f.x); // direita do tio
    let px, pz, lado;
    if (alvo) { px = alvo.x; pz = alvo.z; lado = ((alvo.x - M.pos.x) * dir.x + (alvo.z - M.pos.z) * dir.z) > 0 ? 1 : -1; }
    else { lado = 1; px = M.pos.x + dir.x * 5 + f.x * M.v * .7; pz = M.pos.z + dir.z * 5 + f.z * M.v * .7; }
    const de = new THREE.Vector3(M.pos.x + dir.x * lado * .35, 1.35, M.pos.z + dir.z * lado * .35), t = .7;
    const o = new THREE.Mesh(geoRolo, matRolo); o.position.copy(de); scene.add(o);
    M.jornais.push({ o, v: new THREE.Vector3((px - de.x) / t, (.3 - de.y + .5 * G * t * t) / t, (pz - de.z) / t), t: 0, dur: t, alvo, auto: true, quem: null });
    M.joga = { t: 0, lado };
    ruido(.25, 600, 1800, .3, 1.2);
    const r = rolosCaixote[(M.jornais.length + Math.floor(M.t)) % rolosCaixote.length]; if (r) { r.visible = false; setTimeout(() => { r.visible = true; }, 900); }
  }
  function caiuJornal(j) {
    if (j.alvo) { if (!j.alvo.feito) entregou(j.alvo, j.quem, j.n); else if (j.n) { somaJornais(j.n, j.quem); } scene.remove(j.o); return; }
    pop('😬 errou', '#e5e7eb'); setTimeout(() => scene.remove(j.o), 2500);
  }
  function somaJornais(n, quem) {
    J.entregas = Math.min(J.metaE, J.entregas + n); placar(); guarda();
    if (J.entregas >= J.metaE && !J.fim) T.fimEntregas();
  }
  function entregou(a, quem, n) {
    a.feito = true; a.t = 0; a.band.rotation.x = Math.PI / 2; a.band.position.y = 1.1;
    somAcerto(); somaJornais(n || POR_CAIXA, quem);
    if (!quem) pop('📰 +' + (n || POR_CAIXA), '#fde68a');
  }

  // ---------------- queda (buraco, lata, cachorro): o tio voa da moto, cai de cara e levanta
  function cai(motivo) {
    if (M.estado !== 'anda') return;
    M.estado = 'queda'; M.t = 0; M.vQueda = Math.max(3, M.v); M.v = 0; M.motoQueda = true;
    batida(); anim('caindo_de_cara', .08, 1.35);
    if (C.grito) setTimeout(() => C.grito(motivo === 'cachorro' ? 'mordida' : 'queda'), 500);
    pop(motivo === 'cachorro' ? '🐕 mordeu!' : motivo === 'lata' ? '🗑️ pou!' : motivo === 'parede' ? '💥 bateu!' : '🕳️ buraco!', '#fca5a5');
  }


  // ---------------- piloto automático: vai pelas ruas (em L) até a caixa mais perto e joga o jornal
  function rotaAte(a) { M.rota = caminho(a); M.rotaAlvo = a; }
  function caminho(a) {
    // ponto no asfalto em frente da caixa
    const fim = a.rua.tipo === 'v' ? new THREE.Vector3(NOS[a.rua.i] + Math.sign(a.x - NOS[a.rua.i]) * 2, 0, a.z) : new THREE.Vector3(a.x, 0, NOS[a.rua.i] + Math.sign(a.z - NOS[a.rua.i]) * 2);
    const pts = [];
    const iv = ruaV(M.pos.x), ih = ruaH(M.pos.z);
    const noMais = (v) => { let b = 0; for (let k = 1; k < 5; k++) if (Math.abs(v - NOS[k]) < Math.abs(v - NOS[b])) b = k; return b; };
    if (a.rua.tipo === 'v') {
      if (iv === a.rua.i) { pts.push(fim); }
      else {
        const j = ih >= 0 ? ih : noMais(M.pos.z);
        if (ih < 0) pts.push(new THREE.Vector3(M.pos.x, 0, NOS[j]));  // vai até a esquina
        pts.push(new THREE.Vector3(NOS[a.rua.i], 0, NOS[j]));          // anda na rua de lado
        pts.push(fim);
      }
    } else {
      if (ih === a.rua.i) { pts.push(fim); }
      else {
        const i = iv >= 0 ? iv : noMais(M.pos.x);
        if (iv < 0) pts.push(new THREE.Vector3(NOS[i], 0, M.pos.z));
        pts.push(new THREE.Vector3(NOS[i], 0, NOS[a.rua.i]));
        pts.push(fim);
      }
    }
    return pts;
  }
  function pilotoMoto() {
    const out = { acel: 1, freia: 0, vira: 0 };
    const a = maisPerto(); if (!a) return { acel: 0, freia: 1, vira: 0 };
    if (M.rotaAlvo !== a || !M.rota.length) rotaAte(a);
    if (Math.hypot(a.x - M.pos.x, a.z - M.pos.z) < 8.5 && !a.mirado) { a.mirado = true; jogaJornal(a, true); }
    let p = M.rota[0];
    if (p && Math.hypot(p.x - M.pos.x, p.z - M.pos.z) < 2.8) { M.rota.shift(); p = M.rota[0]; }
    if (!p) { out.acel = 0; out.freia = 1; return out; }
    // desvia de obstáculo na frente
    const f = frente(); let alvoX = p.x, alvoZ = p.z;
    for (const o of M.obst) { if (o.tipo === 'poca') continue; const dx = o.x - M.pos.x, dz = o.z - M.pos.z, ad = dx * f.x + dz * f.z, la = dx * f.z - dz * f.x; if (ad > 0 && ad < 11 && Math.abs(la) < o.raio + 1) { alvoX = M.pos.x + f.x * 8 - f.z * (la > 0 ? 1.8 : -1.8) * -1; alvoZ = M.pos.z + f.z * 8 + f.x * (la > 0 ? 1.8 : -1.8) * -1; break; } }
    const quer = Math.atan2(alvoX - M.pos.x, alvoZ - M.pos.z); let d = quer - M.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    out.vira = Math.max(-1, Math.min(1, d * 2.2));
    if (Math.abs(d) > .9 && M.v > 4) { out.acel = 0; out.freia = 1; }
    else if (Math.abs(d) > .5) out.acel = M.v < 4.5 ? 1 : 0;
    return out;
  }

  // ---------------- todo quadro em que o tio está livre (estado 'andar')
  const _f = new THREE.Vector3();
  function mover(dt, ent) {
    if (!M.ativo) return;
    M.t += dt; M.cdJogo -= dt; tio.cenaLivre = true;
    const agora = performance.now();
    if (M.esperaCena) { M.v = Math.max(0, M.v - 12 * dt); if (M.v === 0 && !M.desceu) desce(); }
    if (M.desceu) { anim('parado', .25, 1); if (!M.esperaCena && M.t > 1) sobe(); return; }
    let acel = 0, freia = 0, vira = 0;
    if (ent.piloto) { const p = pilotoMoto(); acel = p.acel; freia = p.freia; vira = p.vira; }
    else { acel = ent.w; freia = ent.s; vira = ent.a - ent.d; } // A vira pra esquerda
    if (ent.acao) jogaJornal(null, false);
    if (M.estado === 'anda') {
      const vmax = agora < J.boost ? VTURBO : VMAX;
      if (acel) M.v = Math.min(vmax, M.v + (M.v < 0 ? 9 : agora < J.boost ? 8 : 5) * dt);
      else if (freia) M.v = M.v > 0 ? Math.max(0, M.v - 12 * dt) : Math.max(VRE, M.v - 3 * dt);
      else M.v = M.v > 0 ? Math.max(0, M.v - 2.4 * dt) : Math.min(0, M.v + 3 * dt);
      if (M.v > vmax) M.v = Math.max(vmax, M.v - 6 * dt);
      if (M.derrapa > 0) { M.derrapa -= dt; vira += Math.sin(M.t * 18) * .9; }
      // vira (mais devagar quando está quase parado) e ajuda a ficar reto na rua
      const giro = 2.0 * Math.min(1, .3 + Math.abs(M.v) / 5) * Math.sign(M.v || 1);
      M.yaw += vira * giro * dt;
      if (!vira && Math.abs(M.v) > 2) { const reto = Math.round(M.yaw / (Math.PI / 2)) * (Math.PI / 2); const d = reto - M.yaw; if (Math.abs(d) < .45) M.yaw += d * Math.min(1, dt * 3); }
      // anda: só no asfalto (encostou na calçada, raspa e perde velocidade)
      const f = frente(), nx = M.pos.x + f.x * M.v * dt, nz = M.pos.z + f.z * M.v * dt;
      if (pode(nx, nz)) { M.pos.x = nx; M.pos.z = nz; }
      else {
        if (M.v > 7.5 && !pode(nx, M.pos.z) && !pode(M.pos.x, nz)) cai('parede');
        else if (pode(nx, M.pos.z)) { M.pos.x = nx; M.v *= Math.pow(.25, dt); }
        else if (pode(M.pos.x, nz)) { M.pos.z = nz; M.v *= Math.pow(.25, dt); }
        else M.v = 0;
      }
      M.inclina += ((-vira * .3 * Math.min(1, Math.abs(M.v) / 5)) - M.inclina) * Math.min(1, dt * 6);
      // obstáculos
      for (const o of M.obst) {
        if (o.bateu) continue;
        if (Math.hypot(o.x - M.pos.x, o.z - M.pos.z) < o.raio + .55) {
          o.bateu = true;
          if (o.tipo === 'poca') { M.derrapa = 1.1; M.v *= .65; ruido(.4, 900, 400, .35, .7); pop('💦 escorregou', '#93c5fd'); }
          else if (o.tipo === 'buraco') { if (M.v > 3.5) cai('buraco'); else { M.v *= .4; batida(); } }
          else { o.voa = { v: new THREE.Vector3(f.x * M.v * .8 + (Math.random() - .5) * 3, 4, f.z * M.v * .8), r: 0 }; if (M.v > 2.5) cai('lata'); else batida(); }
        }
      }
      if ((tFum -= dt) <= 0) { tFum = agora < J.boost ? .05 : Math.abs(M.v) > .5 ? .11 : .35; soltaFumaca(agora < J.boost); }
    } else if (M.estado === 'queda') {
      const f = frente();
      if (M.t < .7) { const nx = M.pos.x + f.x * M.vQueda * .55 * dt, nz = M.pos.z + f.z * M.vQueda * .55 * dt; if (pode(nx, nz)) { M.pos.x = nx; M.pos.z = nz; } }
      if (M.t > 1.7 && M.passo !== 2) { M.passo = 2; anim('levantando_do_chao', .2, 2.5); }
      if (M.t > 5.1) { M.estado = 'anda'; M.passo = 0; M.t = 0; anim('pose_sentado_homem', .25, 1); }
    }
    if (M.estado === 'anda') { anim('pose_sentado_homem', .25, 1); tio.yaw = M.yaw - M.inclina * .3; tio.yawAlvo = tio.yaw; }
    tio.pos.copy(M.pos);
    criaCoisas();
    somMotor();
  }
  function desce() { M.desceu = true; M.t = 0; desligaMotor(); const f = frente(); let x = M.pos.x + f.z * 4.6, z = M.pos.z - f.x * 4.6; tio.pos.set(x, .16, z); tio.yaw = M.yaw; }
  function sobe() { M.desceu = false; M.estado = 'anda'; M.t = 0; M.v = 0; tio.pos.copy(M.pos); ligaMotor(); anim('pose_sentado_homem', .2, 1); }

  // caixas de correio espalhadas pela cidade (sempre 3 esperando) e obstáculos na frente
  function sorteiaCaixa() {
    for (let k = 0; k < 30; k++) {
      const tipo = Math.random() < .5 ? 'v' : 'h', i = Math.floor(Math.random() * 5), lado = Math.random() < .5 ? -1 : 1;
      const ao = LO + 8 + Math.random() * (HI - LO - 16);
      if (ehEsquina1(ao)) continue;
      const x = tipo === 'v' ? NOS[i] + lado * CALC : ao, z = tipo === 'v' ? ao : NOS[i] + lado * CALC;
      const d = Math.hypot(x - M.pos.x, z - M.pos.z);
      if (d < 14 || d > (k < 15 ? 55 : 100)) continue;
      if (M.alvos.some(a => Math.hypot(a.x - x, a.z - z) < 10)) continue;
      const rot = tipo === 'v' ? (lado > 0 ? 0 : Math.PI) : (lado > 0 ? -Math.PI / 2 : Math.PI / 2);
      return novoAlvo(x, z, rot, { tipo, i });
    }
    return null;
  }
  function criaCoisas() {
    const ativos = M.alvos.filter(a => !a.feito).length;
    if (ativos < 6 && J.entregas < J.metaE) sorteiaCaixa();
    for (let i = M.alvos.length - 1; i >= 0; i--) { const a = M.alvos[i]; if ((a.feito && a.t > 2.5) || Math.hypot(a.x - M.pos.x, a.z - M.pos.z) > 160) { if (M.rotaAlvo === a) M.rotaAlvo = null; tiraAlvo(a); M.alvos.splice(i, 1); } }
    // obstáculos na frente, no asfalto
    if (M.v > 3 && M.pos.distanceTo(M.ultObst) > 22 + Math.random() * 12) {
      M.ultObst.copy(M.pos);
      const f = frente(), d = 26 + Math.random() * 10, x = M.pos.x + f.x * d, z = M.pos.z + f.z * d;
      if (pode(x, z)) {
        const r = Math.random(), tipo = r < .42 ? 'buraco' : r < .72 ? 'poca' : 'lata';
        const la = (Math.random() * 2 - 1) * 2.2, ox = x + f.z * la, oz = z - f.x * la;
        if (pode(ox, oz)) novoObst(tipo, oz, ox);
        if (Math.random() < .1 && !M.caes.length) soltaCachorro();
      }
    }
    for (let i = M.obst.length - 1; i >= 0; i--) { const o = M.obst[i]; if (Math.hypot(o.x - M.pos.x, o.z - M.pos.z) > 60) { scene.remove(o.o); M.obst.splice(i, 1); } }
  }

  // ---------------- todo quadro, depois do esqueleto: moto, tio sentado, braços, jornais, fumaça, cachorro, seta
  C.anima((dt) => {
    if (!M.ativo) return true;
    const montado = tio.estado === 'andar' && !M.desceu && M.estado !== 'queda';
    if (M.estado === 'queda') {
      const k = Math.min(1, M.t / .45); moto.rotation.set(0, M.yaw, 1.35 * k);
      if (M.motoQueda) { M.motoQueda = false; moto.position.set(M.pos.x, 0, M.pos.z); }
      if (M.t < 1.2) { const f = frente(), s = Math.max(0, 1 - M.t / 1.2) * M.vQueda * .6 * dt; if (pode(moto.position.x + f.x * s, moto.position.z + f.z * s)) moto.position.addScaledVector(f, s); }
    } else if (M.desceu || tio.estado !== 'andar') {
      moto.position.set(M.pos.x, 0, M.pos.z); moto.rotation.set(0, M.yaw, .12);
    } else {
      moto.position.set(M.pos.x, 0, M.pos.z); moto.rotation.set(0, M.yaw, M.inclina);
    }
    for (const r of rodas) r.rotation.x += M.v * dt / .3;
    if (montado) {
      moto.updateMatrixWorld(true);
      tio.obj.position.set(M.pos.x, 0, M.pos.z).addScaledVector(_f.set(Math.sin(M.yaw), 0, Math.cos(M.yaw)), -.1);
      tio.obj.rotation.set(0, M.yaw, 0); tio.obj.rotateZ(M.inclina * .9);
      tio.obj.updateMatrixWorld(true);
      if (os.Hips) { const hy = os.Hips.getWorldPosition(_a).y; tio.obj.position.y += .80 - hy; tio.obj.updateMatrixWorld(true); }
      for (const [i, lado] of [[0, 'Right'], [1, 'Left']]) { // GUIDAO[0] (-x da moto) = mão direita
        const alvo = moto.localToWorld(GUIDAO[i].clone());
        if (M.joga && ((M.joga.lado > 0) === (lado === 'Right'))) {
          const k = M.joga.t; const sh = os[lado + 'Arm'] ? os[lado + 'Arm'].getWorldPosition(new THREE.Vector3()) : alvo;
          const f = frente(), dr = new THREE.Vector3(f.z, 0, -f.x).multiplyScalar(M.joga.lado);
          const fora = sh.clone().addScaledVector(dr, .7).add(new THREE.Vector3(0, .15, 0)).addScaledVector(f, .1);
          const tras = sh.clone().addScaledVector(dr, .25).add(new THREE.Vector3(0, .45, 0)).addScaledVector(f, -.25);
          if (k < .14) alvo.lerp(tras, k / .14); else if (k < .32) alvo.copy(tras).lerp(fora, (k - .14) / .18); else alvo.copy(fora).lerp(alvo, Math.min(1, (k - .32) / .3));
        }
        // conversando com o chat: a mão direita sai do guidão e gesticula (só quando ele está falando)
        if (lado === 'Right' && !M.joga && tio.falando && M.estado === 'anda') {
          const k = M.fala = Math.min(1, (M.fala || 0) + dt * 4), sh = os.RightArm ? os.RightArm.getWorldPosition(new THREE.Vector3()) : alvo;
          const f = frente(), dr = new THREE.Vector3(f.z, 0, -f.x), tt = M.t;
          const gesto = sh.clone().addScaledVector(f, .34 + .06 * Math.sin(tt * 3.7)).addScaledVector(dr, .2 + .07 * Math.sin(tt * 2.9)).add(new THREE.Vector3(0, -.12 + .13 * Math.abs(Math.sin(tt * 4.6)), 0));
          alvo.lerp(gesto, k);
        } else if (lado === 'Right') M.fala = Math.max(0, (M.fala || 0) - dt * 4);
        const polo = moto.localToWorld(new THREE.Vector3(i === 0 ? -.7 : .7, .5, -.3));
        braco(lado, alvo, polo);
      }
      if (tio.falando && os.Head && M.estado === 'anda') { // balança a cabeça enquanto fala
        const tt = M.t; _q1.setFromEuler(new THREE.Euler(.1 * Math.sin(tt * 5.3), .16 * Math.sin(tt * 2.2), .05 * Math.sin(tt * 3.1))); os.Head.quaternion.multiply(_q1); os.Head.updateMatrixWorld(true);
      }
      if (M.joga && (M.joga.t += dt) > .7) M.joga = null;
    } else if (M.estado === 'queda' && tio.estado === 'andar') {
      tio.obj.position.set(tio.pos.x, 0, tio.pos.z); tio.obj.rotation.set(0, M.yaw, 0);
    }
    // seta apontando a caixa mais perto
    const a = maisPerto();
    seta.visible = !!a && montado;
    if (a) {
      if ((M.gpsT = (M.gpsT || 0) - dt) <= 0 || M.gpsA !== a) { M.gpsT = .6; M.gpsA = a; M.gps = caminho(a); }
      let p = null; for (const q of (M.gps || [])) if (Math.hypot(q.x - M.pos.x, q.z - M.pos.z) > 4) { p = q; break; }
      if (!p) p = a;
      seta.position.set(M.pos.x, 2.75, M.pos.z); seta.rotation.y = Math.atan2(p.x - M.pos.x, p.z - M.pos.z); const s = 1.3 + Math.sin(M.t * 6) * .08; seta.scale.setScalar(s); }
    // jornais voando
    for (let i = M.jornais.length - 1; i >= 0; i--) {
      const j = M.jornais[i]; j.t += dt;
      if (j.t >= j.dur) { M.jornais.splice(i, 1); caiuJornal(j); continue; }
      j.o.position.addScaledVector(j.v, dt); j.v.y -= G * dt; j.o.rotation.x += dt * 12; j.o.rotation.y += dt * 3;
    }
    for (const al of M.alvos) { al.t += dt; if (!al.feito) { al.anel.material.opacity = .45 + .4 * Math.sin(al.t * 6); al.seta.position.y = 2.3 + Math.sin(al.t * 4) * .15; al.seta.rotation.y += dt * 2; } else { al.seta.visible = false; al.anel.material.color.set(0x4ade80); al.anel.material.opacity = Math.max(0, .8 - al.t * .4); } }
    for (const o of M.obst) if (o.voa) { o.o.position.addScaledVector(o.voa.v, dt); o.voa.v.y -= G * dt; o.o.rotation.x += dt * 8; if (o.o.position.y < 0) { o.voa = null; o.o.rotation.set(Math.PI / 2, 0, 0); o.o.position.y = .3; } }
    for (const fu of M.fumaca) { if (fu.t > 8) continue; fu.t += dt; const k = fu.t / fu.vida; if (k >= 1) { fu.m.visible = false; fu.t = 9; continue; } fu.m.position.y += dt * .5; fu.m.scale.setScalar((fu.forte ? 1.3 : .8) + k * 2.2); fu.m.material.opacity = (fu.forte ? .65 : .45) * (1 - k); }
    // cachorros correndo atrás (latido: um só som pra matilha, mais rápido quando são muitos)
    let latindo = false;
    for (let i = M.caes.length - 1; i >= 0; i--) {
      const cc = M.caes[i];
      cc.t += dt; if (cc.t < 0) continue; cc.mixer.update(dt);
      const f = frente();
      const atras = .9 + (i % 5) * .45, lado = ((i % 3) - 1) * .7;
      const alvo = cc.vai ? _b.set(cc.g.position.x + Math.sin(cc.g.rotation.y) * 4, 0, cc.g.position.z + Math.cos(cc.g.rotation.y) * 4) : _b.set(M.pos.x - f.x * atras + f.z * lado, 0, M.pos.z - f.z * atras - f.x * lado);
      const dx = alvo.x - cc.g.position.x, dz = alvo.z - cc.g.position.z, d = Math.hypot(dx, dz);
      const vel = cc.vai ? 7 : cc.vel;
      if (d > .1) { cc.g.position.x += dx / d * Math.min(d, vel * dt); cc.g.position.z += dz / d * Math.min(d, vel * dt); cc.g.rotation.y = Math.atan2(dx, dz); }
      if (!cc.vai) latindo = true;
      // alcançou: derruba (se ele não acabou de cair)
      if (!cc.vai && d < .9 && M.estado === 'anda' && montado && performance.now() > (M.imuneAte || 0)) { cai('cachorro'); M.imuneAte = performance.now() + 7500; }
      if (!cc.vai && cc.t > cc.dur) { cc.vai = true; cc.t = 0; }
      if (cc.sp) cc.sp.position.set(cc.g.position.x, cc.g.position.y + 1.05, cc.g.position.z);
      if (cc.vai && cc.t > 3) { tiraCao(cc); M.caes.splice(i, 1); if (M.filaCaes.length) { const p = M.filaCaes.shift(); soltaCachorro(p.quem, p.dur, p.foto, true); } }
    }
    if (latindo && (M.latido = (M.latido || 0) - dt) <= 0) { const n = M.caes.filter(c => !c.vai).length; M.latido = Math.max(.25, .9 - n * .06) + Math.random() * .3; latido(); }
    return true;
  });

  // ---------------- presentes nessa fase: o tio agradece e entrega mais jornais (vários voam pras caixas)
  function presente(f, n) {
    if (!M.ativo) return false;
    if (f.evento) { M.esperaCena = performance.now(); return true; }
    if (J.fim) return true;
    { // cada diamante = um cachorro correndo atrás dele por 15 s, com o nome e a foto de quem soltou
      const q = Math.max(1, Math.min(300, (Number(f.moedas) || 1) * (Number(f.qtd) || 1)));
      const nome = (f.nome || '?').slice(0, 24);
      pop('🐕 ' + nome.slice(0, 16) + (q > 1 ? ' soltou ' + q + ' cachorros!' : ' soltou um cachorro!'), '#fcd34d');
      for (let i = 0; i < q; i++) setTimeout(() => { if (M.ativo) soltaCachorro(nome, 15, f.foto || '', true); }, i * 120);
      return true;
    }
    n = Math.max(1, Math.min(J.metaE - J.entregas, n)); if (!(n > 0)) return true;
    const nome = (f.nome || '').slice(0, 16);
    const vis = Math.min(6, Math.ceil(n / POR_CAIXA)); let resto = n;
    pop('🎁 ' + nome + ' +' + n + ' 📰', '#fde68a');
    // uma caixa só pra esse presente: a mais perto livre, ou uma extra do lado da rua
    let a = M.alvos.filter(x => !x.feito && !x.mirado && !x.extra).sort((p, q) => Math.hypot(p.x - M.pos.x, p.z - M.pos.z) - Math.hypot(q.x - M.pos.x, q.z - M.pos.z))[0];
    if (!a || Math.hypot(a.x - M.pos.x, a.z - M.pos.z) > 40) { const fr = frente(); const x = M.pos.x + fr.x * 9 + fr.z * 4.9, z = M.pos.z + fr.z * 9 - fr.x * 4.9; a = novoAlvo(x, z, M.yaw, { tipo: 'x', i: 0 }); a.extra = true; }
    a.mirado = true;
    for (let i = 0; i < vis; i++) {
      const parte = i === vis - 1 ? resto : Math.floor(n / vis); resto -= parte;
      setTimeout(() => {
        if (!M.ativo) { somaJornais(parte, nome); return; }
        const de = new THREE.Vector3(M.pos.x, 1.4, M.pos.z), t = 1.1;
        const o = new THREE.Mesh(geoRolo, matRolo); o.position.copy(de); scene.add(o);
        M.jornais.push({ o, v: new THREE.Vector3((a.x - de.x) / t, (.3 - de.y + .5 * G * t * t) / t, (a.z - de.z) / t), t: 0, dur: t, alvo: a, quem: nome, n: parte });
      }, i * 260);
    }
    return true;
  }
  let viuEvento = false;
  setInterval(() => {
    if (!M.ativo || !M.esperaCena) return;
    if (!viuEvento && performance.now() - M.esperaCena > 40e3) { M.esperaCena = false; return; }
    if (tio.estado === 'evento') viuEvento = true;
    else if (viuEvento && tio.estado === 'andar') { viuEvento = false; M.esperaCena = false; M.t = 0; }
  }, 300);

  // ---------------- bolinha com o tio de frente (pra quem chega na live ver a cara dele e como ele reage)
  const rtPip = new THREE.WebGLRenderTarget(320, 320);
  const camPip = new THREE.PerspectiveCamera(30, 1, .1, 300);
  const hud = new THREE.Scene(), camHud = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1);
  const disco = new THREE.Mesh(new THREE.CircleGeometry(.5, 48), new THREE.MeshBasicMaterial({ map: rtPip.texture, toneMapped: false }));
  const anel = new THREE.Mesh(new THREE.RingGeometry(.5, .545, 48), new THREE.MeshBasicMaterial({ color: 0xffd23f, toneMapped: false }));
  anel.position.z = .1; hud.add(disco, anel);
  const nomePip = document.getElementById('pip-nome');
  let pipVez = 0; const _tam = new THREE.Vector2();
  function pip(renderer) {
    const on = M.ativo && !M.desceu && tio.estado === 'andar';
    if (nomePip) nomePip.style.display = on ? 'block' : 'none';
    if (!on) return;
    renderer.getSize(_tam); const w = _tam.x, h = _tam.y, D = w * .3;
    camHud.right = w; camHud.top = h; camHud.updateProjectionMatrix();
    const cx = w * .03 + D / 2, cy = h - w * .42 - D / 2;
    disco.scale.set(D, D, 1); disco.position.set(cx, cy, 0); anel.scale.set(D, D, 1); anel.position.set(cx, cy, .1);
    if ((pipVez = (pipVez + 1) % 2) === 0 && tio.cabeca) { // a câmera da bolinha desenha um quadro sim, outro não (mais leve)
      const c = tio.cabeca.getWorldPosition(_d), f = frente();
      camPip.position.set(c.x + f.x * 1.3 - f.z * .18, c.y + .02, c.z + f.z * 1.3 + f.x * .18); camPip.lookAt(c.x, c.y - .1, c.z);
      renderer.setRenderTarget(rtPip); renderer.render(scene, camPip); renderer.setRenderTarget(null);
    }
    const ac = renderer.autoClear; renderer.autoClear = false; renderer.clearDepth(); renderer.render(hud, camHud); renderer.autoClear = ac;
  }

  // câmera atrás da moto (estilo GTA)
  function camera(cp, cl) {
    const f = frente();
    if (M.desceu) { cp.set(tio.pos.x + f.x * 5, 2.4, tio.pos.z + f.z * 5); cl.set(tio.pos.x, 1.2, tio.pos.z); return [cp, cl]; }
    if (M.estado === 'queda') { cp.set(M.pos.x + f.x * 6 + f.z * 2, 2.6, M.pos.z + f.z * 6 - f.x * 2); cl.set(M.pos.x + f.x * 2, .6, M.pos.z + f.z * 2); return [cp, cl]; }
    const tras = M.v < -.5 ? -5 : 7.2;
    cp.set(M.pos.x - f.x * tras, 4.3, M.pos.z - f.z * tras);
    cl.set(M.pos.x + f.x * 8, 1.0, M.pos.z + f.z * 8);
    return [cp, cl];
  }

  return { M, pip, entra, sai, mover, camera, presente, soltaCachorro, jogaJornal: () => jogaJornal(null, false), POR_CAIXA };
}
