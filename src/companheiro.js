// =====================================================================
// COMPANHEIRO (o Chris na versão do jornal): anda do lado do tio, pega e joga junto com ele.
// (é o mesmo jeito do Malvo da versão do basquete)
// MALVO (modo jogo, fase do jornal): o rapaz valentão do bairro que está
// cumprindo trabalho comunitário carregando jornal junto com o Tio.
// Ele trabalha devagar e com preguiça: pega um pacote na banca, leva até o
// caminhão, joga no baú e de vez em quando para encostado na parede, se
// achando. Quando o chat fala com ele (ou quando ele provoca o Tio), ele para,
// vira pra câmera e fala com a voz dele. Nas cenas de presente ele só olha.
// =====================================================================
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const ANDAR = 'andando', PARADO = 'parado', PEGA = 'pegando_objeto', JOGA = 'arremessando';
// andar sempre de frente pra câmera: o passo certo pra cada direção (v = metros por segundo da animação)
const PASSOS = { frente: { nome: 'trotando_frente', v: 2.6 }, caixa: { nome: 'correndo_com_caixa', v: 2.9 }, costas: { nome: 'trotando_de_costas', v: 2.35 }, dir: { nome: 'trotando_de_lado_direita', v: 2.4 }, esq: { nome: 'trotando_de_lado_esquerda', v: 3.0 } };
// fr = quanto o movimento vai pra frente (pra câmera), la = quanto vai pra direita do boneco
function passoDe(fr, la, carregando) { if (Math.abs(fr) >= Math.abs(la) * .8) return fr >= 0 ? (carregando ? PASSOS.caixa : PASSOS.frente) : PASSOS.costas; return la > 0 ? PASSOS.dir : PASSOS.esq; }
const FOLGA = ['entediado', 'se_achando', 'trocando_peso_de_perna', 'olhando_em_volta', 'sim_sarcastico'];
const FALA = ['conversando', 'apontando', 'provocando', 'nao_irritado', 'se_achando'];
const TODAS = [...new Set([ANDAR, PARADO, PEGA, JOGA, ...FOLGA, ...FALA, ...Object.values(PASSOS).map(p => p.nome)])];
const UMA_VEZ = new Set([PEGA, JOGA]);
const ALTURA = 1.8;          // um pouco mais alto que o tio (1,78)
const VEL = 1.05;            // anda devagar, sem pressa nenhuma (o tio corre)
const HIP_BIB = 103.4;       // altura do quadril nas animações da biblioteca (cm)

// O (opcional): outro personagem com o mesmo jeito de trabalhar (ex.: o Chris)
//   { modelo, nome, cor, altura, lado, dist, evita:()=>pos, folga:[...], fala:[...] }
export function criaCompanheiro(A, O = {}) {
  const ALT = O.altura || ALTURA, NOME = O.nome || 'MALVO', DIST = O.dist || 1.35;
  const FOLGA_P = O.folga || FOLGA, FALA_P = O.fala || FALA;
  // A: { scene, J, RUA, PILHA, ENTREGA, BOCA, CAMINHAO, tio:()=>tio, novoPacote, tiraPacote, bocaMundo, chegouNoCaminhao,
  //      restam, PACOTE, somJogar, ikBraco, emCena:()=>bool, colide:(p,mx,mz)=>void, chaoY:(x)=>y, relata }
  const { scene, J, RUA, PILHA, ENTREGA } = A;
  const M = {
    pronto: false, pos: new THREE.Vector3(RUA + 2.6, .16, (A.TRASEIRA ? A.TRASEIRA.z : PILHA.z) - 3.5), yaw: 0, estado: 'segue', t: 0, dur: 4, lado: O.lado || 1, // lado +1: do lado da calçada (o tio fica mais perto da câmera, que vem pelo lado da rua)
    acts: {}, atual: '', obj: null, n: 0, braco: 0, falando: false, falaClip: '', vel: 1.4, voos: [], viagens: 0,
  };
  // onde ele pega (do lado da pilha que dá pra câmera, longe de onde o tio pega) e onde joga (ao lado do tio)
  const PEGA_M = new THREE.Vector3(PILHA.x - .55, 0, PILHA.z + 1.15);
  const JOGA_M = new THREE.Vector3(ENTREGA.x - 1.25, 0, ENTREGA.z + .75);
  const cantoFolga = () => new THREE.Vector3(RUA + 9.2, 0, PILHA.z - 3.6 - Math.random() * 4.2); // encostado na parede, entre a banca e o caminhão
  let alvoFolga = cantoFolga();
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _f = new THREE.Vector3(), _l = new THREE.Vector3(), _c = new THREE.Vector3();
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  let mixer = null, ossos = null, cabeca = null, cabBase = null, esc = 1;

  // ---------------- placa com o nome (discreta, em cima da cabeça)
  const placa = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 72; const x = c.getContext('2d');
    x.fillStyle = 'rgba(17,17,17,.78)'; const r = 30; x.beginPath(); x.moveTo(r, 4); x.arcTo(252, 4, 252, 68, r); x.arcTo(252, 68, 4, 68, r); x.arcTo(4, 68, 4, 4, r); x.arcTo(4, 4, 252, 4, r); x.fill();
    x.fillStyle = O.cor || '#fde047'; x.font = 'bold 40px Arial Black, Impact, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(NOME, 128, 38);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); sp.scale.set(.5, .14, 1); sp.renderOrder = 5; scene.add(sp); sp.visible = false;
    return sp;
  })();
  if (O.semPlaca) placa.material.visible = false; // o Chris não usa nome em cima da cabeça
  // sombra redonda
  { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(.55, 20), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: .45, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = .02; g.add(sh); }

  // ---------------- modelo + animações (as da biblioteca, convertidas pro esqueleto dele)
  const L = new GLTFLoader();
  L.load(O.modelo || 'models/malvo.glb', (gl) => {
    const root = gl.scene;
    root.traverse(o => { if (o.isMesh) { o.frustumCulled = false; if (o.material) { o.material.metalness = 0; o.material.roughness = .78; } } if (o.isBone && /Head$/.test(o.name)) cabeca = o; });
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root, true);
    esc = ALT / Math.max(.1, box.max.y - box.min.y);
    root.scale.setScalar(esc); root.position.y = -box.min.y * esc; g.add(root);
    let hip = null; root.traverse(o => { if (o.isBone && /Hips$/.test(o.name)) hip = o; });
    const hipY = hip ? hip.position.y : .54, K = hipY / HIP_BIB;
    const nomes = new Set(), porChave = {}; root.traverse(o => { if (o.isBone) { nomes.add(o.name); porChave[o.name.replace(/^mixamorig:?/, '')] = o.name; } }); // "mixamorig:Hips" ou "mixamorigHips": tanto faz
    const B = (re) => { let b = null; root.traverse(o => { if (!b && o.isBone && re.test(o.name)) b = o; }); return b; };
    ossos = { Lup: B(/LeftArm$/), Lfo: B(/LeftForeArm$/), Lha: B(/LeftHand$/), Rup: B(/RightArm$/), Rfo: B(/RightForeArm$/), Rha: B(/RightHand$/) };
    if (!ossos.Lup || !ossos.Rup || !ossos.Lfo || !ossos.Rfo || !ossos.Lha || !ossos.Rha) ossos = null;
    mixer = new THREE.AnimationMixer(root);
    let faltam = TODAS.length;
    const fim = () => { if (--faltam > 0) return; M.pronto = !!M.acts[ANDAR] && !!M.acts[PARADO]; g.visible = placa.visible = M.pronto; toca(PARADO, 0); console.log(NOME + ' pronto', Object.keys(M.acts).length, 'animações'); };
    for (const nome of TODAS) L.load('models/jogo/' + nome + '.glb', (ga) => {
      const clip = ga.animations[0]; if (!clip) return fim();
      for (const t of clip.tracks) { const i = t.name.indexOf('.'), o = t.name.slice(0, i); if (!nomes.has(o)) { const n = porChave[o.replace(/^mixamorig:?/, '')]; if (n) t.name = n + t.name.slice(i); } }
      clip.tracks = clip.tracks.filter(t => nomes.has(t.name.split('.')[0])); // só os ossos que ele tem (o modelo dele não tem dedos)
      for (const t of clip.tracks) if (/Hips\.position$/.test(t.name)) {
        const v = t.values;
        if (nome === ANDAR) M.vel = Math.abs(v[v.length - 1] - v[2]) * K * esc / clip.duration; // metros por segundo dos pés
        const x0 = v[0] * K, z0 = v[2] * K;
        for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 1] *= K; v[i + 2] = z0; } // no lugar: quem anda é o jogo
      }
      clip.name = nome;
      const a = mixer.clipAction(clip); M.acts[nome] = a;
      if (UMA_VEZ.has(nome)) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
      fim();
    }, undefined, () => { A.relata && A.relata('Malvo: animação falhou ' + nome); fim(); });
  }, undefined, (e) => A.relata && A.relata('malvo.glb falhou: ' + (e && e.message)));

  function toca(nome, fade = .25, ts = 1) {
    const a = M.acts[nome]; if (!a) return;
    if (M.atual !== nome || !a.isRunning()) {
      const ant = M.acts[M.atual];
      a.reset(); a.setEffectiveWeight(1); a.play(); if (ant && ant !== a && fade > 0) a.crossFadeFrom(ant, fade, false); else if (ant && ant !== a) ant.stop();
      M.atual = nome;
    }
    a.timeScale = ts;
  }
  function vira(alvo, dt, k = 7) { let d = alvo - M.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); M.yaw += d * Math.min(1, dt * k); }
  const praCamera = (dt) => { const c = window.__cam; if (c) vira(Math.atan2(c.position.x - M.pos.x, c.position.z - M.pos.z), dt, 5); };
  function anda(alvo, dt, v = VEL) {
    const dx = alvo.x - M.pos.x, dz = alvo.z - M.pos.z, d = Math.hypot(dx, dz);
    if (d < .14) return true;
    const p = Math.min(d, v * dt); const mx = dx / d * p, mz = dz / d * p;
    M.pos.x += mx; M.pos.z += mz; if (A.colide) A.colide(M.pos, mx, mz);
    vira(Math.atan2(dx, dz), dt);
    toca(ANDAR, .25, Math.min(1.6, v / (M.vel || 1.4)));
    return false;
  }
  // não atravessa o tio: se chegar muito perto, dá um passo pro lado
  function desviaTio() {
    const ev = O.evita && O.evita(); if (ev) { const dx = M.pos.x - ev.x, dz = M.pos.z - ev.z, d = Math.hypot(dx, dz); if (d < .8 && d > 1e-3) { M.pos.x = ev.x + dx / d * .8; M.pos.z = ev.z + dz / d * .8; } }
    const t = A.tio && A.tio(); if (!t) return;
    const dx = M.pos.x - t.pos.x, dz = M.pos.z - t.pos.z, d = Math.hypot(dx, dz);
    if (d < .85 && d > 1e-3) { M.pos.x = t.pos.x + dx / d * .85; M.pos.z = t.pos.z + dz / d * .85; }
  }
  function largaPacote() { // cena começou ou a fase mudou: o pacote dele volta pra pilha (e libera a reserva)
    if (M.obj) { A.tiraPacote(M.obj); M.obj = null; }
    if (M.n) { J.voando = Math.max(0, J.voando - M.n); M.n = 0; }
  }
  // onde a carga fica: na frente do peito, segurada com as duas mãos
  function frente(out) {
    if (!ossos) return out.copy(M.pos).setY(M.pos.y + 1.1);
    ossos.Lup.getWorldPosition(_a); ossos.Rup.getWorldPosition(_b);
    _f.set(Math.sin(M.yaw), 0, Math.cos(M.yaw));
    return out.copy(_a).add(_b).multiplyScalar(.5).addScaledVector(_f, .34).setY((_a.y + _b.y) / 2 - .24);
  }
  function maos(alvo) {
    if (!ossos || !A.ikBraco) return;
    _f.set(Math.sin(M.yaw), 0, Math.cos(M.yaw)); _l.set(_f.z, 0, -_f.x); // _l = esquerda dele
    A.ikBraco([ossos.Lup, ossos.Lfo, ossos.Lha], alvo.clone().addScaledVector(_l, .21), _l.clone());
    A.ikBraco([ossos.Rup, ossos.Rfo, ossos.Rha], alvo.clone().addScaledVector(_l, -.21), _l.clone().negate());
  }
  function comecaFolga(onde) {
    M.estado = onde ? 'vaiFolga' : 'folga'; M.t = 0; M.dur = 6 + Math.random() * 9;
    M.clipFolga = FOLGA_P.filter(n => M.acts[n])[Math.floor(Math.random() * FOLGA_P.length)] || PARADO;
    if (onde) alvoFolga = cantoFolga();
  }

  // anda de frente pra câmera (pra trás de costas, pros lados de lado), na direção do alvo
  function segue(alvo, dt, vmax) {
    const dx = alvo.x - M.pos.x, dz = alvo.z - M.pos.z, d = Math.hypot(dx, dz);
    const t = A.tio && A.tio();
    if (d < .12) { if (t && t.__andando) vira(t.yaw, dt, 6); else praCamera(dt); return true; } // parado do lado do tio: olha pra onde ele olha (ou pra câmera)
    const v = Math.min(vmax, Math.max(.9, d * 2.6)), p = Math.min(d, v * dt), mx = dx / d * p, mz = dz / d * p;
    M.pos.x += mx; M.pos.z += mz; if (A.colide && !(M.fantasma > 0)) A.colide(M.pos, mx, mz); // empacado há muito tempo: passa por cima e segue
    M.fantasma = Math.max(0, (M.fantasma || 0) - dt);
    // empacou? (poste, hidrante...): olha se está chegando mais perto do lugar dele a cada segundo
    M.progT = (M.progT || 0) + dt; if (M.progT > .8) { const ant = M.dAnt == null ? d : M.dAnt; M.semAvanco = (d > .8 && ant - d < .2) ? (M.semAvanco || 0) + M.progT : 0; M.dAnt = d; M.progT = 0; }
    M.preso = M.semAvanco || 0; if (M.preso > 1.6) { M.fantasma = 2.4; M.semAvanco = 0; }
    if (d > .35) vira(Math.atan2(dx, dz), dt, 7); else if (t) vira(t.yaw, dt, 6); // anda virado pra onde vai (igual o tio)
    const fx = Math.sin(M.yaw), fz = Math.cos(M.yaw), ps = passoDe((dx * fx + dz * fz) / d, (-dx * fz + dz * fx) / d, !!M.obj);
    // só troca o tipo de passo (frente/lado/costas) se a direção nova durar um pouquinho: sem trocar de animação a cada quadro
    if (ps.nome !== M.psNome) { M.psT = (M.psT || 0) + dt; if (!M.psNome || M.psT > .35) { M.psNome = ps.nome; M.psV = ps.v; M.psT = 0; } } else M.psT = 0;
    const nomeP = M.acts[M.psNome] ? M.psNome : ANDAR; toca(nomeP, .3, Math.min(2.2, v / (M.psV || ps.v)));
    return false;
  }
  // o lugar dele: do lado do tio (do lado que tiver espaço), quase na mesma linha
  const _alvo = new THREE.Vector3();
  const _alvoS = new THREE.Vector3(); let temAlvoS = false;
  function lugarDoLado(t) { const a = lugarBruto(t); if (!temAlvoS || _alvoS.distanceTo(a) > 3) { _alvoS.copy(a); temAlvoS = true; } else _alvoS.lerp(a, .12); return _alvoS; }
  function lugarBruto(t) {
    const livre = (x, z) => { if (x < A.RUA - 3.4 || x > A.RUA + 9.4) return false; if (A.solidoEm && A.solidoEm(x, z, .5)) return false; if (A.CESTO && Math.hypot(x - A.CESTO.x, z - A.CESTO.z) < (A.CESTO_R || 1.2) + .55) return false; const c = A.CAIXA; if (c && x > c.x0 - .45 && x < c.x1 + .45 && z > c.z0 - .45 && z < c.z1 + .45) return false; return true; };
    // do lado do tio, olhando pra onde ele olha (a direita dele é (-cos, sin))
    // fica sempre do mesmo lado da rua (M.lado = +1: do lado da calçada), mesmo quando os dois viram pra voltar
    let rx = -Math.cos(t.yaw), rz = Math.sin(t.yaw); if (rx < 0) { rx = -rx; rz = -rz; } // (rx, rz) aponta pro lado da calçada
    if (M.preso > 1.2) { M.lado = -M.lado; M.preso = 0; M.semAvanco = 0; M.trocouLado = performance.now(); } // empacou (poste, hidrante...): troca de lado
    const ev = O.evita && O.evita();
    if (ev && M.preso <= 1.2) { // tem medo de alguém: fica do lado do tio mais longe dele
      const dA = Math.hypot(t.pos.x + DIST * rx - ev.x, t.pos.z + DIST * rz - ev.z), dB = Math.hypot(t.pos.x - DIST * rx - ev.x, t.pos.z - DIST * rz - ev.z);
      const s0 = dA >= dB ? 1 : -1, ag = performance.now();
      if (s0 !== M.lado && Math.abs(dA - dB) > 1.6 && ag - (M.trocouLado || 0) > 4000) { M.lado = s0; M.trocouLado = ag; } // só troca de lado com folga e de vez em quando (senão fica indo e voltando)
    }
    // o lado dele está ocupado (parede, poste, balde)? só muda depois de um tempinho ocupado, senão fica pulando de um lado pro outro
    { const x = t.pos.x + M.lado * DIST * rx, z = t.pos.z + M.lado * DIST * rz; if (livre(x, z)) { M.bloqT = 0; return _alvo.set(x, 0, z); } }
    M.bloqT = (M.bloqT || 0) + 1 / 60;
    { const x = t.pos.x - M.lado * DIST * rx, z = t.pos.z - M.lado * DIST * rz; if (livre(x, z) && M.bloqT > .6 && performance.now() - (M.trocouLado || 0) > 1500) { M.lado = -M.lado; M.bloqT = 0; M.trocouLado = performance.now(); return _alvo.set(x, 0, z); } }
    { const x = t.pos.x + M.lado * DIST * rx * .6, z = t.pos.z + M.lado * DIST * rz * .6; if (livre(x, z)) return _alvo.set(x, 0, z); } // aperta um pouco mais perto do tio
    return _alvo.set(t.pos.x + M.lado * DIST * rx, 0, t.pos.z + M.lado * DIST * rz);
  }

  // gran finale (empilhadeira indo embora): para, vira pra ela e dá tchau com a mão direita
  const _wa = new THREE.Vector3(), _wf = new THREE.Vector3(), _wl = new THREE.Vector3();
  function acenaAgora(agora) { return (window.__tchauAte || 0) > agora && window.__tchauAlvo; }
  function acenaBraco() {
    if (!ossos || !A.ikBraco) return;
    ossos.Rup.getWorldPosition(_wa); _wf.set(Math.sin(M.yaw), 0, Math.cos(M.yaw)); _wl.set(-_wf.z, 0, _wf.x);
    const alvo = _wa.clone().addScaledVector(_wl, .26 + Math.sin(performance.now() / 85) * .12).addScaledVector(_wf, .12).add(_wb.set(0, .46, 0));
    A.ikBraco([ossos.Rup, ossos.Rfo, ossos.Rha], alvo, _wl.clone());
  }
  const _wb = new THREE.Vector3();
  function update(dt) {
    if (!M.pronto) return;
    const agora = performance.now();
    const ativo = J.fase === 'jornal';
    g.visible = placa.visible = ativo; if (!ativo) { largaPacote(); return; }
    M.t += dt;
    const t = A.tio && A.tio();
    const cena = !!(A.emCena && A.emCena()) || (window.__festaAte || 0) > agora;
    if (acenaAgora(agora)) { largaPacote(); const a = window.__tchauAlvo; M.yaw += Math.atan2(Math.sin(Math.atan2(a.x - M.pos.x, a.z - M.pos.z) - M.yaw), Math.cos(Math.atan2(a.x - M.pos.x, a.z - M.pos.z) - M.yaw)) * Math.min(1, dt * 6); toca(PARADO, .3, 1); }
    else if (M.falando) { // falando com o chat: continua do lado do tio; quando para, gesticula virado pra câmera
      const parou = t && !cena ? segue(lugarDoLado(t), dt, 2.9) : (praCamera(dt), true);
      if (parou) toca(M.obj ? PARADO : (M.falaClip || 'conversando'), .3, 1);
    } else if (cena) { // cena de presente / festa: só fica olhando
      largaPacote(); if (M.estado !== 'olha') { M.estado = 'olha'; M.t = 0; M.clipOlha = Math.random() < .5 ? 'olhando_em_volta' : PARADO; }
      if (t) vira(Math.atan2(t.pos.x - M.pos.x, t.pos.z - M.pos.z), dt, 3);
      toca(M.acts[M.clipOlha] ? M.clipOlha : PARADO, .4, 1);
    } else if (M.estado === 'pega') { // pega a bola no baú, junto com o tio
      vira(Math.atan2(PILHA.x - M.pos.x, PILHA.z - M.pos.z), dt, 9);
      if (M.t > .6 && !M.obj) { if (A.restam() >= A.PACOTE && !J.fim) { M.obj = A.novoPacote(); M.n = A.PACOTE; J.voando += M.n; M.obj0 = PILHA.clone().add(_c.set((Math.random() - .5) * .6, .15, .3)); } else M.t = 9; }
      if (M.t > 1.15) { M.estado = 'segue'; M.t = 0; }
    } else if (M.estado === 'joga') { // arremessa no cesto, junto com o tio
      vira(Math.atan2(A.BOCA.x - M.pos.x, A.BOCA.z - M.pos.z), dt, 9);
      if (M.t > .55 && M.obj) {
        const o = M.obj, n = M.n; M.obj = null; M.n = 0; if (A.somJogar) A.somJogar();
        M.voos.push({ o, de: o.position.clone(), para: A.bocaMundo(new THREE.Vector3()).add(_c.set((Math.random() - .5) * .8, 0, (Math.random() - .5) * .8)), t: 0, n });
        M.viagens++;
      }
      if (M.t > 1.2) { M.estado = 'segue'; M.t = 0; }
    } else if (t) { // anda do lado do tio, no mesmo ritmo
      M.estado = 'segue';
      const parado = segue(lugarDoLado(t), dt, 2.9);
      // o tio foi pegar bola no baú: ele pega também (às vezes faz corpo mole e só olha)
      if (t.__estadoJ === 'pegar' && !M.obj && M.pegouNa !== t.__pegarId && Math.hypot(M.pos.x - A.PEGA.x, M.pos.z - A.PEGA.z) < 2.8) {
        M.pegouNa = t.__pegarId;
        if (Math.random() < .8) { M.estado = 'pega'; M.t = 0; toca(PEGA, .12, 1.6); }
        else { M.estado = 'folgaCurta'; M.t = 0; toca('sim_sarcastico', .2, 1); }
      }
      // o tio arremessou: ele arremessa também (se estiver com bola e perto do cesto)
      // joga: junto com o tio, ou assim que o tio já jogou o dele (nunca volta com o pacote na mão)
      else if (M.obj && t.__estadoJ !== 'pegar' && (t.__estadoJ === 'jogar' || !t.__carregando) && (Math.abs(M.pos.z - A.ENTREGA.z) < 2.6 || !t.__carregando)) { M.estado = 'joga'; M.t = 0; toca(JOGA, .12, 1.4); }
      else if (parado) { // parado do lado do tio: faz pose, se achando
        if (!M.clipFolga || M.t > M.dur) { M.clipFolga = FOLGA_P.filter(n => M.acts[n])[Math.floor(Math.random() * FOLGA_P.length)] || PARADO; M.dur = 5 + Math.random() * 6; M.t = 0; }
        toca(M.obj ? PARADO : (t.__andando ? PARADO : M.clipFolga), .35, 1);
      }
    }
    if (M.estado === 'folgaCurta') { praCamera(dt); if (M.t > 1.6) M.estado = 'segue'; }
    desviaTio();
    M.pos.y = A.chaoY ? A.chaoY(M.pos.x) : .16;
    g.position.copy(M.pos); g.rotation.y = M.yaw;
    if (cabeca && cabBase) cabeca.quaternion.copy(cabBase);
    mixer.update(dt);
    if (acenaAgora(agora)) { g.updateMatrixWorld(true); acenaBraco(); }
    if (cabeca) { (cabBase = cabBase || new THREE.Quaternion()).copy(cabeca.quaternion); if (M.falando) { cabeca.rotateX(Math.sin(agora / 150) * .06); cabeca.rotateY(Math.sin(agora / 380) * .08); } }
    g.updateMatrixWorld(true);
    // braços seguram o pacote (andando com ele) — na hora de pegar e de jogar, quem manda é a animação
    const segura = !!M.obj && (M.estado === 'segue' || M.estado === 'folgaCurta' || (M.estado === 'pega' && M.t > .6) || (M.estado === 'joga' && M.t < .5) || M.falando || M.estado === 'olha');
    M.braco = Math.max(0, Math.min(1, M.braco + (segura ? dt * 6 : -dt * 4)));
    if (M.obj) {
      const alvo = frente(new THREE.Vector3());
      if (M.estado === 'pega') { const k = Math.min(1, (M.t - .6) / .45); M.obj.position.lerpVectors(M.obj0, alvo, k); M.obj.position.y += Math.sin(k * Math.PI) * .25; }
      else M.obj.position.copy(alvo);
      M.obj.rotation.set(0, M.yaw, 0);
    }
    if (M.braco > .02 && M.estado !== 'joga') { const p = M.obj ? M.obj.position : frente(_c); maos(new THREE.Vector3().copy(M.pos).setY(p.y - .35).lerp(p, M.braco)); }
    // pacote voando pro caminhão
    for (let i = M.voos.length - 1; i >= 0; i--) {
      const v = M.voos[i]; v.dur = v.dur || Math.max(O.arcoT || 1.3, Math.min(1.6, v.de.distanceTo(v.para) / 9)); v.t += dt / v.dur; const k = Math.min(1, v.t);
      v.o.position.lerpVectors(v.de, v.para, k); v.o.position.y += Math.sin(k * Math.PI) * (O.arcoH || 5.5); v.o.rotation.z += dt * 8;
      if (k >= 1) { M.voos.splice(i, 1); A.tiraPacote(v.o); J.voando = Math.max(0, J.voando - v.n); A.chegouNoCaminhao(v.n); }
    }
    // nome em cima da cabeça
    if (cabeca) cabeca.getWorldPosition(_a); else _a.copy(M.pos).setY(M.pos.y + ALT - .1);
    placa.position.set(_a.x, _a.y + (O.placaY || .52), _a.z);
  }
  function falando(on) {
    if (on && !M.falando) { const ops = FALA_P.filter(n => M.acts[n] && n !== M.falaClip); M.falaClip = ops[Math.floor(Math.random() * ops.length)] || 'conversando'; }
    M.falando = !!on;
    if (!on) { M.estado = 'segue'; M.t = 0; } // terminou de falar: volta pro lado do tio
  }
  return {
    update, falando, M,
    foco: () => (M.pronto && M.falando && J.fase === 'jornal') ? M : null,
    pronto: () => M.pronto,
    dbg: () => ({ pronto: M.pronto, estado: M.estado, pos: [+M.pos.x.toFixed(2), +M.pos.z.toFixed(2)], atual: M.atual, falando: M.falando, viagens: M.viagens, vel: +(M.vel || 0).toFixed(2), anims: Object.keys(M.acts).length }),
    limpa: largaPacote,
  };
}
