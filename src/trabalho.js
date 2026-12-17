// =====================================================================
// MODO JOGO: o dono da live controla o Tio (W A S D + ESPAÇO) e ele trabalha
// enquanto conversa com o chat. Fase 1: carregar o caminhão do jornal.
// Abre com ?jogo=1 no endereço do jogo. Sem isso, nada daqui roda.
// =====================================================================

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { criaMoto } from './moto.js';

// animações da biblioteca (Mixamo) que o tio usa no trabalho
const ANIMS = ['correndo', 'correndo_com_caixa', 'carregando_caixa', 'parado', 'pegando_objeto', 'arremessando', 'pulo', 'tropecando', 'comemorando',
  'pose_sentado_homem', 'caindo_de_cara', 'levantando_do_chao', 'sentado_vitoria'];
const UMA_VEZ = new Set(['pegando_objeto', 'arremessando', 'pulo', 'tropecando', 'comemorando', 'caindo_de_cara', 'levantando_do_chao', 'sentado_vitoria']);

export function criaTrabalho(C) {
  const { scene, tio, trocar, nodePos, texturaJornal, criaCaminhao, batida, ctxSom, saida, relata, poeira, qs } = C;

  // ---------------- área do trabalho: um quarteirão da rua (calçada + faixa do caminhão)
  const RUA = nodePos(2);                       // eixo da rua (a rua corre no eixo Z)
  // o caminhão fica lá no fundo, de traseira aberta pra câmera (dá pra ver a carga crescendo);
  // a banca com os pacotes fica perto da câmera: o tio pega de frente pra gente e leva pro fundo
  const AX0 = RUA + 4.95, AX1 = RUA + 8.5;      // calçada larga (a rua fica à esquerda na tela)
  const CAMINHAO = new THREE.Vector3(RUA + 3.6, 0, nodePos(2) - 37.5); // centro do caminhão (frente pro fundo)
  const BOCA = new THREE.Vector3(CAMINHAO.x, 0, CAMINHAO.z + 3.0);     // traseira aberta do baú
  const ENTREGA = new THREE.Vector3(AX0 + .2, .16, BOCA.z + 1.5);      // onde o tio fica pra jogar no baú
  const PILHA = new THREE.Vector3(RUA + 9.35, .16, nodePos(2) - 21.0); // pallet com os pacotes, encostado no prédio
  const PEGA = new THREE.Vector3(AX1 - .05, .16, PILHA.z);             // onde o tio fica pra pegar (de lado, a pilha não tampa ele)
  const AZ0 = ENTREGA.z - .6, AZ1 = PEGA.z + 1.6;                      // do caminhão até a banca
  const CAM_X = RUA + 7.0;

  const salvoJ = (() => { try { return JSON.parse(localStorage.getItem('tioTrabalho') || '{}'); } catch { return {}; } })();
  const J = {
    nivel: Math.max(1, salvoJ.nivel | 0) || 1, feitos: Math.max(0, salvoJ.feitos | 0),
    carregando: null, estado: 'livre', t: 0, chao: [], voos: [], fim: false,
    piloto: 0, boost: 0, prontoAnim: false,
  };
  const metaDo = (n) => Math.min(40, 20 + (n - 1) * 5);
  const metaEDo = (n) => Math.min(30, 15 + (n - 1) * 3); // entregas de moto
  J.meta = metaDo(J.nivel); if (J.feitos >= J.meta) J.feitos = 0;
  J.fase = salvoJ.fase === 'moto' ? 'moto' : 'jornal'; J.metaE = metaEDo(J.nivel); J.entregas = Math.min(J.metaE - 1, Math.max(0, salvoJ.entregas | 0));
  const guarda = () => { try { localStorage.setItem('tioTrabalho', JSON.stringify({ nivel: J.nivel, feitos: J.feitos, fase: J.fase, entregas: J.entregas })); } catch { } };
  let moto = null;

  // ---------------- animações: converte do esqueleto da biblioteca para o do tio
  const K = .548 / 104.3; // altura do quadril do tio no esqueleto dele / na biblioteca (cm)
  const qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2), _q = new THREE.Quaternion();
  function converte(clip) {
    for (const t of clip.tracks) {
      const v = t.values;
      if (/Hips\.position$/.test(t.name)) {
        for (let i = 0; i < v.length; i += 3) { const x = v[i], y = v[i + 1], z = v[i + 2]; v[i] = K * x; v[i + 1] = K * z; v[i + 2] = -K * y; }
        for (let i = 3; i < v.length; i += 3) { v[i] = v[0]; v[i + 1] = v[1]; } // no lugar: quem anda é o jogo
      } else if (/Hips\.quaternion$/.test(t.name)) for (let i = 0; i < v.length; i += 4) { _q.fromArray(v, i); _q.premultiply(qx); _q.toArray(v, i); }
    }
    return clip;
  }
  const L = new GLTFLoader();
  let faltam = ANIMS.length;
  for (const nome of ANIMS) L.load('models/jogo/' + nome + '.glb', (g) => {
    const clip = converte(g.animations[0]); clip.name = nome;
    const a = tio.mixer.clipAction(clip); tio.acts[nome] = a;
    if (UMA_VEZ.has(nome)) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
    if (--faltam === 0) { J.prontoAnim = true; console.log('animações do trabalho prontas'); }
  }, undefined, (e) => { relata('animação do trabalho falhou: ' + nome + ' ' + (e && e.message)); if (--faltam === 0) J.prontoAnim = true; });

  // ---------------- pacote de jornal (amarrado com barbante)
  function texPacote(topo) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
    if (topo) {
      x.fillStyle = '#efe9db'; x.fillRect(0, 0, 256, 128);
      x.fillStyle = '#1f3b73'; x.fillRect(0, 0, 256, 18);
      x.fillStyle = '#b3242a'; x.font = 'bold 30px Georgia, serif'; x.textAlign = 'center'; x.fillText('JORNAL', 128, 52);
      x.fillStyle = '#333'; for (let i = 0; i < 6; i++) { x.fillRect(18, 66 + i * 9, 100, 4); x.fillRect(138, 66 + i * 9, 100, 4); }
    } else {
      x.fillStyle = '#e9e2d0'; x.fillRect(0, 0, 256, 128);
      for (let i = 0; i < 128; i += 3) { x.fillStyle = i % 6 ? '#d8cfb9' : '#f6f1e4'; x.fillRect(0, i, 256, 1.5); }
    }
    x.fillStyle = '#7a5a33'; x.fillRect(120, 0, 16, 128); if (topo) x.fillRect(0, 56, 256, 14); // barbante
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const geoPac = new THREE.BoxGeometry(.5, .26, .38);
  const lado = new THREE.MeshStandardMaterial({ map: texPacote(false), roughness: .85 });
  const topo = new THREE.MeshStandardMaterial({ map: texPacote(true), roughness: .8 });
  const matPac = [lado, lado, topo, lado, lado, lado];
  const novoPacote = () => { const m = new THREE.Mesh(geoPac, matPac); m.castShadow = false; scene.add(m); return m; };
  const tiraPacote = (m) => { if (m && m.parent) m.parent.remove(m); };

  // ---------------- pallet com a pilha de pacotes
  const pallet = new THREE.Group(); pallet.position.copy(PILHA); scene.add(pallet);
  { const mad = new THREE.MeshStandardMaterial({ color: 0x8a6237, roughness: .9 });
    for (const z of [-.42, 0, .42]) { const t = new THREE.Mesh(new THREE.BoxGeometry(1.2, .05, .22), mad); t.position.set(0, .13, z); pallet.add(t); }
    for (const x of [-.5, 0, .5]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.14, .11, 1.06), mad); b.position.set(x, .055, 0); pallet.add(b); }
    // plaquinha da banca
    const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d');
    x.fillStyle = '#1f3b73'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#fff'; x.font = 'bold 34px Arial'; x.textAlign = 'center'; x.fillText('JORNAL', 128, 44); x.font = 'bold 22px Arial'; x.fillText('DO BAIRRO', 128, 78);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const placa = new THREE.Mesh(new THREE.PlaneGeometry(.9, .34), new THREE.MeshStandardMaterial({ map: tx, roughness: .6 })); placa.position.set(0, 1.75, -.66); pallet.add(placa);
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.05, 1.6, .05), mad); p.position.set(s * .4, .9, -.66); pallet.add(p); } }
  const MAX_PILHA = 16;
  const pilha = new THREE.InstancedMesh(geoPac, matPac, MAX_PILHA); pilha.position.copy(PILHA); scene.add(pilha);
  const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _qq = new THREE.Quaternion(), _e = new THREE.Euler();
  function slotPilha(i) { const camada = Math.floor(i / 4), k = i % 4; return _p.set((k % 2 ? .27 : -.27), .29 + camada * .27, (k < 2 ? -.2 : .2)); }
  const restam = () => Math.max(0, J.meta - J.feitos - (J.carregando ? 1 : 0) - J.chao.length - J.voos.filter(v => v.paraCaminhao).length);
  function desenhaPilha() {
    const n = Math.min(MAX_PILHA, restam());
    for (let i = 0; i < n; i++) { _e.set(0, ((i * 37) % 7 - 3) * .03, 0); _qq.setFromEuler(_e); _m.compose(slotPilha(i), _qq, _s); pilha.setMatrixAt(i, _m); }
    pilha.count = n; pilha.instanceMatrix.needsUpdate = true;
  }

  // ---------------- caminhão do jornal, com o baú aberto atrás
  let caminhao = null, carga = null;
  function montaCaminhao() {
    const g = criaCaminhao();
    const caixa = g.children[0];
    const mats = caixa.material.slice(); mats[5] = new THREE.MeshBasicMaterial({ visible: false }); caixa.material = mats; // tira a parede de trás
    const forro = new THREE.Mesh(new THREE.BoxGeometry(2.18, 2.28, 4.1), new THREE.MeshStandardMaterial({ color: 0x7a6248, roughness: 1, side: THREE.BackSide })); forro.position.copy(caixa.position); g.add(forro);
    const portas = [];
    for (const s of [-1, 1]) { // duas portas abertas pros lados
      const dob = new THREE.Group(); dob.position.set(s * 1.15, 1.85, -3.0); g.add(dob); // (a traseira do baú é o -z do caminhão)
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.12, 2.3, .05), new THREE.MeshStandardMaterial({ color: 0xe9e3d3, roughness: .7 })); p.position.set(-s * .56, 0, 0); dob.add(p);
      dob.rotation.y = s * 1.95; portas.push(dob);
    }
    g.userData.portas = portas;
    carga = new THREE.InstancedMesh(geoPac, matPac, 64); carga.count = 0; g.add(carga);
    g.position.copy(CAMINHAO); g.rotation.y = Math.PI; scene.add(g); caminhao = g; desenhaCarga();
  }
  function slotCarga(i) { const camada = Math.floor(i / 16), r = i % 16, fila = Math.floor(r / 4), col = r % 4; return _p.set(-.8 + col * .53, .78 + camada * .27, .95 - fila * .52); } // do fundo do baú pra porta
  function desenhaCarga() {
    if (!carga) return; const n = Math.min(64, J.feitos);
    for (let i = 0; i < n; i++) { _e.set(0, ((i * 53) % 5 - 2) * .05, 0); _qq.setFromEuler(_e); _m.compose(slotCarga(i), _qq, _s); carga.setMatrixAt(i, _m); }
    carga.count = n; carga.instanceMatrix.needsUpdate = true;
  }
  const bocaMundo = (out) => out.set(CAMINHAO.x, 1.55, BOCA.z - .7);

  // ---------------- sons (feitos aqui mesmo, sem arquivo)
  function ruido(dur, f0, f1, vol, q = 1) {
    const a = ctxSom(); if (!a) return;
    const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.4);
    const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q;
    f.frequency.setValueAtTime(f0, a.currentTime); f.frequency.exponentialRampToValueAtTime(f1, a.currentTime + dur);
    const g = a.createGain(); g.gain.value = vol; s.connect(f); f.connect(g); g.connect(saida()); s.start();
  }
  const somPapel = () => ruido(.25, 2400, 1200, .5, .8);
  const somJogar = () => ruido(.35, 500, 2000, .35, 1.2);
  function somFanfarra() {
    const a = ctxSom(); if (!a) return; const t0 = a.currentTime;
    [523, 659, 784, 1047].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t0 + i * .13); g.gain.linearRampToValueAtTime(.22, t0 + i * .13 + .02); g.gain.exponentialRampToValueAtTime(.001, t0 + i * .13 + (i === 3 ? .9 : .3)); o.connect(g); g.connect(saida()); o.start(t0 + i * .13); o.stop(t0 + i * .13 + 1); });
  }
  const somBip = () => { const a = ctxSom(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.value = 1150; g.gain.setValueAtTime(.06, a.currentTime); g.gain.setValueAtTime(0, a.currentTime + .22); o.connect(g); g.connect(saida()); o.start(); o.stop(a.currentTime + .25); };
  const somPlim = () => { const a = ctxSom(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(880, a.currentTime); o.frequency.exponentialRampToValueAtTime(1320, a.currentTime + .08); g.gain.setValueAtTime(.18, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .35); o.connect(g); g.connect(saida()); o.start(); o.stop(a.currentTime + .4); };

  // ---------------- tela: placar, avisos e "+1"
  const placa = document.getElementById('placa'), banner = document.getElementById('jogo-banner'), pops = document.getElementById('jogo-pops');
  function placar() { try { legenda(); } catch { } if (placa) placa.innerHTML = J.fase === 'moto' ? `🛵 DIA ${J.nivel} · ENTREGAS <b>${J.entregas}/${J.metaE}</b>` : `📰 DIA ${J.nivel} <b>${J.feitos}/${J.meta}</b>`; }
  // legenda dos presentes (estilo "Desejos dos espectadores"): mostra o que cada coisa faz no trabalho
  const card = document.getElementById('cardapio');
  let legGG = null, legChat = null, legRosa = null;
  function legenda() {
    if (!card) return;
    if (!legGG) {
      legRosa = card.querySelector('#cont-baloes') && card.querySelector('#cont-baloes').parentElement;
      legGG = document.createElement('div'); legGG.className = 'item'; legGG.innerHTML = '<i class="ic">GG</i><span></span>';
      legChat = document.createElement('div'); legChat.className = 'item'; legChat.innerHTML = '<i class="ic chat">💬</i><span></span>';
      if (legRosa) legRosa.parentElement.after(legGG); else card.appendChild(legGG);
      legGG.after(legChat);
    }
    const moto = J.fase === 'moto';
    if (legRosa && legRosa.firstChild && legRosa.firstChild.nodeType === 3) legRosa.firstChild.nodeValue = moto ? '+1 entrega · costas' : '+1 pacote · costas';
    legGG.querySelector('span').textContent = moto ? 'buraco ou cachorro' : 'tio tropeça';
    legChat.querySelector('span').innerHTML = 'comente <b style="display:inline;font-size:inherit">"força"</b> = turbo';
  }
  // tela preta rapidinha pra trocar de fase
  const fade = document.getElementById('jogo-fade');
  function escurece(fn) { if (!fade) return fn(); fade.classList.add('mostra'); setTimeout(() => { try { fn(); } finally { setTimeout(() => fade.classList.remove('mostra'), 250); } }, 550); }
  function pop(txt, cor) {
    if (!pops) return; const d = document.createElement('div'); d.className = 'pop'; d.textContent = txt; if (cor) d.style.color = cor;
    d.style.left = (30 + Math.random() * 40) + '%'; pops.appendChild(d); setTimeout(() => d.remove(), 2600);
  }
  function aviso(txt, ms = 4500) { if (!banner) return; banner.innerHTML = txt; banner.classList.add('mostra'); clearTimeout(aviso.t); aviso.t = setTimeout(() => banner.classList.remove('mostra'), ms); }

  // ---------------- controles: teclado desta tela + controle remoto (página /controle.html)
  const tecla = { w: 0, a: 0, s: 0, d: 0 }, remoto = { w: 0, a: 0, s: 0, d: 0 };
  let pedeAcao = false, ultimoManual = 0;
  const MAPA = { w: 'w', arrowup: 'w', a: 'a', arrowleft: 'a', s: 's', arrowdown: 's', d: 'd', arrowright: 'd' };
  addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (MAPA[k]) { tecla[MAPA[k]] = 1; ultimoManual = performance.now(); e.preventDefault(); }
    else if (k === ' ' || k === 'spacebar') { if (!e.repeat) pedeAcao = true; ultimoManual = performance.now(); e.preventDefault(); }
    else if (k === 'p' && !e.repeat) piloto(!J.piloto);
  });
  addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); if (MAPA[k]) tecla[MAPA[k]] = 0; });
  addEventListener('blur', () => { tecla.w = tecla.a = tecla.s = tecla.d = 0; });
  function controleRemoto(d) {
    if (!d) return;
    if (d.k && d.k in remoto) { remoto[d.k] = d.v ? 1 : 0; ultimoManual = performance.now(); if (d.v) remoto.t = performance.now(); }
    if (d.acao) { pedeAcao = true; ultimoManual = performance.now(); }
    if ('piloto' in d) piloto(!!d.piloto);
    if (d.fase === 'moto' || d.fase === 'jornal') irPara(d.fase);
  }
  // segurança: se o controle remoto cair com uma tecla apertada, ela solta sozinha
  setInterval(() => { if (remoto.t && performance.now() - remoto.t > 4000 && (remoto.w || remoto.a || remoto.s || remoto.d)) remoto.w = remoto.a = remoto.s = remoto.d = 0; }, 1000);
  function piloto(on) {
    J.piloto = on ? performance.now() + 10 * 60e3 : 0; // no máximo 10 minutos seguidos
    try { window.__sock && window.__sock.emit('jogoPiloto', { on: !!on, ate: J.piloto ? Date.now() + 10 * 60e3 : 0 }); } catch { }
    console.log('piloto automático', on ? 'ligado (10 min)' : 'desligado');
  }

  // ---------------- ações
  const _v = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
  let atual = '';
  function anim(nome, fade = .18, ts = 1) {
    const a = tio.acts[nome]; if (!a) return;
    if (atual !== nome || !a.isRunning()) { trocar(nome, fade); atual = nome; }
    a.timeScale = ts;
  }
  const perto = (p, r) => Math.hypot(tio.pos.x - p.x, tio.pos.z - p.z) < r;
  const pertoPilha = () => tio.pos.x > PEGA.x - 1.6 && Math.abs(tio.pos.z - PEGA.z) < 1.5;
  const pertoCaminhao = () => perto(ENTREGA, 1.9);
  function acaoBotao() {
    if (J.estado !== 'livre' || J.fim) return;
    if (!J.carregando) {
      const noChao = J.chao.find(c => Math.hypot(c.position.x - tio.pos.x, c.position.z - tio.pos.z) < 1.3);
      if (noChao) return pegar(noChao);
      if (pertoPilha() && restam() > 0) return pegar(null);
      return pular();
    }
    if (pertoCaminhao()) return jogar();
    soltar(); // longe do caminhão: põe o pacote no chão
  }
  function viraPara(p) { tio.yawAlvo = Math.atan2(p.x - tio.pos.x, p.z - tio.pos.z); }
  function pegar(doChao) {
    J.estado = 'pegar'; J.t = 0; J.doChao = doChao; viraPara(doChao ? doChao.position : PILHA);
    anim('pegando_objeto', .15, 1.6);
  }
  function jogar() { J.estado = 'jogar'; J.t = 0; viraPara(BOCA); anim('arremessando', .15, 1.35); }
  function pular() { J.estado = 'pular'; J.t = 0; anim('pulo', .1, 1.05); }
  function soltar() {
    const c = J.carregando; if (!c) return; J.carregando = null;
    J.voos.push({ obj: c, de: c.position.clone(), para: new THREE.Vector3(tio.pos.x + Math.sin(tio.yaw) * .5, .29, tio.pos.z + Math.cos(tio.yaw) * .5), t: 0, dur: .35, h: .1, fim: (o) => { o.rotation.set(0, tio.yaw + .3, 0); J.chao.push(o); } });
  }
  function tropecar(quem) {
    if (J.fim) return;
    if (J.estado !== 'livre' || !J.prontoAnim) { // ocupado: só derruba
      if (J.carregando) soltar(); return; }
    J.estado = 'tropeco'; J.t = 0; anim('tropecando', .12, 1.15);
    if (J.carregando) { const c = J.carregando; J.carregando = null; const f = _v.set(Math.sin(tio.yaw), 0, Math.cos(tio.yaw));
      J.voos.push({ obj: c, de: c.position.clone(), para: new THREE.Vector3(clampX(tio.pos.x + f.x * 1.6), .29, clampZ(tio.pos.z + f.z * 1.6)), t: 0, dur: .6, h: .7, fim: (o) => { o.rotation.set(0, Math.random() * 3, 0); J.chao.push(o); batida(); } }); }
    if (quem) pop('😵 ' + quem, '#fca5a5');
  }
  const clampX = (x) => Math.max(AX0, Math.min(AX1, x)), clampZ = (z) => Math.max(AZ0, Math.min(AZ1, z));

  // um pacote voa sozinho da pilha para o caminhão (ajuda do chat)
  function pacoteVoando(atraso = 0, onChega) {
    const o = novoPacote(); o.visible = false;
    const de = PILHA.clone().add(_a.set((Math.random() - .5) * .5, 1.1, 0)), para = bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .8, 0, -.5));
    J.voos.push({ obj: o, de, para, t: -atraso, dur: 1.4, h: 4.5, gira: true, paraCaminhao: true, fim: (ob) => { tiraPacote(ob); chegouNoCaminhao(); if (onChega) onChega(); } });
  }
  function chegouNoCaminhao() {
    J.feitos++; batida(); desenhaCarga(); placar(); guarda();
    if (J.feitos >= J.meta && !J.fim) fimDoDia();
  }
  // pacote sai do caminhão e volta pra pilha (o chat atrapalhou)
  function pacoteVolta(quem) {
    if (J.feitos <= 0 || J.fim) return tropecar(quem);
    J.feitos--; desenhaCarga(); placar(); guarda();
    const o = novoPacote(); const de = bocaMundo(new THREE.Vector3()), para = PILHA.clone().add(_a.set(0, .6, 0));
    J.voos.push({ obj: o, de, para, t: 0, dur: 1.2, h: 3, gira: true, fim: (ob) => { tiraPacote(ob); desenhaPilha(); } });
    pop('📰 −1 ' + (quem || ''), '#fca5a5');
  }

  // ---------------- fim do dia: o caminhão vai embora e chega outro
  function fimDoDia() {
    J.fim = true; guarda();
    setTimeout(() => {
      if (J.carregando) soltar();
      J.estado = 'comemora'; J.t = 0; anim('comemorando', .2, 1); somFanfarra();
      aviso(`🎉 DIA ${J.nivel} CONCLUÍDO!<small>${J.meta} pacotes no caminhão</small>`, 6000);
    }, 600);
    // fecha as portas e o caminhão sai
    let t = 0; const portas = caminhao.userData.portas, z0 = caminhao.position.z;
    C.anima((dt) => {
      t += dt;
      const k = Math.min(1, t / 1.2); portas.forEach((p, i) => { p.rotation.y = (i ? 1 : -1) * 1.95 * (1 - k); });
      if (t > 2.2) { const tt = t - 2.2; caminhao.position.z = z0 - 2.4 * tt * tt; for (const r of caminhao.userData.rodas) r.rotation.x += dt * tt * 6; }
      if (t > 8) { vaiPraEntregas(); return false; }
    });
  }
  // depois de carregar o caminhão: hora das entregas na mobilete
  function vaiPraEntregas() {
    escurece(() => {
      for (const c of J.chao) tiraPacote(c); J.chao = [];
      J.fase = 'moto'; J.entregas = 0; J.metaE = metaEDo(J.nivel); J.fim = false; J.estado = 'livre';
      caminhao.position.copy(CAMINHAO); caminhao.visible = true;
      moto.entra(); guarda(); placar();
      setTimeout(() => aviso(`🛵 HORA DAS ENTREGAS!<small>meta: ${J.metaE} jornais nas caixas de correio</small>`, 4000), 600);
    });
  }
  // terminou as entregas: comemora na moto e começa o dia seguinte (carregar o caminhão de novo)
  function fimEntregas() {
    J.fim = true; guarda();
    anim('sentado_vitoria', .2, 1); somFanfarra();
    aviso(`🎉 DIA ${J.nivel} CONCLUÍDO!<small>${J.metaE} jornais entregues</small>`, 5500);
    setTimeout(() => escurece(() => { moto.sai(); J.fase = 'jornal'; tio.pos.set((AX0 + AX1) / 2, .16, PEGA.z - 2); tio.yaw = 0; tio.yawAlvo = 0; J.estado = 'livre'; novoDia(); }), 4500);
  }
  // escolher a fase pela página de controle
  function irPara(fase) {
    if (fase === J.fase || !moto) return;
    escurece(() => {
      J.fim = false; J.estado = 'livre';
      if (fase === 'moto') { if (J.carregando) { tiraPacote(J.carregando); J.carregando = null; } for (const c of J.chao) tiraPacote(c); J.chao = []; J.fase = 'moto'; J.metaE = metaEDo(J.nivel); if (J.entregas >= J.metaE) J.entregas = 0; moto.entra(); }
      else { moto.sai(); J.fase = 'jornal'; caminhao.position.copy(CAMINHAO); caminhao.userData.portas.forEach((p, i) => { p.rotation.y = (i ? 1 : -1) * 1.95; }); tio.pos.set((AX0 + AX1) / 2, .16, PEGA.z - 2); tio.yaw = 0; tio.yawAlvo = 0; desenhaPilha(); desenhaCarga(); }
      guarda(); placar();
    });
  }
  function novoDia() {
    J.nivel++; J.meta = metaDo(J.nivel); J.feitos = 0; J.fim = false;
    for (const c of J.chao) tiraPacote(c); J.chao = [];
    guarda(); placar(); desenhaPilha();
    // o caminhão novo chega de ré e estaciona (bip, bip)
    caminhao.userData.portas.forEach((p, i) => { p.rotation.y = (i ? 1 : -1) * 1.95; });
    desenhaCarga();
    let t = 0, bip = 0; const zIni = CAMINHAO.z - 60;
    caminhao.position.set(CAMINHAO.x, 0, zIni);
    C.anima((dt) => {
      t += dt; const k = Math.min(1, t / 6), e = 1 - Math.pow(1 - k, 3);
      if (k < .95 && (bip -= dt) <= 0) { bip = .55; somBip(); }
      caminhao.position.z = zIni + (CAMINHAO.z - zIni) * e; for (const r of caminhao.userData.rodas) r.rotation.x -= dt * (1 - e) * 10;
      if (k >= 1) { aviso(`📰 DIA ${J.nivel}<small>meta: ${J.meta} pacotes</small>`, 3500); return false; }
    });
  }

  // ---------------- movimento do tio (chamado em cada quadro quando ele está livre)
  function mover(dt) {
    if (!J.prontoAnim) { anim('parado'); return; }
    if (J.fase === 'moto' && moto) {
      if (!moto.M.ativo) moto.entra();
      const agora = performance.now();
      if (J.piloto && agora > J.piloto) piloto(false);
      const manual = tecla.w || tecla.a || tecla.s || tecla.d || remoto.w || remoto.a || remoto.s || remoto.d;
      const ent = { w: tecla.w || remoto.w, a: tecla.a || remoto.a, s: tecla.s || remoto.s, d: tecla.d || remoto.d, acao: pedeAcao, piloto: !!J.piloto && !manual && agora - ultimoManual > 1500 };
      pedeAcao = false;
      if (!J.fim) moto.mover(dt, ent); else { tio.pos.copy(moto.M.pos); moto.M.v = Math.max(0, moto.M.v - 8 * dt); }
      return;
    }
    J.t += dt;
    // volta pra área do trabalho se uma cena levou ele pra longe
    if (tio.pos.x < AX0 - .3 || tio.pos.x > AX1 + .3 || tio.pos.z < AZ0 - .3 || tio.pos.z > AZ1 + .3) { tio.pos.x = clampX(tio.pos.x); tio.pos.z = clampZ(tio.pos.z); tio.pos.y = .16; }
    let ix = 0, iz = 0;
    const agora = performance.now();
    if (J.piloto && agora > J.piloto) piloto(false);
    const manual = tecla.w || tecla.a || tecla.s || tecla.d || remoto.w || remoto.a || remoto.s || remoto.d;
    if (J.piloto && !manual && agora - ultimoManual > 1500) { // piloto automático: busca, leva e joga
      const alvo = J.carregando ? ENTREGA : (J.chao[0] ? J.chao[0].position : PEGA);
      const dx = alvo.x - tio.pos.x, dz = alvo.z - tio.pos.z, d = Math.hypot(dx, dz);
      if (J.estado === 'livre' && !J.fim) {
        const chegou = J.carregando ? pertoCaminhao() : (J.chao[0] ? d < 1.1 : pertoPilha() && d < .9);
        if (chegou && restam() + (J.chao.length ? 1 : 0) + (J.carregando ? 1 : 0) > 0) pedeAcao = true;
        else if (d > .15) { ix = dx / d; iz = dz / d; }
      }
    } else {
      ix = (tecla.d || remoto.d) - (tecla.a || remoto.a); iz = (tecla.s || remoto.s) - (tecla.w || remoto.w);
    }
    if (pedeAcao) { pedeAcao = false; acaoBotao(); }
    const k = Math.hypot(ix, iz);
    const livre = J.estado === 'livre' || J.estado === 'pular';
    if (livre && k > .01 && !J.fim) {
      ix /= k; iz /= k;
      const vel = (J.carregando ? 2.5 : 3.0) * (agora < J.boost ? 1.3 : 1);
      tio.pos.x = clampX(tio.pos.x + ix * vel * dt); tio.pos.z = clampZ(tio.pos.z + iz * vel * dt);
      tio.yawAlvo = Math.atan2(ix, iz);
      if (J.estado === 'livre') anim(J.carregando ? 'correndo_com_caixa' : 'correndo', .18, vel / 2.7);
    } else if (J.estado === 'livre') anim(J.carregando ? 'carregando_caixa' : 'parado', .25, 1);
    if (tio.yawAlvo != null) { let d = tio.yawAlvo - tio.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); tio.yaw += d * Math.min(1, dt * 12); }
    // estados com tempo
    if (J.estado === 'pegar') {
      if (J.t > .62 && !J.carregando) {
        if (J.doChao) { const i = J.chao.indexOf(J.doChao); if (i >= 0) J.chao.splice(i, 1); J.carregando = J.doChao; }
        else { J.carregando = novoPacote(); }
        somPapel(); desenhaPilha();
      }
      if (J.t > 1.05) { J.estado = 'livre'; J.doChao = null; }
    } else if (J.estado === 'jogar') {
      if (J.t > .62 && J.carregando) {
        const c = J.carregando; J.carregando = null; somJogar();
        J.voos.push({ obj: c, de: c.position.clone(), para: bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .6, 0, -.4)), t: 0, dur: .6, h: 1.2, gira: true, paraCaminhao: true, fim: (o) => { tiraPacote(o); chegouNoCaminhao(); } });
      }
      if (J.t > 1.15) J.estado = 'livre';
    } else if (J.estado === 'pular') { if (J.t > .85) J.estado = 'livre'; }
    else if (J.estado === 'tropeco') { if (J.t < .9) { tio.pos.x = clampX(tio.pos.x + Math.sin(tio.yaw) * 1.2 * dt); tio.pos.z = clampZ(tio.pos.z + Math.cos(tio.yaw) * 1.2 * dt); } if (J.t > 2.3) J.estado = 'livre'; }
    else if (J.estado === 'comemora') { if (J.t > 2.9) J.estado = 'livre'; }
  }

  // ---------------- todo quadro (depois do esqueleto andar): pacote na mão, voos, caminhão
  const ossos = {};
  tio.obj.traverse(o => { if (o.isBone && /LeftHand$/.test(o.name)) ossos.e = o; if (o.isBone && /RightHand$/.test(o.name)) ossos.d = o; });
  C.anima((dt) => {
    // numa cena (garça, patrão, touro...) ou num movimento do painel: larga o pacote no chão
    if (J.carregando && tio.estado !== 'andar') soltar();
    if (caminhao) caminhao.visible = !tio.caminhao; // a cena do patrão traz o caminhão dela
    if (J.carregando && ossos.e && ossos.d) {
      ossos.e.getWorldPosition(_a); ossos.d.getWorldPosition(_b);
      const c = J.carregando; c.position.copy(_a).add(_b).multiplyScalar(.5);
      c.position.x += Math.sin(tio.yaw) * .06; c.position.z += Math.cos(tio.yaw) * .06; c.position.y += .02;
      c.rotation.set(0, tio.yaw, 0);
    }
    for (let i = J.voos.length - 1; i >= 0; i--) {
      const v = J.voos[i]; v.t += dt; if (v.t < 0) continue;
      v.obj.visible = true;
      const k = Math.min(1, v.t / v.dur);
      v.obj.position.lerpVectors(v.de, v.para, k); v.obj.position.y += Math.sin(Math.PI * k) * v.h;
      if (v.gira) { v.obj.rotation.x += dt * 7; v.obj.rotation.y += dt * 3; }
      if (k >= 1) { J.voos.splice(i, 1); v.fim && v.fim(v.obj); }
    }
    return true;
  });

  // ---------------- presentes e chat
  function presente(f) {
    if (!f || f.tipo !== 'presente') return;
    if (J.fase === 'moto' && moto && moto.presente(f)) return;
    if (f.evento) return; // as cenas (garça, patrão, touro, peruca, voo) continuam do jeito delas
    const nome = (f.nome || '').slice(0, 16), g = String(f.gift || '');
    if (/^gg$/i.test(g.trim())) { // atrapalha: um pacote sai do caminhão (ou ele tropeça)
      if (J.carregando || Math.random() < .5) tropecar(nome); else pacoteVolta(nome);
      return;
    }
    if (J.fim) return;
    const n = Math.max(1, Math.min(restam(), Number(f.valor) || Number(f.qtd) || 1));
    if (!restam()) return;
    const vis = Math.min(n, 8); // no máximo 8 voando; o resto conta junto
    let extra = n - vis;
    for (let i = 0; i < vis; i++) pacoteVoando(i * .18, i === vis - 1 && extra > 0 ? () => { for (; extra > 0; extra--) chegouNoCaminhao(); } : null);
    somPlim(); pop('📰 +' + n + ' ' + nome, '#fde68a');
  }
  function torcida(d) {
    J.boost = performance.now() + 4500; pop('💪 ' + ((d && d.nome) || '').slice(0, 16), '#86efac');
  }

  // ---------------- câmera do jogo: alta, de frente pra rua (a banca no fundo, o caminhão perto)
  function camera(cp, cl) {
    if (J.fase === 'moto' && moto && moto.M.ativo) return moto.camera(cp, cl);
    const cx = CAM_X + (tio.pos.x - CAM_X) * .3; // quase parada de lado: mostra a banca, a calçada e o caminhão
    cp.set(cx, tio.pos.y + 5.4, tio.pos.z + 8.6);
    cl.set(cx - .3, .9, tio.pos.z - 3.4);
    return [cp, cl];
  }
  // dentro da área do jogo não passam pedestres (eles atravessariam o tio)
  const naArea = (x, z) => J.fase === 'jornal' && x > RUA + 3 && x < RUA + 10.5 && z > AZ0 - 8 && z < AZ1 + 4;

  // ---------------- começa
  montaCaminhao(); desenhaPilha(); placar();
  moto = criaMoto(C, { J, anim, pop, aviso, placar, ruido, guarda, fimEntregas: () => fimEntregas() });
  tio.pos.set((AX0 + AX1) / 2, .16, PEGA.z - 2); tio.yaw = 0; tio.yawAlvo = 0;
  setTimeout(() => aviso(`📰 DIA ${J.nivel}<small>carregar o caminhão do jornal</small>`, 4000), 1500);
  if (qs.get('piloto') === '1') setTimeout(() => piloto(true), 2500);
  const api = { mover, camera, presente, torcida, controleRemoto, piloto, naArea, estado: J, RUA, AZ0, AZ1, AX0, AX1,
    irPara, moto: () => moto,
    tropecar: () => tropecar('teste'), ajuda: (n) => presente({ tipo: 'presente', nome: 'teste', valor: n, gift: 'Rose' }), atrapalha: () => presente({ tipo: 'presente', nome: 'teste', gift: 'GG' }), zera: () => { J.nivel = 1; J.feitos = 0; J.meta = metaDo(1); guarda(); desenhaCarga(); desenhaPilha(); placar(); } };
  return api;
}
