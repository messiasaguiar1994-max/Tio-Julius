// =====================================================================
// MODO JOGO: o dono da live controla o Tio (W A S D + ESPAÇO) e ele trabalha
// enquanto conversa com o chat. Fase 1: carregar o caminhão do jornal.
// Abre com ?jogo=1 no endereço do jogo. Sem isso, nada daqui roda.
// =====================================================================

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { criaPresentes, tipoDoPresente } from './presentes.js'; // presentes do jogo: café turbo, pássaro, ventania, carrinho, empilhadeira, festa
import { criaAjudantes } from './ajudantes.js';
import { criaRotulos } from './rotulos.js';
import { criaMalvo, passoDe } from './malvo.js';

// animações da biblioteca (Mixamo) que o tio usa no trabalho
const ANIMS = ['correndo', 'correndo_com_caixa', 'carregando_caixa', 'parado', 'pegando_objeto', 'arremessando', 'pulo', 'tropecando', 'comemorando',
  'pose_sentado_homem', 'caindo_de_cara', 'levantando_do_chao', 'sentado_vitoria', 'sentado_parado', 'sentado_conversando', 'sentado_conversando_2',
  'trotando_frente', 'trotando_de_costas', 'trotando_de_lado_direita', 'trotando_de_lado_esquerda'];
const UMA_VEZ = new Set(['pegando_objeto', 'arremessando', 'pulo', 'tropecando', 'comemorando', 'caindo_de_cara', 'levantando_do_chao', 'sentado_vitoria']);

export function criaTrabalho(C) {
  const { scene, tio, trocar, nodePos, texturaJornal, criaCaminhao, batida, ctxSom, saida, relata, poeira, qs } = C;

  // ---------------- área do trabalho: um quarteirão da rua (calçada + faixa do caminhão)
  const RUA = nodePos(2);                       // eixo da rua (a rua corre no eixo Z)
  // o caminhão fica lá no fundo, de traseira aberta pra câmera (dá pra ver a carga crescendo);
  // a banca com os pacotes fica perto da câmera: o tio pega de frente pra gente e leva pro fundo
  const AX0 = RUA - 9.0, AX1 = RUA + 8.5;       // a rua inteira: calçada da banca, o asfalto e a calçada do outro lado
  // BASQUETE: o cesto transparente gigante fica LÁ NO FUNDO, bem no meio (sempre aparece atrás do tio e do Malvo).
  // Perto da câmera fica um BALDE pequeno cheio de bolas. Eles pegam a bola no balde, correm o quarteirão quase
  // inteiro até a linha de arremesso e arremessam. Correm virados pra onde vão; a câmera fica sempre na frente.
  const BALDE = new THREE.Vector3(RUA + 5.3, .16, nodePos(2) - 12.5);   // o balde com as bolas (ponto de partida)
  const TRASEIRA = BALDE;                                                // (nome antigo) de onde saem as bolas
  const CAMINHAO = new THREE.Vector3(RUA + 1.0, 0, nodePos(2) - 140);   // o caminhão saiu de cena (fica escondido, bem longe)
  const SEM_CAMINHAO = true;
  const CESTO_R = 1.6, CESTO_H = 2.7;
  const CESTO = new THREE.Vector3(RUA + 4.7, .1, nodePos(2) - 42.3);    // o cesto transparente gigante, no fim do percurso
  const BOCA = CESTO;                                                     // pra onde as bolas vão
  const LINHA_Z = CESTO.z + 7.5;                                          // a linha de arremesso, na frente do cesto
  const ENTREGA = new THREE.Vector3(RUA + 5.0, .05, LINHA_Z);             // de onde o tio arremessa
  const PILHA = new THREE.Vector3(BALDE.x, BALDE.y + .7, BALDE.z);       // as bolas lá em cima do balde
  const PEGA = new THREE.Vector3(BALDE.x, .16, BALDE.z - .85);           // onde o tio fica pra pegar a bola (do lado do caminho)
  const POSTE = new THREE.Vector3(RUA + 8.6, 0, BALDE.z - 9);            // o poste verde da ventania (fora do caminho deles)
  const AZ0 = CESTO.z - 3.5, AZ1 = BALDE.z + 6;                           // o quarteirão todo
  // o caminhão é sólido: o tio não atravessa ele
  const CX0 = CAMINHAO.x - 1.55, CX1 = CAMINHAO.x + 1.55, CZ0 = TRASEIRA.z - .35, CZ1 = CAMINHAO.z + 4.3;
  // objetos sólidos da calçada: o tio esbarra e contorna (não atravessa)
  let SOLIDOS = null;
  function solidos() {
    if (SOLIDOS) return SOLIDOS;
    SOLIDOS = [{ x: POSTE.x, z: POSTE.z, r: .5 }, { x: CESTO.x, z: CESTO.z, r: CESTO_R + .3 }, { x: BALDE.x, z: BALDE.z, r: .62 }]; // o poste da ventania, o cesto e o balde
    if (nodePos) for (let j = 0; j <= 4; j++) { const Z = nodePos(j);
      SOLIDOS.push({ x: RUA + 4.3, z: Z + 11.2, r: .5 }, { x: RUA - 4.3, z: Z - 11.2, r: .5 }, // postes de luz
        { x: RUA + 4.3, z: Z + 4.3, r: .45 }, { x: RUA - 4.3, z: Z - 4.3, r: .45 }, // semáforos
        { x: RUA + 4.3, z: Z - 16, r: .6 }); // hidrante
      if (j % 2 === 0) SOLIDOS.push({ x: RUA + 9.55, z: Z + 14, r: .7 }); // caixa de correio azul
    }
    return SOLIDOS;
  }
  function tiraDosObjetos(p, mx, mz) {
    for (const o of solidos()) {
      const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz);
      if (d >= o.r || d < 1e-4) continue;
      const nx = dx / d, nz = dz / d;
      p.x = o.x + nx * o.r; p.z = o.z + nz * o.r; // empurra pra fora
      const ml = Math.hypot(mx || 0, mz || 0);
      if (ml > .01 && (-(mx * nx + mz * nz)) / ml > .9) { const lado = (mx * nz - mz * nx) >= 0 ? 1 : -1; p.x += -nz * lado * .04; p.z += nx * lado * .04; } // de frente: escorrega pro lado pra contornar
    }
  }
  function tiraDoCaminhao(p) {
    if (!(caminhao && caminhao.visible && Math.abs(caminhao.position.z - CAMINHAO.z) < .5)) return;
    if (p.x > CX0 && p.x < CX1 && p.z > CZ0 && p.z < CZ1) {
      const d = [p.x - CX0, CX1 - p.x, p.z - CZ0, CZ1 - p.z], m = Math.min(...d);
      if (m === d[0]) p.x = CX0; else if (m === d[1]) p.x = CX1; else if (m === d[2]) p.z = CZ0; else p.z = CZ1;
    }
  }
  const CAM_X = RUA + 4.0;

  const salvoJ = (() => { try { return JSON.parse(localStorage.getItem('tioTrabalho') || '{}'); } catch { return {}; } })();
  const J = {
    nivel: Math.max(1, salvoJ.nivel | 0) || 1, feitos: Math.max(0, salvoJ.feitos | 0),
    carregando: null, estado: 'livre', t: 0, chao: [], voos: [], fim: false,
    piloto: 0, boost: 0, prontoAnim: false,
  };
  // ao todo: 2000 jornais pra carregar no caminhão e 1000 pra entregar de moto. Cada pacote que o tio leva = 5 jornais.
  const PACOTE = 5;
  const rotulos = criaRotulos(scene);
  const metaDo = () => 2000; // com o Chris ajudando, a carga dobrou
  const metaEDo = () => 1000; // fase 2: 1000 peixes cortados no balde
  // quanto cada presente vale em jornais (por unidade): 1 moeda = 5, até 5 = 10, até 10 = 20, até 30 = 30, acima = 1 por moeda
  const jornaisPorUnidade = (m) => m <= 1 ? 5 : m <= 5 ? 10 : m <= 10 ? 20 : m <= 30 ? 30 : Math.round(m);
  const jornaisDoPresente = (f) => { const q = Math.max(1, Number(f.qtd) || 1); const m = Number(f.moedas) || Math.max(1, Math.round((Number(f.valor) || q) / q)); return jornaisPorUnidade(m) * q; };
  J.meta = metaDo(J.nivel); if (J.feitos >= J.meta) J.feitos = 0;
  J.voando = 0; // jornais voando pro caminhão agora
  J.fase = 'jornal'; // só a fase do caminhão de jornal (a peixaria saiu) J.metaE = metaEDo(J.nivel); J.entregas = Math.min(J.metaE - 1, Math.max(0, salvoJ.entregas | 0));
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
  // ---------------- bola de basquete (laranja, com as costuras pretas)
  const texBola = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#f08a2c'); gr.addColorStop(.5, '#e2701a'); gr.addColorStop(1, '#c95f12'); x.fillStyle = gr; x.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '90,40,0' : '255,190,120'},.18)`; x.fillRect(Math.random() * 256, Math.random() * 128, 1.5, 1.5); }
    x.strokeStyle = '#1b1006'; x.lineWidth = 3.2; x.beginPath(); x.moveTo(0, 64); x.lineTo(256, 64); x.stroke();
    for (const u of [64, 192]) { x.beginPath(); x.moveTo(u, 0); x.lineTo(u, 128); x.stroke(); }
    for (const u of [0, 128]) { x.beginPath(); x.ellipse(u + 64, 64, 34, 64, 0, -Math.PI / 2, Math.PI / 2); x.stroke(); x.beginPath(); x.ellipse(u + 64, 64, 34, 64, 0, Math.PI / 2, Math.PI * 1.5); x.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; })();
  const RB = .15, geoBola = new THREE.SphereGeometry(RB, 16, 11), geoBolaLeve = new THREE.SphereGeometry(RB, 9, 6); // a leve: as muitas do cesto e do baú
  const matBola = new THREE.MeshStandardMaterial({ map: texBola, roughness: .62, metalness: 0 });
  const novoPacote = () => { const m = new THREE.Mesh(geoBola, matBola); m.castShadow = false; scene.add(m); return m; }; // (o nome ficou "pacote", mas agora é uma bola)
  const tiraPacote = (m) => { if (m && m.parent) m.parent.remove(m); };

  // ---------------- pallet com a pilha de pacotes
  const pallet = new THREE.Group(); pallet.position.copy(PILHA); pallet.visible = false; scene.add(pallet); // (a banca de jornal saiu: as bolas ficam no baú)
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
  const pilha = new THREE.InstancedMesh(geoPac, matPac, MAX_PILHA); pilha.position.copy(PILHA); pilha.count = 0; pilha.visible = false; scene.add(pilha);
  const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _qq = new THREE.Quaternion(), _e = new THREE.Euler();
  function slotPilha(i) { const camada = Math.floor(i / 4), k = i % 4; return _p.set((k % 2 ? .27 : -.27), .29 + camada * .27, (k < 2 ? -.2 : .2)); }
  const restam = () => Math.max(0, J.meta - J.feitos - (J.carregando ? PACOTE : 0) - J.chao.length * PACOTE - J.voando);
  // ---------------- o balde com as bolas (vai esvaziando)
  const balde = new THREE.Group(); balde.position.copy(BALDE); scene.add(balde);
  { const plast = new THREE.MeshStandardMaterial({ color: 0xd62828, roughness: .45, metalness: .05, side: THREE.DoubleSide });
    const corpo = new THREE.Mesh(new THREE.CylinderGeometry(.56, .44, .62, 28, 1, true), plast); corpo.position.y = .31; balde.add(corpo);
    const fundo = new THREE.Mesh(new THREE.CircleGeometry(.44, 28), plast); fundo.rotation.x = -Math.PI / 2; fundo.position.y = .02; balde.add(fundo);
    const borda = new THREE.Mesh(new THREE.TorusGeometry(.56, .028, 8, 32), plast); borda.rotation.x = Math.PI / 2; borda.position.y = .62; balde.add(borda);
    const alca = new THREE.Mesh(new THREE.TorusGeometry(.5, .015, 6, 24, Math.PI), new THREE.MeshStandardMaterial({ color: 0x9ca3af, metalness: .6, roughness: .4 })); alca.position.y = .62; alca.rotation.y = Math.PI / 2; balde.add(alca); }
  const MAX_BALDE = 22;
  const noBalde = new THREE.InstancedMesh(geoBolaLeve, matBola, MAX_BALDE); noBalde.count = 0; noBalde.frustumCulled = false; balde.add(noBalde);
  const SLOTS_BALDE = (() => { const L = []; for (let c = 0; c < 3; c++) { const n = [9, 8, 5][c], r = [.33, .27, .14][c], y = .2 + c * .24; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + c; L.push([Math.sin(a) * r, y, Math.cos(a) * r]); } } return L; })();
  // bolas que ainda estão no baú do caminhão (vão diminuindo)
  const MAX_BAU = 72;
  function slotBau(i) { const camada = Math.floor(i / 24), r = i % 24, fila = Math.floor(r / 6), col = r % 6; return _p.set(-.82 + col * .33 + (camada % 2) * .12, .78 + RB + camada * .27, .95 - fila * .42 - (camada % 2) * .1); }
  function desenhaPilha() {
    { const r = restam(), n = r > 0 ? Math.max(1, Math.min(MAX_BALDE, Math.ceil(r / Math.max(1, J.meta) * MAX_BALDE))) : 0; // o balde
      for (let i = 0; i < n; i++) { const [x, y, z] = SLOTS_BALDE[i]; _e.set(i, i * 1.7, 0); _qq.setFromEuler(_e); _m.compose(_p.set(x, y, z), _qq, _s); noBalde.setMatrixAt(i, _m); }
      noBalde.count = n; noBalde.instanceMatrix.needsUpdate = true; }
    if (!carga) return; const n = Math.min(MAX_BAU, Math.ceil(restam() / Math.max(1, J.meta) * MAX_BAU));
    for (let i = 0; i < n; i++) { _e.set((i * 1.7) % 3, (i * 2.3) % 3, 0); _qq.setFromEuler(_e); _m.compose(slotBau(i), _qq, _s); carga.setMatrixAt(i, _m); }
    carga.count = n; carga.instanceMatrix.needsUpdate = true;
  }
  // ---------------- o cesto transparente gigante (vai enchendo de bola)
  const cesto = new THREE.Group(); cesto.position.copy(CESTO); scene.add(cesto);
  { const vidro = new THREE.Mesh(new THREE.CylinderGeometry(CESTO_R, CESTO_R * .94, CESTO_H, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xbfe8ff, transparent: true, opacity: .34, roughness: .08, metalness: .1, side: THREE.DoubleSide, depthWrite: false }));
    vidro.position.y = CESTO_H / 2; vidro.renderOrder = 3; cesto.add(vidro);
    // hastes de metal em volta do vidro (marcam o contorno do cesto de longe)
    { const mh = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: .35, metalness: .6 });
      for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, hs = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, CESTO_H, 6), mh); hs.position.set(Math.sin(a) * CESTO_R * .99, CESTO_H / 2, Math.cos(a) * CESTO_R * .99); cesto.add(hs); }
      for (const y of [CESTO_H * .5]) { const an = new THREE.Mesh(new THREE.TorusGeometry(CESTO_R, .03, 6, 40), mh); an.rotation.x = Math.PI / 2; an.position.y = y; cesto.add(an); } }
    const aro = new THREE.Mesh(new THREE.TorusGeometry(CESTO_R + .02, .055, 10, 48), new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: .4, metalness: .3 })); aro.rotation.x = Math.PI / 2; aro.position.y = CESTO_H; cesto.add(aro);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(CESTO_R * .98, CESTO_R * 1.02, .12, 40), new THREE.MeshStandardMaterial({ color: 0xb8c2cc, roughness: .5, metalness: .3 })); base.position.y = .06; cesto.add(base);
    // rede branca pendurada no aro (só o desenho, por fora)
    const rc = document.createElement('canvas'); rc.width = 256; rc.height = 64; const rx = rc.getContext('2d'); rx.strokeStyle = 'rgba(255,255,255,.95)'; rx.lineWidth = 3;
    for (let i = -64; i < 320; i += 21) { rx.beginPath(); rx.moveTo(i, 0); rx.lineTo(i + 32, 64); rx.stroke(); rx.beginPath(); rx.moveTo(i + 32, 0); rx.lineTo(i, 64); rx.stroke(); }
    const rt = new THREE.CanvasTexture(rc); rt.wrapS = THREE.RepeatWrapping; rt.repeat.set(4, 1);
    const rede = new THREE.Mesh(new THREE.CylinderGeometry(CESTO_R + .03, CESTO_R * .9, .55, 40, 1, true), new THREE.MeshBasicMaterial({ map: rt, transparent: true, side: THREE.DoubleSide, depthWrite: false })); rede.position.y = CESTO_H - .3; rede.renderOrder = 4; cesto.add(rede);
    // tabela de basquete atrás do cesto (deixa ele bem visível lá no fundo)
    const tc = document.createElement('canvas'); tc.width = 256; tc.height = 160; const tx2 = tc.getContext('2d');
    tx2.fillStyle = '#f8fafc'; tx2.fillRect(0, 0, 256, 160); tx2.strokeStyle = '#ff5a1f'; tx2.lineWidth = 10; tx2.strokeRect(8, 8, 240, 144); tx2.strokeRect(84, 70, 88, 64);
    const tt = new THREE.CanvasTexture(tc); tt.colorSpace = THREE.SRGBColorSpace;
    const tabela = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.7, .08), [0, 0, 0, 0, 1, 1].map(k => k ? new THREE.MeshStandardMaterial({ map: tt, roughness: .5 }) : new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: .6 })));
    tabela.position.set(0, CESTO_H + .95, -CESTO_R - .35); cesto.add(tabela);
    for (const sx of [-1.2, 1.2]) { const pe = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, CESTO_H + 1, 10), new THREE.MeshStandardMaterial({ color: 0x374151, roughness: .5, metalness: .5 })); pe.position.set(sx, (CESTO_H + 1) / 2, -CESTO_R - .45); cesto.add(pe); }
  }
  // a linha de arremesso pintada no chão
  { const mt = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .85, depthWrite: false });
    const l1 = new THREE.Mesh(new THREE.PlaneGeometry(5.9, .16), mt); l1.rotation.x = -Math.PI / 2; l1.position.set(RUA + 6.95, .168, LINHA_Z - .45); scene.add(l1);
    const l2 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .16), mt); l2.rotation.x = -Math.PI / 2; l2.position.set(RUA + 2.2, .028, LINHA_Z - .45); scene.add(l2); }
  const SLOTS_CESTO = (() => { const L = [], r = CESTO_R - RB - .04; for (let c = 0; c < 9; c++) { const y = .12 + RB + c * RB * 1.72, cam = []; const d = RB * 2.05;
      for (let x = -r; x <= r; x += d) for (let z = -r; z <= r; z += d * .87) { const xx = x + (Math.round(z / (d * .87)) % 2 ? d / 2 : 0) + (c % 2) * d * .3; if (Math.hypot(xx, z) <= r) cam.push([xx, y, z]); }
      cam.sort(() => Math.random() - .5); L.push(...cam); } return L; })();
  const MAX_CESTO = Math.min(520, SLOTS_CESTO.length);
  const noCesto = new THREE.InstancedMesh(geoBolaLeve, matBola, MAX_CESTO); noCesto.count = 0; noCesto.frustumCulled = false; cesto.add(noCesto);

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
      dob.rotation.y = s * 1.62; portas.push(dob);
    }
    g.userData.portas = portas;
    carga = new THREE.InstancedMesh(geoBolaLeve, matBola, MAX_BAU); carga.count = 0; g.add(carga); // as bolas lá dentro do baú
    g.position.copy(CAMINHAO); g.rotation.y = 0; scene.add(g); caminhao = g; desenhaCarga(); desenhaPilha();
  }
  function slotCarga(i) { const camada = Math.floor(i / 16), r = i % 16, fila = Math.floor(r / 4), col = r % 4; return _p.set(-.8 + col * .53, .78 + camada * .27, .95 - fila * .52); } // do fundo do baú pra porta
  // as bolas que já entraram no cesto (vai enchendo até a boca)
  function desenhaCarga() {
    const n = Math.min(MAX_CESTO, Math.round(J.feitos / Math.max(1, J.meta) * MAX_CESTO));
    for (let i = 0; i < n; i++) { const [x, y, z] = SLOTS_CESTO[i]; _e.set(i * .7, i * 1.3, 0); _qq.setFromEuler(_e); _m.compose(_p.set(x, y, z), _qq, _s); noCesto.setMatrixAt(i, _m); }
    noCesto.count = n; noCesto.instanceMatrix.needsUpdate = true;
    if (caminhao) desenhaPilha();
  }
  const bocaMundo = (out) => out.set(CESTO.x, CESTO.y + CESTO_H + .25, CESTO.z); // a boca do cesto (as bolas caem lá dentro)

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
  function placar() { document.body.classList.toggle('fase-moto', J.fase === 'moto'); if (placa) placa.innerHTML = J.fase === 'moto' ? `🐟 PEIXES <b>${J.entregas}/${J.metaE}</b>` : `🏀 CESTA <b>${J.feitos}/${J.meta}</b>`; }
  // tela preta rapidinha pra trocar de fase
  const fade = document.getElementById('jogo-fade');
  function escurece(fn) { if (!fade) return fn(); fade.classList.add('mostra'); setTimeout(() => { try { fn(); } finally { setTimeout(() => fade.classList.remove('mostra'), 250); } }, 550); }
  function pop(txt, cor) {
    if (!pops) return; const d = document.createElement('div'); d.className = 'pop'; d.textContent = txt; if (cor) d.style.color = cor;
    d.style.left = (40 + Math.random() * 20) + '%'; d.style.marginTop = 'calc(var(--u) * ' + (pops.children.length % 4) * 6 + ')'; pops.appendChild(d); /* vários juntos: um embaixo do outro */ setTimeout(() => d.remove(), 2600);
  }
  function ajuda() {
    aviso(J.fase === 'moto'
      ? '🐟 COMANDOS<small>ESPAÇO dá uma facada (3 facadas = peixe no balde)<br>P piloto automático<br>0 zera o placar</small>'
      : '🏀 COMANDOS<small>W A S D anda · SHIFT corre · ESPAÇO pega a bola no balde / arremessa no cesto / pula<br>P piloto automático · 0 zera o placar</small>', 6000);
  }
  function aviso(txt, ms = 4500) { if (!banner) return; banner.innerHTML = txt; banner.classList.add('mostra'); clearTimeout(aviso.t); aviso.t = setTimeout(() => banner.classList.remove('mostra'), ms); }

  // ---------------- controles: teclado desta tela + controle remoto (página /controle.html)
  const tecla = { w: 0, a: 0, s: 0, d: 0, shift: 0 }, remoto = { w: 0, a: 0, s: 0, d: 0, shift: 0 };
  let pedeAcao = false, ultimoManual = 0, ctrlF = null, ctrlAte = 0;
  const MAPA = { w: 'w', arrowup: 'w', a: 'a', arrowleft: 'a', s: 's', arrowdown: 's', d: 'd', arrowright: 'd', shift: 'shift' };
  addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (MAPA[k]) { tecla[MAPA[k]] = 1; ultimoManual = performance.now(); e.preventDefault(); }
    else if (k === ' ' || k === 'spacebar') { if (!e.repeat) pedeAcao = true; ultimoManual = performance.now(); e.preventDefault(); }
    else if (k === 'p' && !e.repeat) piloto(!J.piloto);
    else if (k === '0' && !e.repeat) zeraTudo(); // 0 = zera o placar (começo de live)
    else if (k === 't' && !e.repeat) ajuda();
    else if (k === '1' && !e.repeat) irPara('jornal');
    else if (k === '2' && !e.repeat) irPara('moto');
  });
  addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); if (MAPA[k]) tecla[MAPA[k]] = 0; });
  addEventListener('blur', () => { tecla.w = tecla.a = tecla.s = tecla.d = 0; });
  function controleRemoto(d) {
    if (!d) return;
    if (d.k && d.k in remoto) { remoto[d.k] = d.v ? 1 : 0; ultimoManual = performance.now(); if (d.v) remoto.t = performance.now(); }
    if (d.acao) { pedeAcao = true; ultimoManual = performance.now(); }
    if ('piloto' in d) piloto(!!d.piloto);
    if (d.fase === 'moto' || d.fase === 'jornal') irPara(d.fase);
    if (d.zera) zeraTudo();
  }
  // live nova: placar do zero (dia 1, caminhão vazio, balde vazio) e volta pra fase do jornal
  function zeraTudo() {
    try { ajud.limpa(); pres.limpa(); } catch { }
    J.nivel = 1; J.feitos = 0; J.meta = metaDo(1); J.entregas = 0; J.metaE = metaEDo(1); J.voando = 0; J.voandoP = 0; J.fim = false;
    if (J.carregando) { tiraPacote(J.carregando); J.carregando = null; } for (const c of J.chao) tiraPacote(c); J.chao = [];
    guarda(); desenhaCarga(); desenhaPilha(); placar();
    if (J.fase !== 'jornal') irPara('jornal');
    aviso('🔄 PLACAR ZERADO<small>dia 1 · cesta vazia</small>', 3000);
  }
  // segurança: se o controle remoto cair com uma tecla apertada, ela solta sozinha
  setInterval(() => { if (remoto.t && performance.now() - remoto.t > 4000 && (remoto.w || remoto.a || remoto.s || remoto.d)) remoto.w = remoto.a = remoto.s = remoto.d = 0; }, 1000);
  function piloto(on) {
    J.piloto = on ? Infinity : 0; // fica ligado até apertar P de novo (sem limite de tempo)
    try { window.__sock && window.__sock.emit('jogoPiloto', { on: !!on, ate: 0 }); } catch { }
    console.log('piloto automático', on ? 'ligado' : 'desligado');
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
  const pertoPilha = () => Math.hypot(tio.pos.x - PEGA.x, tio.pos.z - PEGA.z) < 1.3;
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
  const yawCamera = () => { const c = window.__cam; return c ? Math.atan2(c.position.x - tio.pos.x, c.position.z - tio.pos.z) : 0; };
  function pegar(doChao) {
    tio.__pegarId = (tio.__pegarId || 0) + 1;
    J.estado = 'pegar'; J.t = 0; J.doChao = doChao; viraPara(doChao ? doChao.position : PILHA);
    anim('pegando_objeto', .15, J.cafe && J.cafe.fase === 'turbo' ? 2.3 : 1.6);
  }
  function jogar() { J.estado = 'jogar'; J.t = 0; viraPara(BOCA); anim('arremessando', .15, J.cafe && J.cafe.fase === 'turbo' ? 1.95 : 1.35); }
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
  function pacoteVoando(atraso = 0, n = PACOTE) {
    const o = novoPacote(); o.visible = false; J.voando += n;
    const de = PILHA.clone().add(_a.set((Math.random() - .5) * .5, 1.1, 0)), para = bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .8, 0, -.5));
    J.voos.push({ obj: o, de, para, t: -atraso, dur: 1.4, h: 4.5, gira: true, fim: (ob) => { tiraPacote(ob); J.voando -= n; chegouNoCaminhao(n); } });
  }
  // barulhinho ASMR da bola entrando na cesta: o "chuá" da rede + a bola quicando lá dentro
  let ultCesta = 0;
  function somCesta() {
    const a = ctxSom(); if (!a) return; const ag = performance.now(); if (ag - ultCesta < 90) return; ultCesta = ag;
    const t0 = a.currentTime, n = Math.floor(a.sampleRate * .42), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) { const k = i / n; d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * Math.min(1, k * 2.2)), 1.5) * (1 - k); }
    const src = a.createBufferSource(); src.buffer = b; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = .9;
    f.frequency.setValueAtTime(5200, t0); f.frequency.exponentialRampToValueAtTime(1500, t0 + .4);
    const g = a.createGain(); g.gain.value = .5; src.connect(f); f.connect(g); g.connect(saida()); src.start(t0);
    [0.3, .5, .64].forEach((dt, i) => { const o = a.createOscillator(), g2 = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(150 - i * 18, t0 + dt); o.frequency.exponentialRampToValueAtTime(70, t0 + dt + .12);
      g2.gain.setValueAtTime(0, t0 + dt); g2.gain.linearRampToValueAtTime(.32 / (i + 1), t0 + dt + .008); g2.gain.exponentialRampToValueAtTime(.001, t0 + dt + .16); o.connect(g2); g2.connect(saida()); o.start(t0 + dt); o.stop(t0 + dt + .2); });
  }
  function chegouNoCaminhao(n = PACOTE) {
    J.feitos = Math.min(J.meta, J.feitos + n); somCesta(); desenhaCarga(); placar(); guarda();
    if (J.feitos >= J.meta && !J.fim) fimDoDia();
  }
  // pacote sai do caminhão e volta pra pilha (o chat atrapalhou)
  function pacoteVolta(quem) {
    if (J.feitos <= 0 || J.fim) return tropecar(quem);
    J.feitos--; desenhaCarga(); placar(); guarda();
    const o = novoPacote(); const de = bocaMundo(new THREE.Vector3()), para = PILHA.clone().add(_a.set(0, .6, 0));
    J.voos.push({ obj: o, de, para, t: 0, dur: 1.2, h: 3, gira: true, fim: (ob) => { tiraPacote(ob); desenhaPilha(); } });
    pop('🏀 −1 ' + (quem || ''), '#fca5a5');
  }

  // ---------------- fim do dia: o caminhão vai embora e chega outro
  const chaoY = (x) => Math.abs(x - RUA) < 3.65 ? .02 : .16;
  // festa do caminhão cheio: o tio vai pro meio da calçada (longe dos postes), câmera parada, turma dança, top 3, fala de agradecimento
  function comecaFesta(teste) {
    window.__festaAte = performance.now() + 12500; // o chat espera: só a fala do caminhão cheio
    const spot = new THREE.Vector3(RUA + 6.4, .16, pres.zLivre ? pres.zLivre(tio.pos.z) : tio.pos.z); spot.y = chaoY(spot.x);
    J.festaCam = { cp: new THREE.Vector3(spot.x - 5.6, spot.y + 2.15, spot.z + .3), cl: new THREE.Vector3(spot.x, spot.y + 1.35, spot.z) };
    let foiPraFesta = false;
    setTimeout(() => {
      if (J.carregando) soltar();
      J.estado = 'comemora'; J.t = 0; somFanfarra();
      if (J.cafe) pres.fimCafe();
    }, 600);
    C.anima((dt) => { // anda até o meio da calçada e só então começa a festa
      if (foiPraFesta) return false;
      if (J.estado !== 'comemora' && !teste) return true;
      const dx = spot.x - tio.pos.x, dz = spot.z - tio.pos.z, d = Math.hypot(dx, dz);
      if (d > .15 && J.t < 3) { const s2 = Math.min(d, 3.2 * dt); tio.pos.x += dx / d * s2; tio.pos.z += dz / d * s2; tio.pos.y = chaoY(tio.pos.x); tio.yaw = Math.atan2(dx, dz); anim('correndo', .2); return true; }
      foiPraFesta = true; tio.yaw = Math.atan2(J.festaCam.cp.x - tio.pos.x, J.festaCam.cp.z - tio.pos.z); anim('comemorando', .2, 1);
      J.t = 0; pres.festa();
      const top = Object.entries(J.top || {}).sort((a, b) => ((b[1].d || 0) - (a[1].d || 0) || b[1].n - a[1].n)).slice(0, 5).map(x => x[0]);
      try { window.__sock && window.__sock.emit('jogoFesta', { nomes: top }); } catch { }
      return false;
    });
    if (teste) { J.estado = 'comemora'; J.t = 0; setTimeout(() => { J.festaCam = null; window.__festaAte = 0; if (J.estado === 'comemora') J.estado = 'livre'; }, 12500); }
  }
  function fimDoDia() {
    J.fim = true; guarda();
    comecaFesta();

    // fecha as portas e o caminhão sai
    let t = 0; const portas = caminhao.userData.portas, z0 = caminhao.position.z;
    C.anima((dt) => {
      t += dt;
      const k = Math.min(1, Math.max(0, t - 8.2) / 1.2); portas.forEach((p, i) => { p.rotation.y = (i ? 1 : -1) * 1.62 * (1 - k); });
      const T0 = 9.5; // espera a festa
      if (t > T0) { const tt = t - T0; caminhao.position.z = z0 + 2.4 * tt * tt; for (const r of caminhao.userData.rodas) r.rotation.x += dt * tt * 6; }
      if (t > T0 + 5.5) { escurece(() => { J.festaCam = null; window.__festaAte = 0; tio.pos.set(TRASEIRA.x + 1.4, .02, TRASEIRA.z - 3); tio.yaw = 0; tio.yawAlvo = 0; J.estado = 'livre'; J.top = {}; novoDia(); }); return false; }
    });
  }
  // depois de carregar o caminhão: hora das entregas na mobilete
  function vaiPraEntregas() {
    escurece(() => {
      for (const c of J.chao) tiraPacote(c); J.chao = [];
      J.fase = 'moto'; J.entregas = 0; J.metaE = metaEDo(J.nivel); J.fim = false; J.estado = 'livre';
      caminhao.position.copy(CAMINHAO); caminhao.visible = true;
      moto.entra(); guarda(); placar();
      setTimeout(() => aviso(`🐟 HORA DA PEIXARIA!<small>${J.metaE} peixes pra cortar</small>`, 4000), 600);
    });
  }
  // terminou as entregas: comemora na moto e começa o dia seguinte (carregar o caminhão de novo)
  function fimEntregas() {
    J.fim = true; guarda();
    anim('sentado_vitoria', .2, 1); somFanfarra();
    aviso(`🎉 DIA ${J.nivel} CONCLUÍDO!<small>${J.metaE} peixes no balde</small>`, 5500);
    setTimeout(() => escurece(() => { moto.sai(); J.fase = 'jornal'; tio.pos.set(TRASEIRA.x + 1.4, .02, TRASEIRA.z - 3); tio.yaw = 0; tio.yawAlvo = 0; J.estado = 'livre'; novoDia(); }), 4500);
  }
  // escolher a fase pela página de controle
  function irPara(fase) {
    if (fase === J.fase || !moto) return;
    escurece(() => {
      J.fim = false; J.estado = 'livre';
      if (fase === 'moto') { if (J.carregando) { tiraPacote(J.carregando); J.carregando = null; } for (const c of J.chao) tiraPacote(c); J.chao = []; J.fase = 'moto'; J.metaE = metaEDo(J.nivel); if (J.entregas >= J.metaE) J.entregas = 0; moto.entra(); }
      else { moto.sai(); J.fase = 'jornal'; caminhao.position.copy(CAMINHAO); caminhao.userData.portas.forEach((p, i) => { p.rotation.y = (i ? 1 : -1) * 1.62; }); tio.pos.set(TRASEIRA.x + 1.4, .02, TRASEIRA.z - 3); tio.yaw = 0; tio.yawAlvo = 0; desenhaPilha(); desenhaCarga(); }
      guarda(); placar();
    });
  }
  function novoDia() {
    J.nivel++; J.meta = metaDo(J.nivel); J.feitos = 0; J.fim = false;
    for (const c of J.chao) tiraPacote(c); J.chao = [];
    guarda(); placar(); desenhaPilha();
    // o caminhão novo chega de ré e estaciona (bip, bip)
    caminhao.userData.portas.forEach((p, i) => { p.rotation.y = (i ? 1 : -1) * 1.62; });
    desenhaCarga();
    let t = 0, bip = 0; const zIni = CAMINHAO.z - 60; // chega pelo fundo, andando pra frente
    caminhao.position.set(CAMINHAO.x, 0, zIni);
    C.anima((dt) => {
      t += dt; const k = Math.min(1, t / 6), e = 1 - Math.pow(1 - k, 3);
      if (!SEM_CAMINHAO && k < .95 && (bip -= dt) <= 0) { bip = .55; somBip(); }
      caminhao.position.z = zIni + (CAMINHAO.z - zIni) * e; for (const r of caminhao.userData.rodas) r.rotation.x -= dt * (1 - e) * 10;
      if (k >= 1) { aviso(`🏀 DIA ${J.nivel}<small>${J.meta} pontos pra encher a cesta</small>`, 3500); return false; }
    });
  }

  // ---------------- pausas do piloto automático: ele para de vez em quando (dança, alonga, acena, reclama...)
  const PAUSAS = [
    { tipo: 'danca', clips: ['danca1', 'salsa', 'salsa2', 'cancan', 'silly', 'maraschino', 'robo', 'danca2'], dur: [6, 9], grito: 'pausaDanca', peso: 3 },
    { tipo: 'alonga', clips: ['alongar'], dur: [5.5, 7.5], grito: 'pausaAlonga', peso: 2 },
    { tipo: 'tchau', clips: ['parado'], dur: [3.5, 4.5], grito: 'pausaTchau', peso: 2, tchau: true },
    { tipo: 'comemora', clips: ['comemorando'], dur: [2.9, 2.9], grito: 'pausaComemora', peso: 1 },
    { tipo: 'bravo', clips: ['bravo'], dur: [5, 7], grito: 'pausaBravo', peso: 1.5 },
  ];
  let ultimaPausa = '';
  J.proxPausa = performance.now() + 25e3;
  function comecaPausa(forca) {
    const ops = PAUSAS.filter(p => p.tipo !== ultimaPausa && (!forca || p.tipo === forca));
    const tot = ops.reduce((a, p) => a + p.peso, 0); let r = Math.random() * tot, p = ops[0];
    for (const o of ops) { r -= o.peso; if (r <= 0) { p = o; break; } }
    const clips = p.clips.filter(c => tio.acts[c]); if (!clips.length) return;
    const dur = p.dur[0] + Math.random() * (p.dur[1] - p.dur[0]);
    J.pausa = { tipo: p.tipo, clip: clips[Math.floor(Math.random() * clips.length)], ate: performance.now() + dur * 1000, yaw: (Math.random() - .5) * .9 };
    if (p.tchau) J.tchauAte = J.pausa.ate;
    ultimaPausa = p.tipo;
    if (p.grito && Math.random() < .75) C.grito && C.grito(p.grito);
  }
  // alguém mandou ajudante: o tio para um pouquinho e acena (no máx. 1 vez a cada 12 s)
  let ultimoAceno = 0;
  // reação do tio quando chega ajudante: sorteada a cada vez (imprevisível), nunca a mesma duas vezes seguidas
  const REACOES = [
    { tipo: 'folga', peso: 3 },
    { tipo: 'danca', clips: ['danca1', 'robo', 'maraschino', 'danca2'], dur: [2.8, 3.6], peso: 2 },
    { tipo: 'rebola', clips: ['salsa', 'salsa2', 'cancan', 'silly'], dur: [2.6, 3.4], peso: 2 },
    { tipo: 'pulo', clips: ['saltando'], dur: [2.6, 2.7], peso: 1.5 },
    { tipo: 'comemora', clips: ['comemorando'], dur: [2.8, 2.9], peso: 1.2 },
  ];
  let ultimaReacao = '';
  function acenaAjudante() {
    const a = performance.now(); if (a - ultimoAceno < 6e3) return; ultimoAceno = a; J.acenaPendente = a + 15e3;
    const ops = REACOES.filter(r => r.tipo !== ultimaReacao && (!r.clips || r.clips.some(c => tio.acts[c])));
    let t = Math.random() * ops.reduce((s, r) => s + r.peso, 0), r = ops[0]; for (const o of ops) { t -= o.peso; if (t <= 0) { r = o; break; } }
    J.reacaoAjud = r; ultimaReacao = r.tipo;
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
    if (pres.controlaTio()) { pres.moverTio(dt); return; } // uma cena de presente está mandando no tio
    if (J.tchauAte > performance.now() && !J.carregando && J.estado === 'livre') { anim('parado', .2); const cm = window.__cam; const yc = cm ? Math.atan2(cm.position.x - tio.pos.x, cm.position.z - tio.pos.z) : 0; tio.yawAlvo = yc; let d = yc - tio.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); tio.yaw += d * Math.min(1, dt * 6); return; } // dando tchau: para e vira pra câmera
    if (J.cafe && J.cafe.fase === 'bebe') { // tomando o café: parado, de frente pra câmera
      anim(J.carregando ? 'carregando_caixa' : 'parado', .2); tio.yawAlvo = 0; let d = -tio.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); tio.yaw += d * Math.min(1, dt * 10); return; }
    const turbo = !!(J.cafe && J.cafe.fase === 'turbo');
    if (turbo) J.t += dt * 1.4; // pega e joga bem mais rápido
    // volta pra área do trabalho se uma cena levou ele pra longe
    if (tio.pos.x < AX0 - .3 || tio.pos.x > AX1 + .3 || tio.pos.z < AZ0 - .3 || tio.pos.z > AZ1 + .3) { tio.pos.x = clampX(tio.pos.x); tio.pos.z = clampZ(tio.pos.z); tio.pos.y = .16; }
    let ix = 0, iz = 0;
    const agora = performance.now();
    if (J.piloto && agora > J.piloto) piloto(false);
    const manual = tecla.w || tecla.a || tecla.s || tecla.d || remoto.w || remoto.a || remoto.s || remoto.d;
    // pausas (só no piloto, sem cena, sem pacote na mão)
    if (J.pausa && J.pausa.tipo === 'folga' && J.pausa.patT && agora - J.pausa.patT > 1150 && !J.pausa.junto) { if (J.pausa.juntos && J.pausa.h) { J.pausa.junto = agora; J.pausa.ate = agora + 4000; J.pausa.h.comTio = true; } else J.pausa.ate = 0; } // deu o tapinha: volta a trabalhar (ou vai junto de mãos dadas)
    if (J.pausa && J.pausa.junto && (agora - J.pausa.junto > 3600 || !J.pausa.h || (J.pausa.h.estado !== 'entra' && J.pausa.h.estado !== 'tapinha'))) { if (J.pausa.h) { J.pausa.h.comTio = false; J.pausa.h.maoTio = null; } J.pausa.ate = 0; }
    if (J.pausa && (manual || (!J.piloto && J.pausa.tipo !== 'folga' && J.pausa.tipo !== 'ajudante') || turbo || agora > J.pausa.ate)) { if (J.pausa.banco) scene.remove(J.pausa.banco); J.pausa = null; J.tchauAte = 0; J.proxPausa = agora + 30e3 + Math.random() * 45e3; }
    const podePausar = J.piloto && !manual && !turbo && J.estado === 'livre' && !J.carregando && !J.fim && agora - ultimoManual > 1500;
    const podeDancar = !manual && !turbo && J.estado === 'livre' && !J.carregando && !J.fim && agora - ultimoManual > 2000;
    if (!J.pausa && podeDancar && J.acenaPendente) { // chegou ajudante: o tio dá uma dancinha de alegria (enquanto agradece)
      const rr = J.reacaoAjud; J.reacaoAjud = null;
      if (agora < J.acenaPendente && rr && rr.tipo !== 'folga') { // dança / rebola / pula / comemora, virado pra câmera
        const cl = rr.clips.filter(c => tio.acts[c]); J.pausa = { tipo: 'ajudante', clip: cl[Math.floor(Math.random() * cl.length)], ate: agora + (rr.dur[0] + Math.random() * (rr.dur[1] - rr.dur[0])) * 1000, yaw: (Math.random() - .5) * .6 };
      } else if (agora < J.acenaPendente) { // chegou ajudante: o tio aproveita a folga (senta no pacote, espera ele chegar, tapinha nas costas)
        const banco = new THREE.Group(); for (let i = 0; i < 2; i++) { const m = new THREE.Mesh(geoPac, matPac); m.scale.set(1.1, .85, 1.1); m.position.y = .11 + i * .222; m.rotation.y = i * .25; banco.add(m); }
        banco.position.set(tio.pos.x, tio.pos.y, tio.pos.z); banco.rotation.y = tio.yaw; scene.add(banco); // dois pacotes de jornal viram banquinho
        J.pausa = { tipo: 'folga', clip: tio.acts.sentado_conversando ? 'sentado_conversando' : 'parado', ate: agora + 4200, yaw: 0, banco, t0: agora, juntos: Math.random() < .4 }; // às vezes vão de mãos dadas
      }
      J.acenaPendente = 0;
    }
    if (!J.pausa && podePausar && agora > J.proxPausa && restam() > 0) comecaPausa();
    if (J.pausa && J.pausa.junto && J.pausa.h) { // de mãos dadas: anda do lado do ajudante (e continua respondendo o chat)
      const h = J.pausa.h, rx = Math.cos(h.yaw), rz = -Math.sin(h.yaw); // direita do ajudante
      const ax = h.pos.x + rx * .62, az = h.pos.z + rz * .62, dx = ax - tio.pos.x, dz = az - tio.pos.z, d = Math.hypot(dx, dz);
      if (d > .05) { const s2 = Math.min(d, Math.max(1.2, d * 4) * dt); tio.pos.x = clampX(tio.pos.x + dx / d * s2); tio.pos.z = clampZ(tio.pos.z + dz / d * s2); tio.pos.y = Math.abs(tio.pos.x - RUA) < 3.65 ? .02 : .16; }
      anim(h.andar.timeScale > .05 ? 'andar' : 'parado', .2, 1); let dy = h.yaw - tio.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); tio.yaw += dy * Math.min(1, dt * 6);
      return;
    }
    if (J.pausa && J.pausa.tipo === 'folga') { // de olho no ajudante; quando ele chega, levanta e dá o tapinha
      const tp = ajud.tapinha && ajud.tapinha(), vem = tp || (ajud.vindo && ajud.vindo());
      if (vem && !J.pausa.patT) J.pausa.ate = Math.max(J.pausa.ate, Math.min(J.pausa.t0 + 7000, agora + 400)); // espera o ajudante chegar (no máx. 7 s)
      if (tp || J.pausa.patT) { if (!J.pausa.patT) { J.pausa.patT = agora; J.pausa.ate = Math.max(J.pausa.ate, agora + 1600); } if (tp) J.pausa.h = tp; anim('parado', .15, 1); if (J.pausa.banco) { scene.remove(J.pausa.banco); J.pausa.banco = null; } }
      else anim(J.pausa.clip, .35, 1);
      if (vem) { const yc = Math.atan2(vem.pos.x - tio.pos.x, vem.pos.z - tio.pos.z); tio.yawAlvo = yc; let d = yc - tio.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); tio.yaw += d * Math.min(1, dt * (J.pausa.banco ? 2 : 6)); }
      return;
    }
    if (J.pausa) { // virado pra câmera, fazendo a pausa
      anim(J.pausa.clip, .35, 1);
      const cam = window.__cam, yc = cam ? Math.atan2(cam.position.x - tio.pos.x, cam.position.z - tio.pos.z) + J.pausa.yaw * .5 : J.pausa.yaw; tio.yawAlvo = yc;
      let d = yc - tio.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); tio.yaw += d * Math.min(1, dt * 6);
      return;
    }
    if (turbo || (J.piloto && !manual && agora - ultimoManual > 1500)) { // piloto automático (e o turbo do café): busca, leva e joga
      const alvo = J.carregando ? ENTREGA : (J.chao[0] ? J.chao[0].position : PEGA);
      const dx = alvo.x - tio.pos.x, dz = alvo.z - tio.pos.z, d = Math.hypot(dx, dz);
      if (J.estado === 'livre' && !J.fim) {
        const chegou = J.carregando ? pertoCaminhao() : (J.chao[0] ? d < 1.1 : pertoPilha() && d < .9);
        if (chegou && restam() + (J.chao.length ? 1 : 0) + (J.carregando ? 1 : 0) > 0) pedeAcao = true;
        else if (d > .15) { ix = dx / d; iz = dz / d; }
      }
    } else {
      // teclas relativas à CÂMERA: W = pra dentro da tela, S = pra fora, A = esquerda, D = direita.
      // A direção é "congelada" no começo do toque, pra não mudar enquanto a tecla está apertada.
      const fw = (tecla.w || remoto.w) - (tecla.s || remoto.s), rt = (tecla.d || remoto.d) - (tecla.a || remoto.a);
      if ((fw || rt) && (!ctrlF || agora > ctrlAte)) { const c = window.__cam; let fx = 0, fz = -1; if (c) { fx = tio.pos.x - c.position.x; fz = tio.pos.z - c.position.z; const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l; } ctrlF = [fx, fz]; }
      if (fw || rt) { ctrlAte = agora + 400; J.manualAte = agora + 1800; }
      if (ctrlF) { const [fx, fz] = ctrlF; ix = fx * fw - fz * rt; iz = fz * fw + fx * rt; }
    }
    if (pedeAcao) { pedeAcao = false; acaoBotao(); }
    const k = Math.hypot(ix, iz);
    const livre = J.estado === 'livre' || J.estado === 'pular';
    tio.__andando = livre && k > .01 && !J.fim;
    if (livre && k > .01 && !J.fim) {
      ix /= k; iz /= k;
      // anda normal; segurando SHIFT, corre (o piloto automático corre)
      const corre = turbo || tecla.shift || remoto.shift || (J.piloto && !manual);
      // velocidade parecida com a do Malvo (os dois andam juntos e o chat vê os dois)
      const vel = (J.carregando ? 2.0 : 2.2) * (corre ? 1.15 : 1) * (agora < J.boost ? 1.3 : 1) * (turbo ? 2.6 : 1);
      tio.pos.x = clampX(tio.pos.x + ix * vel * dt); tio.pos.z = clampZ(tio.pos.z + iz * vel * dt); tiraDoCaminhao(tio.pos); tiraDosObjetos(tio.pos, ix, iz); tio.pos.y = Math.abs(tio.pos.x - RUA) < 3.65 ? .02 : .16; // no asfalto ou na calçada (o meio-fio começa antes dos 4 m)
      // anda virado pra onde vai (a câmera é que dá a volta e fica sempre na frente dele)
      tio.yawAlvo = Math.atan2(ix, iz);
      if (J.estado === 'livre') {
        if (J.carregando) anim('correndo_com_caixa', .2, Math.min(2.4, vel / 2.9));
        else anim(tio.acts.trotando_frente ? 'trotando_frente' : 'correndo', .2, Math.min(2.4, vel / 2.6));
      }
    } else if (J.estado === 'livre') { anim(J.carregando ? 'carregando_caixa' : 'parado', .25, 1); if (!J.fim) tio.yawAlvo = yawCamera(); }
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
        const c = J.carregando; J.carregando = null; somJogar(); J.voando += PACOTE;
        J.voos.push({ obj: c, de: c.position.clone(), para: bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .8, 0, (Math.random() - .5) * .8)), t: 0, dur: 1.3, h: 5.5, gira: true, fim: (o) => { tiraPacote(o); J.voando -= PACOTE; chegouNoCaminhao(PACOTE); pop('🏀 +' + PACOTE, '#fde68a'); } });
        pres.pacoteEntregue();
      }
      if (J.t > 1.15) J.estado = 'livre';
    } else if (J.estado === 'pular') { if (J.t > .85) J.estado = 'livre'; }
    else if (J.estado === 'tropeco') { if (J.t < .9) { tio.pos.x = clampX(tio.pos.x + Math.sin(tio.yaw) * 1.2 * dt); tio.pos.z = clampZ(tio.pos.z + Math.cos(tio.yaw) * 1.2 * dt); tiraDosObjetos(tio.pos, 0, 0); } if (J.t > 2.3) J.estado = 'livre'; }
    else if (J.estado === 'comemora') { if (J.t > 2.9 && !J.festaCam) J.estado = 'livre'; if (J.festaCam && J.t > 2.9) anim(['danca1', 'salsa', 'cancan'].find(c => tio.acts[c]) || 'comemorando', .3, 1); }
  }

  // ---------------- ajudantes (cada rosa traz um)
  const ajud = criaAjudantes({ tio: () => tio, folga: () => !!(J.pausa && J.pausa.tipo === 'folga'), vaiTerFolga: () => !!((J.reacaoAjud && J.reacaoAjud.tipo === 'folga') || (J.pausa && J.pausa.tipo === 'folga')), rotaPeixe: () => moto && moto.rotaAjudante, seguraCutelo: (...a) => moto && moto.seguraCutelo && moto.seguraCutelo(...a), somTac: () => moto && moto.somTac && moto.somTac(), rotulos, scene, turma: () => (C.turma && C.turma()), clonaPessoa: C.clonaPessoa, ossosBraco: C.ossosBraco, ikBraco: C.ikBraco, passo: () => tio.passo || 1.5, J, RUA, PILHA, ENTREGA, CAMINHAO, TRASEIRA, CESTO, CESTO_R, LINHA_Z, novoPacote, tiraPacote, bocaMundo, chegouNoCaminhao, somJogar, restam, PACOTE });
  // ---------------- o Malvo: carrega jornal junto com o tio (trabalho comunitário), devagar e se achando
  const A_TRAB = { solidoEm: (x, z, r) => solidos().some(o => Math.hypot(o.x - x, o.z - z) < o.r + r), scene, J, RUA, PILHA, PEGA, ENTREGA, BOCA, CAMINHAO, TRASEIRA, CESTO, CESTO_R, AX0, AX1, AZ0, AZ1, CAIXA: { x0: CX0, x1: CX1, z0: CZ0, z1: CZ1 }, tio: () => tio, novoPacote, tiraPacote, bocaMundo, chegouNoCaminhao, restam, PACOTE, somJogar, ikBraco: C.ikBraco,
    emCena: () => !!(pres && pres.temCena()) || !!J.festaCam || !!window.__cenaAtual, colide: (p, mx, mz) => { tiraDosObjetos(p, mx, mz); tiraDoCaminhao(p); p.x = Math.max(AX0 + .3, Math.min(RUA + 9.6, p.x)); }, chaoY, relata };
  const malvo = criaMalvo(A_TRAB);
  // ---------------- o Chris (filho do tio): trabalha junto, sempre do lado do pai mais longe do Malvo (morre de medo dele)
  const chris = criaMalvo(A_TRAB, { modelo: 'models/chris.glb', nome: 'CHRIS', semPlaca: true, cor: '#7dd3fc', altura: 1.5, lado: -1, dist: 1.25, placaY: .45,
    evita: () => (malvo.pronto() && J.fase === 'jornal' ? malvo.M.pos : null), folga: ['olhando_em_volta', 'trocando_peso_de_perna', 'entediado'], fala: ['conversando', 'apontando', 'nao_irritado'] });
  // ---------------- todo quadro (depois do esqueleto andar): pacote na mão, voos, caminhão
  const _mq = new THREE.Quaternion(), _mv1 = new THREE.Vector3(), _mv2 = new THREE.Vector3(), _mv3 = new THREE.Vector3();
  const maoNaBola = (mao, centro) => { // gira a mão pra os dedos abraçarem a bola (dedos pra frente, palma pra dentro)
    if (!mao || !mao.children.length) return;
    const dedo = mao.children.find(o => /Middle1$/.test(o.name)) || mao.children[0];
    mao.getWorldPosition(_mv1); dedo.getWorldPosition(_mv2); const atual = _mv2.sub(_mv1).normalize();
    _mv3.copy(centro).sub(_mv1); const r = _mv3.length(); _mv3.normalize(); // pulso → centro da bola
    const fw = _mv1.set(Math.sin(tio.yaw), 0, Math.cos(tio.yaw)); const alvo = fw.clone().addScaledVector(_mv3, .55).normalize(); // dedos pra frente, curvando pra bola
    _mq.setFromUnitVectors(atual, alvo); const pq = mao.parent.getWorldQuaternion(new THREE.Quaternion());
    const wq = mao.getWorldQuaternion(new THREE.Quaternion()); wq.premultiply(_mq); mao.quaternion.copy(pq.invert().multiply(wq));
  };
  const ossos = {};
  tio.obj.traverse(o => { if (o.isBone && /LeftHand$/.test(o.name)) ossos.e = o; if (o.isBone && /RightHand$/.test(o.name)) ossos.d = o; });
  const osT = {}; tio.obj.traverse(o => { if (o.isBone) { const n = o.name.replace(/^mixamorig:?/, ''); if (!osT[n]) osT[n] = o; } });
  const _w = new THREE.Vector3(), _wo = new THREE.Vector3(), _wf = new THREE.Vector3();
  C.anima((dt) => {
    try { ajud.update(dt); } catch (e) { relata('ajudantes: ' + e.message); }
    tio.__estadoJ = J.estado; tio.__carregando = !!J.carregando;
    try { malvo.update(dt); } catch (e) { relata('Malvo: ' + e.message); }
    try { chris.update(dt); } catch (e) { relata('Chris: ' + e.message); }
    // tchau (pelo painel): braço direito levantado, abanando
    if (J.fase === 'jornal' && J.tchauAte > performance.now() && !J.carregando && osT.RightArm && C.ikBraco) {
      const a = performance.now(); osT.RightArm.getWorldPosition(_wo);
      _wf.set(-Math.cos(tio.yaw), 0, Math.sin(tio.yaw)); // direita do tio
      _w.copy(_wo).addScaledVector(_wf, .3 + Math.sin(a / 110) * .13).add(_wo.set(Math.sin(tio.yaw) * .12, .45, Math.cos(tio.yaw) * .12));
      C.ikBraco([osT.RightArm, osT.RightForeArm, osT.RightHand], _w, _wf);
    }
    if (J.pausa && J.pausa.banco && osT.Hips) { osT.Hips.getWorldPosition(_w); J.pausa.banco.position.x += (_w.x - J.pausa.banco.position.x) * .3; J.pausa.banco.position.z += (_w.z - J.pausa.banco.position.z) * .3; J.pausa.banco.rotation.y = tio.yaw; }
    if (J.pausa && J.pausa.junto && J.pausa.h && osT.LeftArm && C.ikBraco) { const h = J.pausa.h;
      osT.LeftArm.getWorldPosition(_w); if (h.ossos && h.ossos.Rupperarm) h.ossos.Rupperarm.getWorldPosition(_wo); else _wo.copy(h.pos).setY(h.pos.y + 1.4);
      const m = _w.clone().add(_wo).multiplyScalar(.5); m.y = tio.pos.y + .86; m.x += Math.sin(tio.yaw) * .12; m.z += Math.cos(tio.yaw) * .12;
      _wf.set(Math.cos(tio.yaw), 0, -Math.sin(tio.yaw)); C.ikBraco([osT.LeftArm, osT.LeftForeArm, osT.LeftHand], m, _wf.clone());
      h.maoTio = { p: m, t: performance.now() }; }
    // tapinha nas costas do ajudante
    if (J.pausa && J.pausa.tipo === 'folga' && J.pausa.patT && osT.RightArm && C.ikBraco) { const tp = ajud.tapinha && ajud.tapinha();
      if (tp) { if (tp.osCab) tp.osCab.getWorldPosition(_w); else _w.copy(tp.pos).setY(tp.pos.y + tp.alt);
        const pt = (performance.now() - J.pausa.patT) / 1000; _w.y -= .32 * tp.alt / 1.75 - Math.abs(Math.sin(pt * 11)) * .09; // ombro/costas, batendo
        _wf.set(-Math.cos(tio.yaw), 0, Math.sin(tio.yaw)); C.ikBraco([osT.RightArm, osT.RightForeArm, osT.RightHand], _w, _wf); } }
    // o tio vira a cabeça pra câmera enquanto trabalha (o público vê o rosto dele)
    if (J.fase === 'jornal' && osT.Head && window.__cam && !pres.temCena() && tio.estado === 'andar') {
      const c = window.__cam.position; let a = Math.atan2(c.x - tio.pos.x, c.z - tio.pos.z) - tio.yaw; a = Math.atan2(Math.sin(a), Math.cos(a));
      const alvo = Math.abs(a) < 2.3 ? Math.max(-.85, Math.min(.85, a)) : 0;
      cabecaYaw += (alvo - cabecaYaw) * Math.min(1, dt * 4);
      osT.Head.rotation.y += cabecaYaw * .65; if (osT.Neck) osT.Neck.rotation.y += cabecaYaw * .35;
    }
    // numa cena (garça, patrão, touro...) ou num movimento do painel: larga o pacote no chão
    if (J.carregando && tio.estado !== 'andar') soltar();
    if (caminhao) caminhao.visible = !SEM_CAMINHAO && !tio.caminhao; // no basquete o caminhão saiu de cena (só o balde)
    // andando de costas ou de lado com a bola: as duas mãos seguram a bola na frente do peito
    if (J.carregando && J.estado === 'livre' && osT.LeftArm && osT.RightArm && C.ikBraco) { // as duas mãos encostadas na bola
      osT.LeftArm.getWorldPosition(_w); osT.RightArm.getWorldPosition(_wo); const f = _wf.set(Math.sin(tio.yaw), 0, Math.cos(tio.yaw));
      const m = _w.clone().add(_wo).multiplyScalar(.5).addScaledVector(f, .3); m.y -= .3; const l = new THREE.Vector3(f.z, 0, -f.x);
      J.bolaM = (J.bolaM || new THREE.Vector3()).copy(m); // a bola fica aqui; os pulsos ficam por fora, um de cada lado
      const pe = m.clone().addScaledVector(l, RB + .045).addScaledVector(f, -.05), pd = m.clone().addScaledVector(l, -RB - .045).addScaledVector(f, -.05);
      C.ikBraco([osT.LeftArm, osT.LeftForeArm, osT.LeftHand], pe, l.clone());
      C.ikBraco([osT.RightArm, osT.RightForeArm, osT.RightHand], pd, l.clone().negate());
      maoNaBola(osT.LeftHand, m); maoNaBola(osT.RightHand, m);
    } else J.bolaM = null;
    if (J.carregando && ossos.e && ossos.d) {
      const c = J.carregando;
      if (J.bolaM) c.position.copy(J.bolaM); else {
        ossos.e.getWorldPosition(_a); ossos.d.getWorldPosition(_b); c.position.copy(_a).add(_b).multiplyScalar(.5);
        c.position.x += Math.sin(tio.yaw) * .06; c.position.z += Math.cos(tio.yaw) * .06; c.position.y += .02;
      }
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
  // presente: o tio agradece (a fala dele começa) e logo depois os jornais voam pro caminhão / pras caixas
  function presente(f) {
    if (!f || f.tipo !== 'presente' || f.evento || J.fim) return;
    const q0 = Math.max(1, Number(f.qtd) || 1), m0 = Math.max(1, Number(f.moedas) || 1);
    const tipo0 = f.evJogo || tipoDoPresente(f.gift, m0);
    try { pres.diamantes(f.nome, f.foto, m0 * q0); } catch { } // ranking do dia: diamantes de cada um (inclusive ventania e passarada)
    if (tipo0 !== 'ajudante') { // cena: fura a fila de todo mundo, mas espera a fala atual terminar (não corta no meio)
      pres.presente(f, tipo0); return;
    }
    setTimeout(() => {
      if (f.evento || J.fim) return;
      const q = q0, m = m0, tipo = tipo0;
      // rosa (e qualquer outro presente): um ajudante por diamante, com o nome e a foto de quem mandou
      const usado = ajud.chegam(f, m * q); if (usado <= 0) return; pres.soma(f.nome, f.foto, usado); acenaAjudante();
      const nAj = Math.ceil(usado / PACOTE);
      somPlim(); pop('🙋 ' + (f.nome || '').slice(0, 16) + (nAj > 1 ? ' trouxe ' + nAj + ' ajudantes' : ' trouxe um ajudante') + ' +' + usado + ' 🏀', '#fda4af');
    }, 250);
  }
  function torcida(d) {
    J.boost = performance.now() + 4500; pop('💪 ' + ((d && d.nome) || '').slice(0, 16), '#86efac');
  }

  // ---------------- câmera do jogo: alta, de frente pra rua (a banca no fundo, o caminhão perto)
  // arrastar com o mouse gira a câmera em volta do tio (estilo CS / Call of Duty); a rodinha aproxima e afasta
  const camUser = { ate: 0, pitch: .2, dist: 5.4 }; let arrastando = null;
  addEventListener('mousedown', (e) => { if (e.button !== 0 || !(e.target && e.target.tagName === 'CANVAS')) return; arrastando = { x: e.clientX, y: e.clientY }; e.preventDefault(); });
  addEventListener('mousemove', (e) => {
    if (!arrastando || J.fase !== 'jornal') return;
    const dx = e.clientX - arrastando.x, dy = e.clientY - arrastando.y; arrastando.x = e.clientX; arrastando.y = e.clientY;
    camAng -= dx * .0065; camUser.pitch = Math.max(-.12, Math.min(1.15, camUser.pitch + dy * .0045)); camUser.ate = performance.now() + 10000;
  });
  addEventListener('mouseup', () => { arrastando = null; });
  addEventListener('wheel', (e) => { if (!(e.target && e.target.tagName === 'CANVAS')) return; camUser.dist = Math.max(2.6, Math.min(11, camUser.dist * (1 + Math.sign(e.deltaY) * .08))); camUser.ate = performance.now() + 10000; }, { passive: true });
  let focoAnt = null, camAlvoAnt = null, camAng = -.27, camLadoZ = 1, camT = performance.now(), cabecaYaw = 0;
  function camera(cp, cl) {
    if (J.fase === 'moto' && moto && moto.M.ativo) return moto.camera(cp, cl);
    if (pres.camera(cp, cl)) return [cp, cl]; // câmera da cena do presente
    if (pres.temCena() || J.cafe) { // durante as cenas: o mesmo ângulo de antes (câmera fixa atrás, acompanhando de lado)
      const cx = CAM_X + (tio.pos.x - CAM_X) * .75;
      cp.set(cx, tio.pos.y + 3.6, tio.pos.z + 5.6); cl.set(cx - .3, 1.05, tio.pos.z - 2.6); return [cp, cl];
    }
    if (J.festaCam) { cp.copy(J.festaCam.cp); cl.copy(J.festaCam.cl); return [cp, cl]; } // caminhão cheio: câmera parada mostrando o tio e a turma
    const mf = window.__verMalvo && malvo.pronto() ? malvo.M : null; // só pra teste: câmera só no Malvo (falando, a câmera mostra os dois juntos)
    if (mf) { const fx = Math.sin(mf.yaw), fz2 = Math.cos(mf.yaw); cp.set(Math.max(RUA - 3, mf.pos.x + fx * 3.4), mf.pos.y + 1.75, mf.pos.z + fz2 * 3.4); cl.set(mf.pos.x, mf.pos.y + 1.6, mf.pos.z); return [cp, cl]; }
    { // vários ajudantes dançando / dando tchau ao mesmo tempo: UMA câmera parada mostrando todo mundo (sem ficar pulando de um pro outro)
      const ag = performance.now(), gr = !J.fim && ajud.grupo ? ajud.grupo() : [];
      if (gr.length >= 2) J.grupoAte = ag + 2500; // e segura mais 2,5 s depois que o grupo desfaz
      if (ag < (J.grupoAte || 0)) {
        const G = J.grupoCam || (J.grupoCam = { c: new THREE.Vector3(), d: new THREE.Vector3(0, 0, 1), r: 2, t: 0, novo: true });
        const ps = gr.map(h => h.pos).concat([tio.pos]); const c = new THREE.Vector3(); ps.forEach(p => c.add(p)); c.multiplyScalar(1 / ps.length);
        let r = 1; ps.forEach(p => { r = Math.max(r, Math.hypot(p.x - c.x, p.z - c.z)); });
        const d = new THREE.Vector3(); gr.forEach(h => d.add(_a.set(Math.sin(h.yaw), 0, Math.cos(h.yaw)))); if (d.lengthSq() < .05) d.copy(G.d); d.normalize();
        const dtG = Math.min(.1, (ag - (G.t || ag)) / 1000); G.t = ag;
        if (G.novo || !G.ativo) { G.c.copy(c); G.d.copy(d); G.r = r; window.__corteCam = true; G.novo = false; } // entra no grupo: corte seco uma vez só
        else { const k = Math.min(1, dtG * .8); if (gr.length) { G.c.lerp(c, k); G.d.lerp(d, k * .5).normalize(); } G.r += (Math.max(G.r * .985, r) - G.r) * k; } // bem devagar: a câmera quase parada
        G.ativo = true; focoAnt = 'grupo';
        window.__focoAjud = true; document.body.classList.add('foco-ajud');
        const D = 3.4 + G.r * 2.3;
        cp.set(Math.max(RUA - 3.2, Math.min(RUA + 9.2, G.c.x + G.d.x * D)), 1.9 + G.r * .35, G.c.z + G.d.z * D); cl.set(G.c.x, 1.15, G.c.z);
        foraDoCaminhao(cp); return [cp, cl];
      } else if (J.grupoCam && J.grupoCam.ativo) { J.grupoCam.ativo = false; }
    }
    const fh = !J.fim && ajud.foco && ajud.foco();
    window.__focoAjud = !!fh; document.body.classList.toggle('foco-ajud', !!fh); // o balão do chat desce enquanto a câmera mostra o ajudante (não tampa o nome dele)
    if ((fh || null) !== focoAnt) { focoAnt = fh || null; window.__corteCam = true; } // corte seco ao mostrar/deixar o ajudante (a câmera não atravessa os prédios)
    if (fh && (fh.estado === 'vaiTio' || fh.estado === 'tapinha' || fh.comTio)) { // os dois no quadro: câmera de lado, pelo lado da rua
      const mx = (fh.pos.x + tio.pos.x) / 2, mz = (fh.pos.z + tio.pos.z) / 2; let px = -(fh.pos.z - tio.pos.z), pz = fh.pos.x - tio.pos.x; const pl = Math.hypot(px, pz) || 1; px /= pl; pz /= pl; if (px < 0) { px = -px; pz = -pz; } // pelo lado da calçada (do outro lado está o caminhão)
      cp.set(Math.min(RUA + 9.2, mx + px * 4.3), 1.85, mz + pz * 4.3); cl.set(mx, 1.15, mz); foraDoCaminhao(cp); return [cp, cl]; }
    if (fh) { const fx = Math.sin(fh.yaw), fz2 = Math.cos(fh.yaw); cp.set(fh.pos.x + fx * 2.7, fh.pos.y + 1.65, fh.pos.z + fz2 * 2.7); cl.set(fh.pos.x, fh.pos.y + 1.45, fh.pos.z); /* zoom em quem mandou a rosa */ foraDoCaminhao(cp); return [cp, cl]; } // quem mandou rosa se vê chegando
    // câmera SEMPRE NA FRENTE dos dois (eles andam virados pra onde vão): quando eles viram pra voltar,
    // a câmera dá a volta devagar pelo lado da rua. Na hora do arremesso ela mostra a bola indo pro cesto.
    const agora = performance.now(), dt = Math.min(.1, (agora - camT) / 1000); camT = agora;
    let mx = tio.pos.x, mz = tio.pos.z;
    const mv = malvo.pronto() && J.fase === 'jornal' ? malvo.M.pos : null;
    const cv = chris.pronto() && J.fase === 'jornal' ? chris.M.pos : null;
    let abre = 0; { const ps = [tio.pos]; for (const q of [mv, cv]) if (q && Math.hypot(q.x - tio.pos.x, q.z - tio.pos.z) < 8) ps.push(q);
      if (ps.length > 1) { let sx = 0, sz = 0; ps.forEach(q => { sx += q.x; sz += q.z; }); mx = sx / ps.length; mz = sz / ps.length; ps.forEach(q => { abre = Math.max(abre, 2 * Math.hypot(q.x - mx, q.z - mz)); }); } }
    if (J.estado === 'jogar' || (malvo.M.estado === 'joga') || (chris.M.estado === 'joga')) { if (!(agora < (J.camArremesso || 0))) window.__corteCam = true; J.camArremesso = agora + 1700; } // corte seco pro arremesso
    else if (J.camArremesso && agora > J.camArremesso) { J.camArremesso = 0; window.__corteCam = true; } // e corte seco de volta pra frente deles
    if (agora < (J.camArremesso || 0)) { // arremesso: por trás deles, vendo a bola cair no cesto
      cp.set(mx + 1.1, 2.4, mz + 4.6); cl.set(mx * .55 + CESTO.x * .45, 1.9, mz - 5);
    } else {
      const fz = Math.cos(tio.yaw); if (tio.__andando && Math.abs(fz) > .4) camLadoZ = Math.sign(fz); // só troca de lado andando (pegando a bola no baú, não)
      const mouse = agora < camUser.ate; // câmera no mouse (clicar e arrastar / rodinha): fica onde você deixou por ~10 s
      const alvo = Math.atan2(-.26, .96 * camLadoZ); // na frente deles, um pouco pro lado da rua (o Malvo vai do lado da calçada)
      if (!mouse) { let d = alvo - camAng; d = Math.atan2(Math.sin(d), Math.cos(d)); camAng += d * Math.min(1, dt * 2.6); camUser.pitch += (.22 - camUser.pitch) * Math.min(1, dt * 2); const dAlvo = Math.max(4.6, 3.1 + abre * 1.45); camUser.dist += (dAlvo - camUser.dist) * Math.min(1, dt * 2); } // perto (rosto nítido), mas sempre cabendo os dois
      const D = camUser.dist, hz = Math.cos(camUser.pitch) * D, ox = Math.sin(camAng) * hz, oz = Math.cos(camAng) * hz;
      cp.set(Math.max(RUA - 3.2, Math.min(RUA + 9.2, mx + ox)), Math.max(.6, tio.pos.y + 1.25 + Math.sin(camUser.pitch) * D), Math.max(CESTO.z + CESTO_R + 1.4, mz + oz));
      cl.set(mx - ox * .06, tio.pos.y + 1.15, mz - oz * .06);
    }
    // nunca dentro do cesto
    { const dx = cp.x - CESTO.x, dz = cp.z - CESTO.z, d = Math.hypot(dx, dz), r = CESTO_R + .9; if (d < r) { const k = d > 1e-3 ? r / d : 1; cp.x = CESTO.x + dx * k; cp.z = CESTO.z + (d > 1e-3 ? dz * k : r); } }
    // trava: se a câmera fosse ficar dentro do caminhão (ou rente a ele), sai pelo lado da rua
    foraDoCaminhao(cp);
    return [cp, cl];
  }
  // a câmera nunca fica dentro do caminhão (nem rente a ele): sai pelo lado da calçada
  function foraDoCaminhao(cp) { if (caminhao && caminhao.visible && cp.x > CX0 - .9 && cp.x < CX1 + .9 && cp.z > CZ0 - 1.2 && cp.z < CZ1 + .9) cp.x = CX1 + .9; }
  // dentro da área do jogo não passam pedestres (eles atravessariam o tio)
  const ruaLivre = (x, z) => J.fase === 'jornal' && Math.abs(x - RUA) < 6 && z > AZ0 - 16 && z < AZ1 + 26;
  const naArea = (x, z) => J.fase === 'jornal' && x > RUA - 10.5 && x < RUA + 10.5 && z > AZ0 - 8 && z < AZ1 + 4;

  // ---------------- começa
  montaCaminhao(); desenhaPilha(); placar();
  moto = null;
  const pres = criaPresentes({ nodePos, C, J, scene, tio, anim, pop, aviso, ruido, ctxSom, saida, somJogar, somPlim, novoPacote, tiraPacote, bocaMundo, chegouNoCaminhao, restam, PACOTE, RUA, PILHA, PEGA, ENTREGA, BOCA, CAMINHAO, POSTE, TRASEIRA, CESTO, rotulos,
    criaAve: C.criaAve, mostraCena: C.cenaComecou, cenaAcabou: C.cenaAcabou, agradecimentoFim: C.agradecimentoFim, texturaJornal, grito: (t) => C.grito && C.grito(t), gritoForte: C.gritoForte, efeito: C.efeito, tiraJornais: (n) => { const t = Math.min(J.feitos, n); if (t > 0) { J.feitos -= t; desenhaCarga(); placar(); guarda(); } return t; }, AZ0, AZ1, AX1, montaCarrinho: (n) => ajud.montaCarrinho(n), turma: () => (C.turma && C.turma()), clonaPessoa: C.clonaPessoa, ossosBraco: C.ossosBraco, ikBraco: C.ikBraco, desenhaPilha });
  tio.pos.set(TRASEIRA.x + 1.4, .02, TRASEIRA.z - 3); tio.yaw = 0; tio.yawAlvo = 0;
  setTimeout(() => aviso(`🏀 DIA ${J.nivel}<small>encher a cesta gigante</small>`, 4000), 1500);
  if (qs.get('piloto') === '1') setTimeout(() => piloto(true), 2500);
  const api = { depoisRender: (r) => { if (moto) moto.pip(r); }, mover, camera, presente, torcida, controleRemoto, piloto, naArea, ruaLivre, estado: J, RUA, AZ0, AZ1, AX0, AX1,
    irPara, moto: () => moto, festa: () => comecaFesta(true), agradecimentoFim: (id) => pres.agradecimentoFim(id), aguardandoAgradecimento: () => pres.aguardandoAgradecimento(), tchau: () => { J.tchauAte = performance.now() + 3600; }, pausa: (t) => comecaPausa(t), ajudantes: () => ajud.quantos(), agradeceuAjudante: (nomes) => ajud.agradeceu(nomes), ajudDbg: () => ajud.dbg(), ajudLista: () => ajud._lista && ajud._lista(), malvo: () => malvo, chris: () => chris, malvoDbg: () => malvo.dbg(), solido: (x, z, r) => { solidos().push({ x, z, r }); },
    tropecar: () => tropecar('teste'), ajuda: (n) => presente({ tipo: 'presente', nome: 'teste', valor: n, gift: 'Rose' }), atrapalha: () => presente({ tipo: 'presente', nome: 'teste', gift: 'GG' }), zera: () => { J.nivel = 1; J.feitos = 0; J.meta = metaDo(1); guarda(); desenhaCarga(); desenhaPilha(); placar(); } };
  return api;
}
