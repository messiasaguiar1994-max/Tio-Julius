// =====================================================================
// PRESENTES DO MODO JOGO (fase do jornal) — cada um tem a sua CENA
//   Rosa ............ ajudante (ajudantes.js)
//   Finger Heart .... PASTILHA TURBO: põe a pastilha na boca, zoom, luz amarela + música Aura, e ele vira um raio
//   Tiny Dino ....... VENTANIA: vento estranho, vento forte (anda e não sai do lugar), vento máximo
//                     (se segura no poste na horizontal) e os jornais voam
//   Slow Motion ..... PASSARADA: um enxame de pássaros em cima do tio, cada um leva um jornal e ele corre atrás
//   Capivara ........ CARRINHO DE MÃO: carro freia, sai o "rei da cocada preta" de óculos escuros, dança,
//                     enche o carrinho, despeja no caminhão, dança de novo e vai embora
//   Chapéu e Bigode . EMPILHADEIRA: barulho, ele pergunta o que é isso, a câmera foca quem vem chegando
//                     e bem na hora entra o refrão de Descer pra BC, pausa de 2 s no motorista,
//                     "sai da frente!", passa raspando e derruba o tio
// Outros presentes: 1 ajudante por diamante.
// Só uma cena por vez (as outras esperam na fila). Durante a cena a trilha do jogo para.
// O agradecimento (ou a reclamação) vem quando a cena termina.
// Caminhão cheio = FESTA: fogos, turma dançando e o Top 3 ajudantes do dia.
// =====================================================================
import * as THREE from 'three';
import { tipoJogoPresente } from '../presentes-mapa.js';

// presente -> cena (mapa único em ../presentes-mapa.js, o mesmo do servidor)
export const tipoDoPresente = (gift) => tipoJogoPresente(gift);

export function criaPresentes(P) {
  const { scene, J, tio, PACOTE, RUA, PILHA, ENTREGA, BOCA, CAMINHAO } = P;
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const chaoY = (x) => Math.abs(x - RUA) < 3.65 ? .02 : .16;
  const mat = (cor, r = .6, m = 0, extra = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: r, metalness: m, ...extra });
  const tudo = []; // coisas animadas soltas (update(dt) devolve false quando acaba)
  const os = {}; tio.obj.traverse(o => { if (o.isBone) { const n = o.name.replace(/^mixamorig:?/, ''); if (!os[n]) os[n] = o; } });
  const nomeDe = (f) => (f.nome || '?').slice(0, 24);

  // ---------- quem mais ajudou hoje (Top 3 da festa)
  J.top = J.top || {};
  // diamantes de cada pessoa (é isso que aparece no ranking); os jornais só desempatam
  function diamantes(nome, foto, d) { if (!nome || !(d > 0)) return; const t = J.top[nome] || (J.top[nome] = { foto: '', n: 0, d: 0 }); t.d = (t.d || 0) + d; if (foto) t.foto = foto; }
  function soma(nome, foto, jornais) { if (!nome || !(jornais > 0)) return; const t = J.top[nome] || (J.top[nome] = { foto: '', n: 0 }); t.n += jornais; if (foto) t.foto = foto; }

  // ---------- sons
  const tocar = (url, vol = 1) => { try { const a = new Audio(url); a.volume = vol; a.play().catch(() => { }); return a; } catch { return null; } };
  const somPapel = () => P.ruido(.18, 2600, 1300, .4, .8);
  const somBaque = () => { P.ruido(.4, 300, 60, .7, .8); const a = P.ctxSom(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(110, a.currentTime); o.frequency.exponentialRampToValueAtTime(40, a.currentTime + .25); g.gain.setValueAtTime(.35, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .3); o.connect(g); g.connect(P.saida()); o.start(); o.stop(a.currentTime + .32); };
  const grita = (t) => { if (P.gritoForte) P.gritoForte(t); else P.grito(t); };
  function musica(nome) { tio.musicaCena = nome; window.__cenaJogo = !!nome; }

  // ---------- coisas fixas da rua que ninguém pode atravessar (poste, hidrante, semáforo, caminhão)
  let OBST = null;
  function obstaculos() {
    if (OBST) return OBST;
    OBST = [];
    const nP = P.nodePos;
    if (nP) for (let j = -1; j <= 6; j++) { const Z = nP(j);
      OBST.push({ x: RUA + 4.3, z: Z + 11.2, r: .95 }, { x: RUA - 4.3, z: Z - 11.2, r: .95 }, { x: RUA + 4.3, z: Z + 4.3, r: .9 }, { x: RUA - 4.3, z: Z - 4.3, r: .9 }, { x: RUA + 4.3, z: Z - 16, r: .95 }, { x: RUA + 9.55, z: Z + 14, r: 1.05 }); }
    for (let z = CAMINHAO.z - 3; z <= CAMINHAO.z + 2.6; z += 1.1) OBST.push({ x: CAMINHAO.x, z, r: 1.75 });
    OBST.push({ x: POSTE.x, z: POSTE.z, r: .95, poste: 1 }, { x: PILHA.x, z: PILHA.z, r: 1.5 }); // o poste verde e a banca de jornais
    return OBST;
  }
  // põe pontos de desvio no caminho quando ele passa perto de algum obstáculo
  function desvia(pts, extra = []) {
    const obs = obstaculos().concat(extra);
    for (let it = 0; it < 10; it++) {
      let mudou = false;
      for (let i = 0; i < pts.length - 1 && !mudou; i++) {
        const a = pts[i], b = pts[i + 1], abx = b.x - a.x, abz = b.z - a.z, L2 = abx * abx + abz * abz || 1e-6;
        for (const o of obs) {
          const t = Math.max(0, Math.min(1, ((o.x - a.x) * abx + (o.z - a.z) * abz) / L2)), cx = a.x + abx * t, cz = a.z + abz * t, d = Math.hypot(o.x - cx, o.z - cz);
          if (d < o.r && t > .03 && t < .97) {
            let nx = cx - o.x, nz = cz - o.z, nl = Math.hypot(nx, nz); if (nl < 1e-3) { nx = -abz; nz = abx; nl = Math.hypot(nx, nz); }
            pts.splice(i + 1, 0, V(o.x + nx / nl * (o.r + .35), 0, o.z + nz / nl * (o.r + .35))); mudou = true; break;
          }
        }
      }
      if (!mudou) break;
    }
    return pts;
  }

  // =================================================================== fila de cenas
  const fila = [];
  let cena = null;
  // Trava cena -> agradecimento/reclamação -> próxima cena: quando uma cena
  // acaba, a próxima só começa depois que a fala de agradecimento (ou de
  // reclamação, vento/passaros) de TODOS os remetentes da cena tocou nesta
  // tela. Timeout de segurança libera a fila se a fala não chegar/tocar
  // (voz demorando, tela sem voz, servidor perdeu o pendente...): a cena
  // seguinte nunca fica presa para sempre.
  let esperandoAgradecimento = null; // { ids:Set, timer }
  const NOME_CENA = { cafe: '☕ Café', vento: '🌪️ Ventania', passaros: '🐦 Passarada', carrinho: '🛒 Carrinho', empilhadeira: '🚜 Empilhadeira' };
  function poeNaFila(c) { fila.push(c); if (cena || esperandoAgradecimento || fila.length > 1 || (esperaResp && !(c.presente && c.presente.teste) && (window.__respostasTio || 0) <= esperaResp.base && performance.now() < esperaResp.ate)) { if (NOME_CENA[c.tipo]) P.pop('⏳ ' + NOME_CENA[c.tipo] + ' na fila (' + fila.length + ')', '#fde68a'); } if (!cena && !esperandoAgradecimento) proxima(); } // avisa na tela quando a cena vai esperar a vez
  function liberaAgradecimento() {
    if (!esperandoAgradecimento) return;
    clearTimeout(esperandoAgradecimento.timer); esperandoAgradecimento = null;
    if (!cena) proxima();
  }
  function agradecimentoFim(id) { // jogo.js avisa quando a fala pós-cena terminou
    if (!esperandoAgradecimento || !id) return;
    esperandoAgradecimento.ids.delete(id);
    if (!esperandoAgradecimento.ids.size) liberaAgradecimento();
  }
  let esperaResp = null; // depois de uma cena: a próxima só começa quando o tio responder pelo menos um comentário (ou 30 s sem comentário)
  function proxima() {
    if (fila.length && esperaResp && !(fila[0].presente && fila[0].presente.teste) && (window.__respostasTio || 0) <= esperaResp.base && performance.now() < esperaResp.ate) { // (nos botões de teste não espera)
      if (!proxima.respT) proxima.respT = setTimeout(() => { proxima.respT = 0; if (!cena && !esperandoAgradecimento) proxima(); }, 400); return; }
    if (fila.length) esperaResp = null;
    // a cena tem prioridade na fila, mas NUNCA entra no meio de uma fala: espera a resposta/agradecimento terminar
    if (fila.length && tio.falando) {
      if (proxima.esperando) return;
      proxima.esperando = performance.now(); window.__cenaEsperando = true; // nenhuma fala nova começa enquanto a cena espera
      const tick = () => { if (!tio.falando || performance.now() - proxima.esperando > 25000) { proxima.esperando = 0; window.__cenaEsperando = false; if (!cena && !esperandoAgradecimento) proxima(); } else setTimeout(tick, 200); };
      setTimeout(tick, 200); return;
    }
    cena = fila.shift() || null;
    tio.cenaLivre = !!(cena && cena.prendeTio); // sem carro passando no meio da cena
    if (!cena) { musica(null); return; }
    // a cena é prioridade: corta a fala atual e mostra no balãozinho quem
    // mandou o presente (vale também para cena que estava na fila)
    if (cena.presente && P.mostraCena) try { P.mostraCena(cena.presente); } catch (e) { console.log('balão da cena:', e.message); }
    cena.t = 0; cena.inicio && cena.inicio();
  }
  function acabou() {
    const c = cena; if (!c) return;
    try { c.fim && c.fim(); } catch (e) { console.log('fim da cena:', e.message); }
    if (c.agradece && P.cenaAcabou) try { P.cenaAcabou(); } catch { }
    const remetentes = c.agradece ? [c.presente].concat(c.mais || []).filter(Boolean) : [];
    const itens = remetentes.map(f => ({ id: f.cenaId || null, nome: nomeDe(f), teste: !!f.teste }));
    const sock = window.__sock;
    if (itens.length && sock) try { sock.emit('jogoAgradece', { tipo: c.tipo, itens, nomes: itens.map(i => i.nome) }); } catch { }
    cena = null; musica(null);
    esperaResp = { base: window.__respostasTio || 0, ate: performance.now() + 30000 }; // a próxima cena espera uma resposta do tio
    // segura a próxima cena até agradecer/reclamar com todos os remetentes
    // (café que estendeu o turbo pode ter vários em c.mais). Sem socket
    // conectado (demo/sem servidor) não há fala para esperar: segue o jogo.
    const ids = itens.map(i => i.id).filter(Boolean);
    if (ids.length && sock && sock.connected) {
      const prazo = Math.min(75000, 35000 + 10000 * (ids.length - 1));
      esperandoAgradecimento = { ids: new Set(ids), timer: setTimeout(liberaAgradecimento, prazo) };
      return;
    }
    proxima();
  }
  // o trabalho pergunta se a cena está mandando no tio / na câmera
  const controlaTio = () => !!(cena && cena.prendeTio);
  function moverTio(dt) { if (cena && cena.tio) cena.tio(dt); }
  function camera(cp, cl) { if (cena && cena.cam) return cena.cam(cp, cl); return false; }
  function soltaCarga() { if (J.carregando) { const c = J.carregando; J.carregando = null; return c; } return null; }

  // =================================================================== CAFÉ TURBO (Finger Heart)
  // a pastilha turbo (cada vez de uma cor)
  const CORES_PASTILHA = [0xffd23f, 0x22c55e, 0x3b82f6, 0xf472b6, 0xf97316, 0xa855f7];
  const copo = (() => { const g = new THREE.Group();
    const p = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .014, 18), new THREE.MeshStandardMaterial({ color: 0xffd23f, roughness: .3, emissive: 0x332200 })); p.rotation.x = Math.PI / 2; g.add(p); g.userData.p = p;
    g.visible = false; scene.add(g); return g; })();
  const luz = new THREE.PointLight(0xffd23f, 0, 7, 1.4); scene.add(luz);
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(.35, 1.1, 4.2, 28, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  cone.renderOrder = 6; scene.add(cone);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,240,150,1)'); gr.addColorStop(.4, 'rgba(255,214,63,.55)'); gr.addColorStop(1, 'rgba(255,200,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
  aura.scale.set(2.4, 3.2, 1); aura.renderOrder = 6; scene.add(aura);
  const faiscaG = new THREE.SphereGeometry(.035, 6, 4), faiscaM = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const faiscas = [];
  const somPoder = () => { const a = P.ctxSom(); if (!a) return; [392, 523, 659, 784, 1046].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o.frequency.value = f; const t = a.currentTime + i * .07; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g); g.connect(P.saida()); o.start(t); o.stop(t + .55); }); P.ruido(.6, 300, 3000, .25, .8); };
  const somGole = () => { P.ruido(.08, 3000, 1500, .35, 1.5); setTimeout(() => P.ruido(.12, 1200, 500, .3, 1.8), 220); setTimeout(() => P.ruido(.1, 1300, 600, .25, 1.8), 420); }; // põe na boca e mastiga

  function cenaCafe(f, pacotes) {
    const n = Math.max(1, Math.min(25, pacotes));
    soma(f.nome, f.foto, n * PACOTE);
    // café chegando no meio do turbo: só aumenta o turbo
    if (J.cafe && J.cafe.fase === 'turbo') { J.cafe.falta += n; J.cafe.total = (J.cafe.total || 0) + n; if (J.cafe.total > 10) J.cafe.dobro = true; P.pop('☕ +' + n + ' pacotes no turbo', '#fde68a'); if (cena && cena.tipo === 'cafe') { (cena.mais = cena.mais || []).push(f); if (P.mostraCena) try { P.mostraCena(f); } catch { } } return; }
    
    poeNaFila({ tipo: 'cafe', agradece: nomeDe(f), presente: f, prendeTio: false,
      inicio() { J.cafe = { fase: 'espera', t: 0, falta: n, total: n, dobro: n > 10, quem: [nomeDe(f)], nome: f.nome }; }, // mais de 2 pastilhas: corre no dobro
      update() { return !!J.cafe; }, // acaba quando o turbo termina
      cam(cp, cl) { // zoom de 2 s no rosto dele quando a luz desce
        const c = J.cafe; if (!c || c.fase !== 'bebe' || c.t < 1.0 || c.t > 3.2) return false;
        const fr = _a.set(Math.sin(tio.yaw), 0, Math.cos(tio.yaw));
        const vr = c.var || { lado: 1, zoom: 1.9 }; cp.copy(tio.pos).addScaledVector(fr, vr.zoom).add(_b.set(.35 * vr.lado, 1.75, 0)); cl.copy(tio.pos).add(_b.set(0, 1.5, 0)); return true;
      } });
  }
  function pacoteEntregue() { const c = J.cafe; if (!c || c.fase !== 'turbo') return; c.falta--; if (c.falta <= 0 || P.restam() <= 0) fimCafe(); }
  function fimCafe() { if (!J.cafe) return; J.cafe = null;  }
  function updateCafe(dt) {
    const c = J.cafe, agora = performance.now();
    let brilho = 0;
    if (c) {
      if (c.fase === 'espera') { if (J.estado === 'livre') { c.fase = 'bebe'; c.t = 0; musica('cafe'); copo.userData.p.material.color.setHex(CORES_PASTILHA[Math.floor(Math.random() * CORES_PASTILHA.length)]); c.var = { lado: Math.random() < .5 ? 1 : -1, sacode: .3 + Math.random() * .3, zoom: 1.6 + Math.random() * .6 }; } }
      else if (c.fase === 'bebe') {
        c.t += dt;
        copo.visible = c.t < .62; // some quando entra na boca
        if (os.RightArm && os.Head) {
          tio.obj.updateMatrixWorld(true);
          os.Head.getWorldPosition(_a); const fr = _b.set(Math.sin(tio.yaw), 0, Math.cos(tio.yaw)), dir = _c.set(-Math.cos(tio.yaw), 0, Math.sin(tio.yaw));
          const boca = _a.clone().addScaledVector(fr, .16).add(V(0, -.07, 0));
          const baixo = _a.clone().addScaledVector(fr, .35).addScaledVector(dir, .22).add(V(0, -.55, 0));
          const k = c.t < .5 ? c.t / .5 : c.t < 1.1 ? 1 : Math.max(0, 1 - (c.t - 1.1) / .4);
          P.ikBraco([os.RightArm, os.RightForeArm, os.RightHand], baixo.clone().lerp(boca, k), dir);
          os.RightHand.getWorldPosition(copo.position); copo.position.addScaledVector(fr, .05); copo.rotation.set(0, tio.yaw, 0);
          if (c.t > .55 && !c.gole) { c.gole = 1; somGole(); }
          if (c.t > .7 && c.t < 1.1) { os.Head.rotation.x += Math.abs(Math.sin((c.t - .7) * 24)) * .12; os.Head.updateMatrixWorld(true); } // mastigando
          if (c.t > 1.15 && c.t < 2.1) { const s = Math.sin((c.t - 1.15) * 26) * (c.var ? c.var.sacode : .45) * (1 - (c.t - 1.15) / .95); os.Head.rotation.y += s; os.Head.updateMatrixWorld(true); }
        }
        if (c.t > 1.2 && !c.poder) { c.poder = 1; somPoder(); }
        if (c.t > 3.2) { c.fase = 'turbo'; c.t = 0; copo.visible = false; }
      } else if (c.fase === 'turbo') { c.t += dt; if (c.t > 60) fimCafe(); }
      brilho = c.fase === 'bebe' ? Math.max(0, Math.min(1, (c.t - 1.15) / .4)) : c.fase === 'turbo' ? 1 : 0;
    } else copo.visible = false;
    const p = tio.obj.position;
    luz.intensity += ((brilho ? 9 + Math.sin(agora / 70) * 2 : 0) - luz.intensity) * Math.min(1, dt * 8);
    luz.position.set(p.x, p.y + 2.6, p.z + .3);
    cone.material.opacity += (brilho * .22 - cone.material.opacity) * Math.min(1, dt * 8); cone.visible = cone.material.opacity > .01; cone.position.set(p.x, p.y + 2.1, p.z);
    aura.material.opacity += (brilho * .75 - aura.material.opacity) * Math.min(1, dt * 8); aura.visible = aura.material.opacity > .01; aura.position.set(p.x, p.y + 1.05, p.z);
    if (brilho > .5 && Math.random() < dt * 40) { const m = new THREE.Mesh(faiscaG, faiscaM); m.position.set(p.x + (Math.random() - .5) * .8, p.y + Math.random() * 1.8, p.z + (Math.random() - .5) * .8); scene.add(m); faiscas.push({ m, t: 0, v: .6 + Math.random() }); }
    for (let i = faiscas.length - 1; i >= 0; i--) { const s = faiscas[i]; s.t += dt; s.m.position.y += s.v * dt; s.m.scale.setScalar(Math.max(.01, 1 - s.t / .7)); if (s.t > .7) { scene.remove(s.m); faiscas.splice(i, 1); } }
  }

  // =================================================================== VENTANIA (Tiny Dino)
  // o poste da calçada onde ele se segura
  const POSTE = V(RUA + 4.35, 0, PILHA.z - 6.5);
  { const g = new THREE.Group(); const verde = mat(0x1f3a2c, .5, .4);
    const haste = new THREE.Mesh(new THREE.CylinderGeometry(.06, .09, 3.8, 10), verde); haste.position.y = 1.9; g.add(haste);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, .35, 10), verde); base.position.y = .32; g.add(base);
    const braco = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .7, 8), verde); braco.rotation.z = Math.PI / 2; braco.position.set(-.3, 3.7, 0); g.add(braco);
    const lamp = new THREE.Mesh(new THREE.ConeGeometry(.22, .3, 12, 1, true), mat(0x111111, .5, .3, { side: THREE.DoubleSide })); lamp.position.set(-.62, 3.55, 0); g.add(lamp);
    const lb = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff1b8 })); lb.position.set(-.62, 3.45, 0); g.add(lb);
    g.position.set(POSTE.x, .16, POSTE.z); scene.add(g);
    // fora da ventania, o poste some quando fica entre a câmera e o tio (não tampa o rosto dele)
    P.C.anima(() => { const c = window.__cam; if (!c) return; if (cena && cena.tipo === 'vento') { g.visible = true; return; }
      const ax = c.position.x, az = c.position.z, bx = tio.pos.x - ax, bz = tio.pos.z - az, L2 = bx * bx + bz * bz || 1;
      const t = Math.max(0, Math.min(1, ((POSTE.x - ax) * bx + (POSTE.z - az) * bz) / L2)), d = Math.hypot(ax + bx * t - POSTE.x, az + bz * t - POSTE.z);
      g.visible = !(d < .7 && t > .05 && t < .97); }); }
  const folhaG = new THREE.PlaneGeometry(.34, .42);
  let folhaM = null;
  function folhasVoando(origem, n, forca = 1, dur = 5) {
    if (!folhaM) folhaM = new THREE.MeshStandardMaterial({ map: P.texturaJornal(), roughness: .9, side: THREE.DoubleSide });
    const folhas = [];
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(folhaG, folhaM); m.position.copy(origem).add(_a.set((Math.random() - .5) * .5, Math.random() * .4, (Math.random() - .5) * .5));
      m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6); scene.add(m);
      folhas.push({ m, v: V(-(2 + Math.random() * 5) * forca, (1 + Math.random() * 3) * forca, (Math.random() - .5) * 4), r: V(Math.random() * 8, Math.random() * 8, Math.random() * 8), atraso: Math.random() * dur * .5 });
    }
    let t = 0;
    tudo.push({ update(dt) {
      t += dt;
      for (const fo of folhas) {
        if (t < fo.atraso) continue;
        fo.v.x += (-2.4 + Math.sin(t * 3 + fo.atraso * 9) * 2) * forca * dt; fo.v.y += (Math.sin(t * 5 + fo.atraso * 7) * 3 - 1) * dt; fo.v.z += Math.cos(t * 4 + fo.atraso * 5) * 2 * dt;
        fo.m.position.addScaledVector(fo.v, dt); if (fo.m.position.y < .2) { fo.m.position.y = .2; fo.v.y = Math.abs(fo.v.y) * .4; }
        fo.m.rotation.x += fo.r.x * dt; fo.m.rotation.y += fo.r.y * dt; fo.m.rotation.z += fo.r.z * dt;
      }
      if (t > dur + 1.5) { for (const fo of folhas) scene.remove(fo.m); return false; }
      return true;
    } });
  }
  // o vento arranca pacotes de jornal do caminhão e da banca e leva embora
  function pacotesVoando(n, wz = -1) {
    const tirados = P.tiraJornais ? P.tiraJornais(n * PACOTE) : 0; // sai do placar do caminhão
    const deCaminhao = Math.ceil(tirados / PACOTE), lista = [];
    for (let i = 0; i < n; i++) {
      const pc = P.novoPacote(); const doCaminhao = i < deCaminhao;
      const de = doCaminhao ? P.bocaMundo(new THREE.Vector3()).add(V((Math.random() - .5) * .8, .2, 0)) : PILHA.clone().add(V(-.3, .9 + Math.random() * .4, (Math.random() - .5) * .6));
      pc.position.copy(de);
      const v = V((RUA - de.x) * .14 + (Math.random() - .5) * .6, 2.2 + Math.random() * 1.2, wz * (2.8 + Math.random() * 1.6)), r = V(Math.random() * 4, Math.random() * 4, Math.random() * 4); // voa pela rua (não entra nos prédios)
      let t = -i * .18; lista.push(pc);
      tudo.push({ update(dt) { t += dt; if (t < 0) return true; v.x += (RUA - pc.position.x) * .08 * dt; v.y += (Math.sin(t * 2 + i) * 1.3 - .35) * dt; v.z += wz * .3 * dt; pc.position.addScaledVector(v, dt); pc.rotation.x += r.x * dt; pc.rotation.y += r.y * dt; pc.rotation.z += r.z * dt; if (t > 13) { P.tiraPacote(pc); return false; } return true; } });
    }
    if (tirados > 0) P.pop('🌪️ -' + tirados + ' 📰', '#93c5fd');
    return lista;
  }
  function cenaVento(f) {
    
    let somV = null, de = null, gritou = {}, perdeu = false;
    poeNaFila({ tipo: 'vento', agradece: nomeDe(f), presente: f, prendeTio: true, leva: 6, wz: Math.random() < .5 ? -1 : 1,
      inicio() { musica('silencio'); somV = tocar('sons/cena_vento.mp3', .55); de = tio.pos.clone(); }, // vento mais baixo: quem tem que aparecer é a voz dele
      update() {
        const t = this.t;
        if (t > .6 && !gritou.a) { gritou.a = 1; grita('ventoEstranha'); }
        if (t > 3 && !perdeu) { perdeu = true; const c = soltaCarga(); if (c) { const o = c.position.clone(); P.tiraPacote(c); folhasVoando(o, 18, 1.2, 4); } folhasVoando(PILHA.clone().add(_a.set(-.3, 1.1, 0)), 14, .9, 5); }
        if (t > 3.4 && !gritou.b) { gritou.b = 1; grita('ventoForte'); }
        if (t > 7 && !gritou.c) { gritou.c = 1; folhasVoando(PILHA.clone().add(_a.set(-.3, 1.2, 0)), 30, 1.6, 5); this.voam = pacotesVoando(this.leva, this.wz); }
        if (t > 7.6 && !gritou.d) { gritou.d = 1; grita('ventoPoste'); }
        if (t > 10.2 && !gritou.e) { gritou.e = 1; grita('ventoLevou'); }
        if (t > 14.6 && !gritou.f) { gritou.f = 1; grita('ventoLevou2'); }
        return t < 19.5;
      },
      tio(dt) {
        const t = this.t;
        if (t < 3) { // vento estranho: para e olha em volta
          P.anim(J.carregando ? 'carregando_caixa' : 'parado', .25); tio.yaw = Math.sin(t * 2.2) * .9 + Math.PI / 2;
        } else if (t < 7) { // vento forte: anda contra o vento (pra +x) mas é empurrado até o poste
          P.anim('andar', .2, 1.25); tio.yaw = Math.PI / 2;
          const k = Math.min(1, (t - 3) / 4), alvo = _a.set(POSTE.x + .55, 0, POSTE.z + .1);
          tio.pos.x = de.x + (alvo.x - de.x) * k; tio.pos.z = de.z + (alvo.z - de.z) * k; tio.pos.y = chaoY(tio.pos.x);
        } else if (t < 12) { P.anim('correndo', .2, .55); } // segurando no poste (a pose é feita depois do esqueleto)
        else if (t < 12.15) { P.anim('caindo_de_cara', .1, 1.4); tio.pos.set(POSTE.x - 1.2, chaoY(POSTE.x - 1.2), POSTE.z); tio.yaw = -Math.PI / 2; }
        else if (t > 13.4 && t < 13.6) P.anim('levantando_do_chao', .15, 1.3);
        else if (t > 14.2) { P.anim('parado', .3); tio.yaw = Math.atan2(-.7, this.wz) + Math.sin(t * 2) * .12; } // olhando os jornais indo embora
      },
      pose() { // vento máximo: na horizontal, segurando no poste com uma mão (igual a foto)
        const t = this.t;
        if (t > 14.2 && os.Head) { const k = Math.min(1, (t - 14.2) / .6); os.Head.rotation.x -= .5 * k; if (os.Neck) os.Neck.rotation.x -= .2 * k; os.Head.updateMatrixWorld(true); return; } // olhando pro céu
        if (t < 7 || t > 12) return;
        const k = Math.min(1, (t - 7) / .5), osc = Math.sin(t * 11) * .1 + Math.sin(t * 17) * .05;
        tio.obj.position.set(POSTE.x - 2.05 * k + (tio.pos.x - POSTE.x) * (1 - k), .16 + 1.35 * k + Math.sin(t * 13) * .06 * k, POSTE.z + .08);
        tio.obj.rotation.set(0, 0, 0); tio.obj.rotateZ((-Math.PI / 2 + osc) * k);
        tio.obj.updateMatrixWorld(true);
        if (os.RightArm) P.ikBraco([os.RightArm, os.RightForeArm, os.RightHand], V(POSTE.x - .05, 1.55, POSTE.z + .12), V(0, 0, 1));
        if (os.LeftArm) P.ikBraco([os.LeftArm, os.LeftForeArm, os.LeftHand], V(POSTE.x - .3, 1.15 + Math.sin(t * 9) * .2, POSTE.z + .5), V(0, -1, 0));
      },
      cam(cp, cl) {
        const t = this.t;
        if (t > 13.9 && t < 17.2 && this.voam && this.voam.length) { // os jornais indo embora com o vento
          const c = _c.set(0, 0, 0); let k = 0; for (const pc of this.voam) if (pc.parent) { c.add(pc.position); k++; }
          if (k) { c.multiplyScalar(1 / k); cp.set(Math.max(RUA - 2, Math.min(RUA + 2, c.x)), Math.max(2, c.y - 2.4), c.z - this.wz * 8); cl.copy(c); return true; } // do meio da rua, olhando os jornais subindo
        }
        if (t > 17.2 && t < 19.5) { const fr = _a.set(Math.sin(tio.yaw), 0, Math.cos(tio.yaw)); cp.copy(tio.pos).addScaledVector(fr, 2.5).add(_b.set(0, 1.05, 0)); cl.copy(tio.pos).add(_b.set(0, 1.9, 0)); return true; } // o tio, de frente, olhando pro céu
        if (t < 6.8 || t > 12.3) return false;
        const v = this.var || (this.var = { cx: -1.8 + Math.random() * 1.4, cy: 1.6 + Math.random() * .8, cz: 4.2 + Math.random() * 1.8 }); cp.set(POSTE.x + v.cx, v.cy, POSTE.z + v.cz); cl.set(POSTE.x - 1.1, 1.35, POSTE.z); return true;
      },
      fim() { tio.obj.rotation.set(0, 0, 0); if (somV) { try { somV.pause(); } catch { } } } });
  }

  // =================================================================== PASSARADA (Slow Motion)
  function cenaPassaros(f) {
    // 4 etapas: 0 = o tio vê a nuvem de pássaros chegando no céu  1 = eles perturbam o tio
    //           2 = vão na banca e roubam os jornais             3 = fogem com os jornais e o tio corre atrás
    const aves = []; let somT = 0, roubou = false, sp = null;
    const etapa = (t) => t < 3.6 ? 0 : t < 7.8 ? 1 : t < 12.4 ? 2 : 3;
    poeNaFila({ tipo: 'passaros', agradece: nomeDe(f), presente: f, prendeTio: true,
      inicio() {
        musica('silencio');
        const c = soltaCarga(); if (c) P.tiraPacote(c); // derruba o que estava carregando
        const v = this.var = { n: 10 + Math.floor(Math.random() * 7), dir: Math.random() < .6 ? -1 : 1, lado: Math.random() < .5 ? 1 : -1,
          bz: (Math.random() < .5 ? 1 : -1) * (1.9 + Math.random() * .9), mz: (Math.random() - .5) * 2.4, md: 4.4 + Math.random() * 1.2 };
        tio.yaw = -Math.PI / 2; // virado pra rua
        for (let i = 0; i < v.n; i++) {
          const ave = P.criaAve(); if (!ave) break; ave.scale.multiplyScalar(.42); scene.add(ave);
          ave.position.set(tio.pos.x - 30 - Math.random() * 10, 14 + Math.random() * 5, tio.pos.z + (Math.random() - .5) * 12);
          aves.push({ ave, fase: Math.random() * 6, r: .9 + Math.random() * 1.1, h: 2.05 + Math.random() * 1.1, v: 1.6 + Math.random() * 1.4, pac: null, sai: null,
            atraso: Math.random() * .9, slot: V(PILHA.x - .55 + Math.random() * .75, 1.3 + Math.random() * .6, PILHA.z + (Math.random() - .5) * 1.3) });
        }
        sp = P.rotulos.pega(nomeDe(f), f.foto || ''); scene.add(sp);
      },
      update(dt) {
        const t = this.t, et = etapa(t), v = this.var;
        somT -= dt; if (t > 2.6 && t < 12 && somT <= 0) { somT = .18 + Math.random() * .3; if (P.efeito) P.efeito('garca', .7); }
        if (t > .5 && !this.g0) { this.g0 = 1; grita('passarosCeu'); }
        if (t > 3.9 && !this.g1) { this.g1 = 1; grita('passaros'); }
        if (t > 6.1 && !this.g2) { this.g2 = 1; grita('passaros2'); }
        if (t > 8.5 && !this.g3) { this.g3 = 1; grita('passarosBanca'); }
        if (t > 12.8 && !this.g4) { this.g4 = 1; grita('passarosFoge'); }
        if (t > 10.2 && !roubou) { roubou = true; const tir = P.tiraJornais ? P.tiraJornais(10 * PACOTE) : 0; if (tir > 0) P.pop('🐦 -' + tir + ' 📰', '#93c5fd'); }
        if (et === 3 && !this.saiu) { // todo mundo foge junto, cada um com o seu jornal
          this.saiu = 1;
          for (const b of aves) { if (!b.pac) { b.pac = P.novoPacote(); b.pac.scale.setScalar(.55); } b.sai = V(PILHA.x - 14 - Math.random() * 14, 8 + Math.random() * 6, PILHA.z + v.dir * (50 + Math.random() * 25)); b.vs = 5.2 + Math.random() * 1.8; }
        }
        const agora = performance.now();
        for (const b of aves) {
          let alvo, vel;
          if (et === 0) { alvo = _a.set(tio.pos.x - .4 + Math.cos(b.fase) * b.r, b.h + 1.1, tio.pos.z + Math.sin(b.fase) * b.r); vel = t < 1.6 ? 4 : 13; }
          else if (et === 1) { b.fase += dt * b.v; alvo = _a.set(tio.pos.x + Math.cos(b.fase) * b.r, b.h + Math.sin(b.fase * 2.3) * .25, tio.pos.z + Math.sin(b.fase) * b.r); vel = 9; }
          else if (et === 2) {
            if (t < 7.8 + b.atraso) { b.fase += dt * b.v; alvo = _a.set(tio.pos.x + Math.cos(b.fase) * b.r, b.h, tio.pos.z + Math.sin(b.fase) * b.r); vel = 9; }
            else { alvo = _a.copy(b.slot); alvo.y += Math.sin(agora / 150 + b.fase) * .07; vel = 10; }
            if (!b.pac && b.ave.position.distanceTo(b.slot) < .3) { b.pac = P.novoPacote(); b.pac.scale.setScalar(.55); somPapel(); } // bicou e pegou um pacote da banca
          } else { alvo = b.sai; vel = b.vs; }
          const d = _b.subVectors(alvo, b.ave.position), dist = d.length();
          b.ave.position.addScaledVector(d.normalize(), Math.min(dist, vel * dt));
          if (dist > .05) b.ave.lookAt(alvo);
          const bate = Math.sin(agora / 45 + b.fase * 3) * .8;
          if (b.ave.userData.asas) for (const [piv, s] of b.ave.userData.asas) piv.rotation.z = s * bate;
          if (b.ave.userData.flap) b.ave.userData.flap.value = bate;
          if (b.pac) b.pac.position.copy(b.ave.position).add(_c.set(0, -.3, 0));
        }
        if (sp) sp.position.copy(tio.pos).add(_a.set(0, 3.3, 0));
        return t < 18;
      },
      tio(dt) {
        const t = this.t, et = etapa(t), v = this.var;
        if (et === 0) { P.anim('parado', .25); tio.yaw = -Math.PI / 2 + Math.sin(t * 1.4) * .12; } // olhando o céu, atordoado
        else if (et === 1) { P.anim('parado', .2); tio.yaw += Math.sin(t * 7) * dt * 6; }
        else if (et === 2) {
          if (t < 8.6) { P.anim('parado', .2); tio.yaw = Math.atan2(PILHA.x - tio.pos.x, PILHA.z - tio.pos.z); }
          else { // corre pra banca tentar salvar os jornais
            const ax = PILHA.x - 1.9, az = PILHA.z + v.bz, dx = ax - tio.pos.x, dz = az - tio.pos.z, d = Math.hypot(dx, dz);
            if (d > .15) { const s = Math.min(d, 5 * dt); tio.pos.x += dx / d * s; tio.pos.z += dz / d * s; tio.yaw = Math.atan2(dx, dz); P.anim('correndo', .2, 1.25); this.naBanca = false; }
            else { P.anim('parado', .2); tio.yaw = Math.atan2(PILHA.x - tio.pos.x, PILHA.z - tio.pos.z); this.naBanca = true; }
            tio.pos.y = chaoY(tio.pos.x);
          }
        } else if (t < 16.8) { // corre atrás deles, xingando
          const dz = v.dir; this.naBanca = false; P.anim('correndo', .2, 1.3); tio.yaw = dz < 0 ? Math.PI : 0;
          tio.pos.z = Math.max(P.AZ0 + .5, Math.min(P.AZ1 - .5, tio.pos.z + dz * 4.4 * dt)); tio.pos.y = chaoY(tio.pos.x);
        } else P.anim('parado', .3);
      },
      pose() {
        const t = this.t, et = etapa(t); if (!os.RightArm || !os.Head) return;
        if (et === 0) { // cabeça pra cima, olhando a nuvem de pássaros
          os.Head.rotation.x -= Math.min(1, t / .7) * .55; os.Head.rotation.y += Math.sin(t * 2.3) * .14;
          if (os.Neck) os.Neck.rotation.x -= Math.min(1, t / .7) * .25; os.Head.updateMatrixWorld(true); return;
        }
        if (!(et === 1 || (et === 2 && this.naBanca))) return; // espantando os pássaros: braços pra cima, abanando
        tio.obj.updateMatrixWorld(true);
        os.Head.getWorldPosition(_a);
        const dir = _b.set(-Math.cos(tio.yaw), 0, Math.sin(tio.yaw)).clone();
        P.ikBraco([os.RightArm, os.RightForeArm, os.RightHand], _a.clone().addScaledVector(dir, .35 + Math.sin(t * 13) * .25).add(V(0, .35 + Math.cos(t * 11) * .2, 0)), dir.clone());
        P.ikBraco([os.LeftArm, os.LeftForeArm, os.LeftHand], _a.clone().addScaledVector(dir, -.35 - Math.sin(t * 12 + 1) * .25).add(V(0, .3 + Math.cos(t * 10) * .2, 0)), dir.clone().negate());
      },
      cam(cp, cl) {
        const t = this.t, et = etapa(t), v = this.var || { lado: 1, bz: 2, mz: 0, md: 5, dir: -1 };
        if (et === 0) { cp.set(tio.pos.x - 2.5, 1.05, tio.pos.z + .7 * v.lado); cl.set(tio.pos.x, 2.15, tio.pos.z); return true; } // de baixo, no rosto dele olhando pra cima
        if (et === 1) { cp.set(tio.pos.x - v.md, 2.5, tio.pos.z + v.mz); cl.set(tio.pos.x, 1.9, tio.pos.z); return true; }
        if (et === 2) { cp.set(PILHA.x - 5.2, 2.5, PILHA.z - v.bz * 1.1); cl.set(PILHA.x - 1.1, 1.3, PILHA.z + v.bz * .5); return true; } // a banca sendo roubada
        if (t < 17.4) { cp.set(tio.pos.x - 1.2, 2.2, tio.pos.z - v.dir * 5); cl.set(tio.pos.x - .5, 2.0, tio.pos.z + v.dir * 8); return true; } // atrás do tio, correndo atrás deles
        return false;
      },
      fim() { for (const b of aves) { scene.remove(b.ave); if (b.pac) P.tiraPacote(b.pac); } if (sp) P.rotulos.solta(nomeDe(f), sp); } });
  }

  // =================================================================== gente da turma (pra cena do carrinho)
  function pessoa(f) {
    const kits = P.turma(); if (!kits || !kits.length) return null;
    const pe = P.clonaPessoa(kits[Math.floor(Math.random() * kits.length)]);
    const g = new THREE.Group(); g.add(pe.inner); scene.add(g);
    for (const nm in pe.acts) pe.acts[nm].stop();
    let osCab = null; pe.inner.traverse(o => { if (!osCab && /^bip[_\s]?Head\d*_\d+$/i.test(o.name)) osCab = o; });
    // óculos escuros de rei da cocada preta
    const oc = new THREE.Group(); const preto = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: .15, metalness: .6 });
    for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.075, .045, .015), preto); l.position.set(s * .045, 0, 0); oc.add(l); }
    oc.add(new THREE.Mesh(new THREE.BoxGeometry(.03, .01, .01), preto)); scene.add(oc);
    const sp = P.rotulos.pega(nomeDe(f), f.foto || ''); sp.scale.multiplyScalar(1.25); scene.add(sp);
    const p = { g, pe, osCab, oc, sp, yaw: 0, atual: null,
      toca(nome, ts = 1) { const a = pe.acts[nome] || pe.acts.andar; if (p.atual !== a) { a.reset().play(); if (p.atual) a.crossFadeFrom(p.atual, .25, false); p.atual = a; } a.timeScale = ts; },
      anda(alvo, v, dt) { const dx = alvo.x - g.position.x, dz = alvo.z - g.position.z, d = Math.hypot(dx, dz); if (d < .1) return true; const s = Math.min(d, v * dt); g.position.x += dx / d * s; g.position.z += dz / d * s; p.yaw = Math.atan2(dx, dz); p.toca('andar', Math.min(2.2, v / 1.3)); return false; },
      rota(chave, alvo, v, dt) { // anda até o alvo desviando do poste, hidrante, caminhão...
        if (p.rk !== chave) { p.rk = chave; p.r = desvia([g.position.clone(), alvo.clone()], []).slice(1); }
        if (!p.r.length) return true; if (p.anda(p.r[0], v, dt)) p.r.shift(); return !p.r.length; },
      quadro(dt) {
        g.position.y = chaoY(g.position.x); g.rotation.y = p.yaw; pe.mixer.update(dt); g.updateMatrixWorld(true);
        if (osCab) { osCab.getWorldPosition(_a); const fr = _b.set(Math.sin(p.yaw), 0, Math.cos(p.yaw)); oc.position.copy(_a).addScaledVector(fr, .1).add(_c.set(0, .11, 0)); oc.rotation.set(0, p.yaw, 0); sp.position.copy(_a).add(_c.set(0, sp.scale.y / 2 + .34, 0)); }
        else sp.position.copy(g.position).add(_c.set(0, 2.1, 0));
      },
      tira() { scene.remove(g); scene.remove(oc); P.rotulos.solta(nomeDe(f), sp); } };
    return p;
  }
  // carro esportivo vermelho com porta que abre
  const CORES_CARRO = [0xc1121f, 0x1d4ed8, 0x111827, 0xf59e0b, 0xf8fafc, 0x16a34a, 0x7c3aed];
  function montaCarro(lado = 1) {
    const g = new THREE.Group(), verm = mat(CORES_CARRO[Math.floor(Math.random() * CORES_CARRO.length)], .25, .5), vidro = mat(0x1e293b, .1, .6, { transparent: true, opacity: .75 }), preto = mat(0x111111, .7), cromo = mat(0xd1d5db, .2, .9);
    const corpo = new THREE.Mesh(new THREE.BoxGeometry(1.75, .5, 4.1), verm); corpo.position.y = .5; g.add(corpo);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.5, .45, 1.9), vidro); cab.position.set(0, .97, -.25); g.add(cab);
    const teto = new THREE.Mesh(new THREE.BoxGeometry(1.52, .06, 1.6), verm); teto.position.set(0, 1.21, -.3); g.add(teto);
    for (const [x, z] of [[-.85, 1.3], [.85, 1.3], [-.85, -1.35], [.85, -1.35]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .26, 18), preto); w.rotation.z = Math.PI / 2; w.position.set(x, .34, z); g.add(w); const cal = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .27, 12), cromo); cal.rotation.z = Math.PI / 2; cal.position.copy(w.position); g.add(cal); }
    for (const x of [-.6, .6]) { const f = new THREE.Mesh(new THREE.BoxGeometry(.3, .12, .04), new THREE.MeshBasicMaterial({ color: 0xfff7c2 })); f.position.set(x, .6, 2.06); g.add(f); const r = new THREE.Mesh(new THREE.BoxGeometry(.3, .1, .04), new THREE.MeshBasicMaterial({ color: 0xff2222 })); r.position.set(x, .62, -2.06); g.add(r); }
    const piv = new THREE.Group(); piv.position.set(.88 * lado, .55, .45); g.add(piv); // porta do lado da calçada, dobradiça na frente
    const porta = new THREE.Mesh(new THREE.BoxGeometry(.06, .7, 1.2), verm); porta.position.set(0, .1, -.6); piv.add(porta);
    g.userData = { porta: piv, sinal: lado }; return g;
  }

  // =================================================================== CARRINHO DE MÃO (Capivara)
  function cenaCarrinho(f, pacotes) {
    const n = Math.min(Math.max(1, pacotes) * PACOTE, P.restam()); if (n <= 0) { cenaSemCaminhao(f, 'carrinho'); return; }
    J.voando += n; soma(f.nome, f.foto, n);
    P.pop('🛒 ' + (f.nome || '').slice(0, 14) + ' +' + n + ' 📰', '#fde68a');
    let carro, zPara, pe = null, car = null, est = 'chega', te = 0, carga = [], soltos = 0, v = 0;
    const cargaVis = Math.min(10, Math.max(3, Math.round(n / PACOTE)));
    const X = RUA + .55; // faixa longe do caminhão e das portas abertas dele
    poeNaFila({ tipo: 'carrinho', agradece: nomeDe(f), presente: f, prendeTio: true,
      inicio() {
        musica('acao'); // Eye of the Tiger de fundo
        zPara = Math.max(P.AZ0 + 3, Math.min(P.AZ1 - 1, tio.pos.z - 1.5));
        if (zPara < BOCA.z + 5.2) zPara = Math.min(P.AZ1 - 1, BOCA.z + 5.2); // nunca do lado do caminhão
        // o tio sai do caminho (da rua e da traseira do caminhão, onde a pessoa vai despejar)
        if (tio.pos.x < RUA + 3.5) this.lugar = V(RUA + 5, 0, tio.pos.z);
        if (Math.hypot(tio.pos.x - ENTREGA.x, tio.pos.z - ENTREGA.z) < 2.2) this.lugar = V(ENTREGA.x + 2.2, 0, ENTREGA.z + 2.4);
        this.lado = Math.random() < .5 ? 1 : -1; // o carro vem de um lado ou do outro da rua
        this.var = { cx: 4.4 + Math.random() * 1.8, cy: 1.6 + Math.random() * .8, cz: 2.4 + Math.random() * 2.2 };
        carro = montaCarro(this.lado); carro.position.set(X, 0, zPara - 34 * this.lado); carro.rotation.y = this.lado > 0 ? 0 : Math.PI; scene.add(carro); v = 16;
        car = P.montaCarrinho(0); car.position.set(PILHA.x - 1.4, chaoY(PILHA.x - 1.4), PILHA.z + 1.4); car.rotation.y = Math.PI; scene.add(car);
      },
      update(dt) {
        te += dt; const t = this.t;
        if (est === 'chega') {
          const falta = (zPara - carro.position.z) * this.lado; v = Math.max(1.5, Math.min(16, falta * 1.6)); carro.position.z += Math.min(falta, v * dt) * this.lado;
          if (falta < 7 && !this.freou) { this.freou = 1; if (P.efeito) P.efeito('freio', 1); }
          if (falta < .05) { est = 'parou'; te = 0; grita('freio'); }
        } else if (est === 'parou') {
          if (te > .7) carro.userData.porta.rotation.y = Math.min(1.1, (te - .7) * 3) * carro.userData.sinal;
          if (te > 1.0 && !pe) { pe = pessoa(f); if (!pe) { est = 'sai'; te = 0; return true; } pe.g.position.set(X + 1.1, 0, zPara + .2); pe.yaw = Math.PI / 2; }
          if (pe && te > 1.0 && te < 1.8) pe.anda(V(X + 2.3, 0, zPara + .2), 1.6, dt);
          if (pe && te > 1.8) { est = 'danca1'; te = 0; pe.yaw = 0; pe.toca(['danca1', 'robo', 'danca2'][Math.floor(Math.random() * 3)]); }
        } else if (est === 'danca1') {
          if (te > 3.2) { est = 'vaiCarrinho'; te = 0; }
        } else if (est === 'vaiCarrinho') {
          if (pe.rota('car', V(car.position.x, 0, car.position.z + 1.05), 3.4, dt)) { est = 'enche'; te = 0; pe.yaw = Math.PI; pe.toca('andar', 0); }
        } else if (est === 'enche') { // enche o carrinho rapidinho (barulho de papel)
          while (carga.length < cargaVis && te > carga.length * .2) {
            const pc = P.novoPacote(); pc.scale.setScalar(.58); const i = carga.length; carga.push(pc);
            const para = V(((i % 2) - .5) * .2, .79 + Math.floor(i / 4) * .155, .02 + (Math.floor(i / 2) % 2) * .24); // empilhados em cima da borda, nunca atravessando o carrinho
            const ini = PILHA.clone().add(V(-.2, 1, 0));
            tudo.push({ t: 0, update(d) { this.t += d; const k = Math.min(1, this.t / .3); car.updateMatrixWorld(true); const fim = car.localToWorld(para.clone()); pc.position.lerpVectors(ini, fim, k); pc.position.y += Math.sin(k * Math.PI) * .5; if (k >= 1) { car.attach(pc); return false; } return true; } });
            somPapel();
          }
          if (te > cargaVis * .2 + .4) { est = 'leva'; te = 0;
            // o tio fica no caminho do carrinho (sem saber): vai levar um empurrão
            const a0 = car.position, b0 = V(ENTREGA.x, 0, ENTREGA.z + 1.6); this.lugar = V(a0.x + (b0.x - a0.x) * .55 + .35, 0, a0.z + (b0.z - a0.z) * .55); }
        } else if (est === 'leva') { // empurra correndo até o caminhão
          if (this.emp) { // o tio está no caminho: para o carrinho, dá a volta nele, empurra o tio com as mãos e volta pro carrinho
            const E = this.emp; E.t += dt; const fr = E.fr, lat = E.lat;
            if (E.f === 'vai') { if (!E.p0) E.p0 = pe.g.position.clone(); const lado1 = V(E.p0.x + lat.x * .62, 0, E.p0.z + lat.z * .62); if (!E.desviou && pe.anda(lado1, 2.4, dt)) E.desviou = true; /* primeiro sai de trás do carrinho pro lado, depois vai até o tio */
              const alvo = E.desviou ? V(tio.pos.x - fr.x * .72 + lat.x * .5, 0, tio.pos.z - fr.z * .72 + lat.z * .5) : lado1; pe.toca('andar', 1.4);
              if ((E.desviou && pe.anda(alvo, 2.4, dt)) || E.t > 1.8) { E.f = 'empurra'; E.t = 0; pe.toca('andar', 0); P.pop('😵 ' + (f.nome || '').slice(0, 14) + ': sai da frente!', '#fca5a5'); tocar('sons/sai_da_frente.mp3', 1); } }
            else if (E.f === 'empurra') { pe.yaw += Math.atan2(Math.sin(Math.atan2(tio.pos.x - pe.g.position.x, tio.pos.z - pe.g.position.z) - pe.yaw), Math.cos(Math.atan2(tio.pos.x - pe.g.position.x, tio.pos.z - pe.g.position.z) - pe.yaw)) * Math.min(1, dt * 10);
              if (E.t > .32 && this.queda == null && !E.caiu) { E.caiu = true; this.queda = 0; this.qdir = lat.clone().negate(); this.lugar = null; }
              if (E.t > 1.0) { E.f = 'volta'; E.t = 0; } }
            else { const alvo = V(car.position.x - fr.x * .95, 0, car.position.z - fr.z * .95); pe.toca('andar', 1.4);
              if (pe.anda(alvo, 2.4, dt) || E.t > 1.6) { pe.g.position.x = alvo.x; pe.g.position.z = alvo.z; pe.yaw = Math.atan2(fr.x, fr.z); pe.rk = null; this.emp = null; } }
          } else {
          const chegou = pe.rota('leva', V(ENTREGA.x, 0, ENTREGA.z + 1.6), 4.4, dt);
          if (!chegou) pe.toca(pe.pe.acts.correndo ? 'correndo' : 'andar', 2.2);
          const fr = _a.set(Math.sin(pe.yaw), 0, Math.cos(pe.yaw));
          car.position.copy(pe.g.position).addScaledVector(fr, .95); car.position.y = chaoY(car.position.x); car.rotation.y = pe.yaw;
          if (!this.empurrou && car.position.distanceTo(tio.pos) < 1.15) { // "sai da frente!": o carrinho para antes de encostar no tio
            this.empurrou = true; const fw = fr.clone(); const lt = V(fw.z, 0, -fw.x); const lado = ((tio.pos.x - car.position.x) * lt.x + (tio.pos.z - car.position.z) * lt.z) > 0 ? -1 : 1;
            this.emp = { f: 'vai', t: 0, fr: fw, lat: lt.multiplyScalar(lado) }; }
          if (chegou) { est = 'despeja'; te = 0; pe.toca('andar', 0); }
          }
        } else if (est === 'despeja') {
          while (soltos < carga.length && te > soltos * .12) {
            const pc = carga[soltos++]; const w = pc.getWorldPosition(new THREE.Vector3()); scene.attach(pc);
            const ultimo = soltos === carga.length;
            J.voos.push({ obj: pc, de: w, para: P.bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .6, 0, -.4)), t: 0, dur: .5, h: .7, gira: true,
              fim: (o) => { P.tiraPacote(o); if (ultimo) { J.voando = Math.max(0, J.voando - n); P.chegouNoCaminhao(n); } } });
            if (ultimo) this.entregou = true;
            P.somJogar();
          }
          if (soltos >= carga.length && te > carga.length * .12 + .5) { est = 'vaiTio'; te = 0; scene.remove(car); car = null; }
        } else if (est === 'vaiTio') {
          if (pe.rota('tio', V(tio.pos.x - .2, 0, tio.pos.z + 1.5), 3.2, dt)) { est = 'danca2'; te = 0; pe.yaw = 0; pe.toca(pe.pe.acts.robo ? 'robo' : 'danca1'); }
        } else if (est === 'danca2') {
          if (te > 3) { est = 'volta'; te = 0; }
        } else if (est === 'volta') {
          if (pe.rota('volta', V(X + 1.1, 0, zPara + .2), 3.4, dt)) { pe.tira(); pe = null; est = 'sai'; te = 0; }
        } else if (est === 'sai') {
          carro.userData.porta.rotation.y *= Math.max(0, 1 - dt * 6);
          if (te > .4) { v = Math.min(18, v + dt * 9); carro.position.z += v * dt * this.lado; }
          if (te > 4) return false;
        }
        if (pe) pe.quadro(dt);
        if (pe && this.emp && this.emp.f === 'empurra' && P.ossosBraco && P.ikBraco) { const os = pe.os || (pe.os = P.ossosBraco(pe.pe.inner)); // braços esticados, mãos no ombro do tio
          if (os) { const k = Math.min(1, this.emp.t / .3), alvo = V(tio.pos.x, tio.pos.y + 1.25, tio.pos.z), dl = V(Math.cos(pe.yaw), 0, -Math.sin(pe.yaw));
            const s = V(pe.g.position.x, tio.pos.y + 1.3, pe.g.position.z).lerp(alvo, .35 + .65 * k);
            P.ikBraco([os.Rupperarm, os.Rforearm, os.Rhand], s.clone().addScaledVector(dl, -.16), dl.clone().negate()); P.ikBraco([os.Lupperarm, os.Lforearm, os.Lhand], s.clone().addScaledVector(dl, .16), dl.clone()); } }
        return t < 60;
      },
      tio(dt) { // sai do caminho e fica olhando a cena
        if (this.queda != null) { // levou o empurrão do carrinho: cai de cara e levanta
          this.queda += dt; const q = this.queda;
          if (q < .45) { tio.pos.x += this.qdir.x * 2.6 * dt; tio.pos.z += this.qdir.z * 2.6 * dt; tio.pos.y = chaoY(tio.pos.x); }
          if (q < .05) tio.yaw = Math.atan2(this.qdir.x, this.qdir.z);
          if (q < 2.3) P.anim('caindo_de_cara', .08, 1.35); else if (q < 4.2) P.anim('levantando_do_chao', .15, 1.15); else this.queda = null;
          return; }
        if (this.lugar) { const dx = this.lugar.x - tio.pos.x, dz = this.lugar.z - tio.pos.z, d = Math.hypot(dx, dz);
          if (d > .12) { const s2 = Math.min(d, 2.4 * dt); tio.pos.x += dx / d * s2; tio.pos.z += dz / d * s2; tio.pos.y = chaoY(tio.pos.x); tio.yaw = Math.atan2(dx, dz); P.anim('andar', .2); return; }
          this.lugar = null; }
        P.anim('parado', .25);
        const alvo = pe ? pe.g.position : carro ? carro.position : null;
        if (alvo) tio.yaw = Math.atan2(alvo.x - tio.pos.x, alvo.z - tio.pos.z);
      },
      cam(cp, cl) {
        if (est === 'chega' && carro) { cp.set(RUA - 5.2, 2.3, /* da calçada do outro lado: nenhum carro da rua passa na frente da câmera */ zPara + 6 * this.lado * -1 + (this.lado > 0 ? 0 : 0)); cp.z = this.lado > 0 ? Math.min(carro.position.z + 6, zPara + 6) : Math.max(carro.position.z - 6, zPara - 6); cl.set(carro.position.x, .9, carro.position.z); return true; }
        if ((est === 'parou' || est === 'danca1') && carro) { const v = this.var; cp.set(X + v.cx, v.cy, zPara + v.cz); cl.set(X + 1.6, 1.15, zPara + .1); return true; }
        if (pe && car && est === 'vaiCarrinho' && pe.g.position.distanceTo(car.position) > 3.2) { cp.copy(pe.g.position).add(_b.set(-2.9, 2.0, 2.6 * (this.var.cz > 3.5 ? 1 : -1))); cl.copy(pe.g.position).add(_b.set(0, 1.0, 0)); return true; }
        if (pe && car && ((est === 'vaiCarrinho' && pe.g.position.distanceTo(car.position) < 3.2) || est === 'enche')) { // juntando os jornais no carrinho
          const s2 = this.var.cz > 3.5 ? 1 : -1; cp.set(car.position.x - 2.7, 1.75, car.position.z + 2.1 * s2); cl.set((pe.g.position.x + car.position.x) / 2, .85, (pe.g.position.z + car.position.z) / 2); return true; }
        if (pe && car && est === 'leva') { const fr = _a.set(Math.sin(pe.yaw), 0, Math.cos(pe.yaw)); cp.copy(pe.g.position).addScaledVector(fr, -3.6).add(_b.set(-1.3, 2.8, 0)); cl.copy(pe.g.position).addScaledVector(fr, 1.6).add(_b.set(0, .9, 0)); return true; }
        return false;
      },
      fim() { if (pe) pe.tira(); if (carro) scene.remove(carro); if (car) scene.remove(car); for (let i = soltos; i < carga.length; i++) P.tiraPacote(carga[i]); if (!this.entregou) { J.voando = Math.max(0, J.voando - n); P.chegouNoCaminhao(n); } } }); // cena interrompida: o jornal conta mesmo assim
  }

  // =================================================================== EMPILHADEIRA (Chapéu e Bigode)
  function montaEmpilhadeira() {
    const g = new THREE.Group();
    const amarelo = mat(0xf2b705, .45, .2), preto = mat(0x1f2937, .7), cinza = mat(0x9ca3af, .4, .6);
    const corpo = new THREE.Mesh(new THREE.BoxGeometry(1.15, .7, 1.7), amarelo); corpo.position.set(0, .65, 0); g.add(corpo);
    const contra = new THREE.Mesh(new THREE.BoxGeometry(1.15, .55, .4), preto); contra.position.set(0, .7, -.95); g.add(contra);
    const banco = new THREE.Mesh(new THREE.BoxGeometry(.5, .12, .45), preto); banco.position.set(0, 1.06, -.25); g.add(banco);
    const encosto = new THREE.Mesh(new THREE.BoxGeometry(.5, .45, .1), preto); encosto.position.set(0, 1.3, -.48); g.add(encosto);
    for (const [x, z] of [[-.5, .55], [.5, .55], [-.5, -.55], [.5, -.55]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.06, 1.3, .06), preto); p.position.set(x, 1.65, z); g.add(p); }
    const teto = new THREE.Mesh(new THREE.BoxGeometry(1.15, .06, 1.25), preto); teto.position.set(0, 2.3, 0); g.add(teto);
    const rodas = [];
    for (const [x, z, r] of [[-.6, .55, .3], [.6, .55, .3], [-.6, -.65, .24], [.6, -.65, .24]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .22, 16), preto); w.rotation.z = Math.PI / 2; w.position.set(x, r, z); g.add(w); rodas.push(w); }
    for (const x of [-.4, .4]) { const m = new THREE.Mesh(new THREE.BoxGeometry(.09, 2.5, .09), cinza); m.position.set(x, 1.3, .95); g.add(m); }
    const garfo = new THREE.Group(); garfo.position.set(0, .15, 1.0); g.add(garfo);
    const tras = new THREE.Mesh(new THREE.BoxGeometry(.95, .55, .05), cinza); tras.position.set(0, .25, 0); garfo.add(tras);
    for (const x of [-.28, .28]) { const d = new THREE.Mesh(new THREE.BoxGeometry(.12, .05, 1.05), cinza); d.position.set(x, 0, .52); garfo.add(d); }
    const palete = new THREE.Mesh(new THREE.BoxGeometry(1.0, .13, 1.0), mat(0x9c6b3c, .9)); palete.position.set(0, .09, .55); garfo.add(palete);
    const carga = new THREE.Group(); garfo.add(carga);
    for (let y = 0; y < 3; y++) for (let x = 0; x < 2; x++) for (let z = 0; z < 2; z++) { const pc = P.novoPacote(); scene.remove(pc); pc.position.set(-.22 + x * .44, .3 + y * .3, .32 + z * .45); carga.add(pc); }
    const sirene = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff8800 })); sirene.position.set(0, 2.38, -.3); g.add(sirene);
    g.userData = { rodas, garfo, carga, sirene };
    return g;
  }
  let motor = null;
  function ligaMotor(on) {
    const a = P.ctxSom(); if (!a) return;
    if (on && !motor) { const o = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter(); o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = 55; o2.frequency.value = 82; f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g); g.connect(P.saida()); o.start(); o2.start(); motor = { o, o2, g }; }
    if (!on && motor) { const m = motor; motor = null; m.g.gain.setTargetAtTime(0, a.currentTime, .2); setTimeout(() => { try { m.o.stop(); m.o2.stop(); } catch { } }, 900); }
  }
  const motorNivel = (vol, rot) => { const a = P.ctxSom(); if (!a || !motor) return; motor.g.gain.setTargetAtTime(vol, a.currentTime, .15); motor.o.frequency.setTargetAtTime(45 + rot * 70, a.currentTime, .2); motor.o2.frequency.setTargetAtTime(70 + rot * 100, a.currentTime, .2); };
  const somBip = () => { const a = P.ctxSom(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.value = 1100; g.gain.setValueAtTime(.06, a.currentTime); g.gain.setValueAtTime(.0001, a.currentTime + .18); o.connect(g); g.connect(P.saida()); o.start(); o.stop(a.currentTime + .2); };

  function cenaEmpilhadeira(f, pacotes) {
    const n = Math.min(Math.max(1, pacotes) * PACOTE, P.restam()); if (n <= 0) { cenaSemCaminhao(f, 'empilhadeira'); return; }
    J.voando += n; soma(f.nome, f.foto, n);
    P.pop('🚜 ' + (f.nome || '').slice(0, 14) + ' +' + n + ' 📰', '#fde68a');
    let g = null, mot = null, sp = null, est = 'escuta', te = 0, caminho = [], vel = 0, T0, caiu = false, soltos = 0, pacs = [], entregou = false;
    const U = V(CAMINHAO.x + .3, 0, BOCA.z + 2.9);
    poeNaFila({ tipo: 'empilhadeira', agradece: nomeDe(f), presente: f, prendeTio: true,
      inicio() { musica('silencio'); ligaMotor(true); motorNivel(.05, .2); T0 = tio.pos.clone(); },
      update(dt) {
        te += dt;
        if (est === 'escuta') { // o barulho vem chegando
          motorNivel(.04 + te * .03, .2 + te * .15);
          if (te > .5 && !this.g1) { this.g1 = 1; grita('empilhadeira'); }
          if (te > 2.4) {
            est = 'vem'; te = 0; musica('bc'); // ele perguntou o que é isso, a câmera foca quem vem chegando e bem na hora entra o refrão de Descer pra BC
            this.var = { x: RUA - 2.8 + Math.random() * 1.6, para: 11 + Math.random() * 5, lado: Math.random() < .5 ? 1 : -1, vel: 10 + Math.random() * 3 };
            g = montaEmpilhadeira(); scene.add(g); g.position.set(this.var.x, 0, T0.z + 30); g.rotation.y = Math.PI; vel = this.var.vel;
            const kits = P.turma(); if (kits && kits.length) { mot = P.clonaPessoa(kits[Math.floor(Math.random() * kits.length)]); mot.inner.position.set(0, .6, -.28); g.add(mot.inner); for (const nm in mot.acts) mot.acts[nm].stop(); (mot.acts.sentar || mot.acts.andar).reset().play(); }
            sp = P.rotulos.pega(nomeDe(f), f.foto || ''); sp.scale.multiplyScalar(1.6); scene.add(sp);
            pacs = g.userData.carga.children.slice();
          }
        } else if (est === 'vem') { // vuado pela outra pista
          g.position.z -= vel * dt; motorNivel(.12, 1); for (const r of g.userData.rodas) r.rotation.x += vel * dt / .3;
          if (g.position.z < T0.z + this.var.para) { est = 'pausa'; te = 0; } // a cara do motorista aparece, com o refrão já tocando
        } else if (est === 'pausa') { // 2 s parado pra pessoa se ver
          motorNivel(.06, .4);
          if (te > 2) { est = 'ataca'; te = 0; tocar('sons/sai_da_frente.mp3', 1); // Descer pra BC continua de fundo até o fim da cena
             this.raspa = V(T0.x - .8, 0, T0.z); caminho = [V(T0.x - .8, 0, T0.z + 2.4), this.raspa.clone()].concat(desvia([this.raspa.clone(), V(T0.x - .8, 0, Math.max(T0.z - 2.2, BOCA.z + 3.4)), U.clone()]).slice(1)); vel = 12; } // passa colado no tio: derruba sempre
        } else if (est === 'ataca') {
          const alvo = caminho[0];
          if (!alvo) { est = 'sobe'; te = 0; }
          else {
            const dx = alvo.x - g.position.x, dz = alvo.z - g.position.z, d = Math.hypot(dx, dz);
            const vv = caminho.length === 1 ? Math.max(1.5, Math.min(vel, d * 1.5)) : vel;
            const s = Math.min(d, vv * dt); if (d > .01) { g.position.x += dx / d * s; g.position.z += dz / d * s; const y = Math.atan2(dx, dz); let dy = y - g.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); g.rotation.y += dy * Math.min(1, dt * 9); }
            for (const r of g.userData.rodas) r.rotation.x += vv * dt / .3;
            if (d < .15) caminho.shift();
            motorNivel(.13, vv / 12);
          }
          if (!caiu && (Math.hypot(g.position.x - tio.pos.x, g.position.z - tio.pos.z) < 1.4 || (this.raspa && Math.hypot(g.position.x - this.raspa.x, g.position.z - this.raspa.z) < .4))) { // passou raspando: derruba o tio
            caiu = true; this.caiuEm = this.t; somBaque(); folhasVoando(tio.pos.clone().add(_a.set(0, 1, 0)), 8, .8, 2.5);
            const c = soltaCarga(); if (c) P.tiraPacote(c);
          }
          if (caiu && this.t - this.caiuEm > 1.2 && !this.g2) { this.g2 = 1; grita('derrubado'); }
        } else if (est === 'sobe') {
          let dy = Math.PI - g.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); g.rotation.y += dy * Math.min(1, dt * 6);
          g.userData.garfo.position.y = .15 + Math.min(1, te / 1.4) * 1.15; motorNivel(.08, .6);
          if (te > 1.5) { est = 'despeja'; te = 0; }
        } else if (est === 'despeja') {
          while (soltos < pacs.length && te > soltos * .14) {
            const pc = pacs[soltos++]; pc.updateMatrixWorld(true); const w = pc.getWorldPosition(new THREE.Vector3()); scene.attach(pc);
            const ultimo = soltos === pacs.length;
            J.voos.push({ obj: pc, de: w, para: P.bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .7, 0, -.4 - Math.random() * .6)), t: 0, dur: .5, h: .6, gira: true,
              fim: (o) => { P.tiraPacote(o); if (ultimo) { entregou = true; J.voando = Math.max(0, J.voando - n); P.chegouNoCaminhao(n); } } });
            P.somJogar();
          }
          if (soltos >= pacs.length && te > pacs.length * .14 + .5) { est = 'desce'; te = 0; }
        } else if (est === 'desce') {
          g.userData.garfo.position.y = .15 + Math.max(0, 1 - te / 1.1) * 1.15;
          if (te > 1.2) { est = 'vai'; te = 0; }
        } else if (est === 'vai') { // dá ré apitando e vai embora pela rua (sem atravessar nada)
          if (te < 1.6) {
            const v = Math.min(2.2, .5 + te * 2.5); g.position.z += v * dt; for (const r of g.userData.rodas) r.rotation.x -= v * dt / .3;
            this.bip = (this.bip || 0) + dt; if (this.bip > .5) { this.bip = 0; somBip(); }
            motorNivel(.07, .5);
          } else {
            if (!this.saida) { this.saida = desvia([g.position.clone(), V(RUA - 1.6, 0, g.position.z + 5), V(RUA - 1.6, 0, g.position.z + 48)]).slice(1); g.rotation.order = 'YXZ'; motorNivel(.16, 1.3); }
            // EMPINANDO: as rodas da frente sobem e ficam balançando no ar
            const emp = Math.min(1, (te - 1.6) / .45) * (.34 + Math.sin(te * 7) * .07); g.rotation.x = -emp; g.position.y = .62 * Math.sin(emp);
            const alvo = this.saida[0];
            if (alvo) { const dx = alvo.x - g.position.x, dz = alvo.z - g.position.z, d = Math.hypot(dx, dz), vv = Math.min(8, 1 + (te - 1.6) * 4), s2 = Math.min(d, vv * dt);
              if (d > .01) { g.position.x += dx / d * s2; g.position.z += dz / d * s2; const y = Math.atan2(dx, dz); let dy = y - g.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); g.rotation.y += dy * Math.min(1, dt * 5); }
              for (const r of g.userData.rodas) r.rotation.x += vv * dt / .3; if (d < .3) this.saida.shift(); }
            motorNivel(.15 * Math.max(0, 1 - (te - 6.5) / 3), 1.25);
          }
          if (te > 9.5 || (this.saida && !this.saida.length)) { // GRAN FINALE: ela vai embora de costas rumo à praia e os três dão tchau
            est = 'final'; te = 0; g.rotation.set(0, 0, 0); g.position.set(RUA - 1.6, 0, tio.pos.z + 6.5);
            tio.yaw = Math.atan2(g.position.x - tio.pos.x, g.position.z - tio.pos.z); if (P.juntaTrio) P.juntaTrio();
            window.__tchauAlvo = g.position; window.__tchauAte = performance.now() + 60000; window.__corteCam = true;
            if (!this.placaPraia) { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#0e7490'; x.fillRect(0, 0, 256, 96); x.strokeStyle = '#fff'; x.lineWidth = 6; x.strokeRect(5, 5, 246, 86); x.fillStyle = '#fff'; x.font = 'bold 40px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PRAIA ⬆', 128, 50);
              const pl = new THREE.Group(); const tb = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .9), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide })); tb.position.y = 2.9; tb.rotation.y = Math.PI; pl.add(tb);
              const poste = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2.9, 8), new THREE.MeshStandardMaterial({ color: 0x9ca3af })); poste.position.y = 1.45; pl.add(poste);
              pl.position.set(RUA - 4.3, 0, g.position.z + 14); scene.add(pl); this.placaPraia = pl; }
            { const nm = String(f.nome || 'amigo').slice(0, 16); P.pop('👋 Tchau, ' + nm + '! Valeu pela ajuda!', '#fde68a');
              grita('tchauEmp');
              setTimeout(() => P.pop('🧒 Chris: Tchau, ' + nm + '! Valeu!', '#7dd3fc'), 1600); setTimeout(() => P.pop('😎 Malvo: Valeu, fera... mas eu carregava sozinho!', '#fca5a5'), 3200); }
          }
        } else if (est === 'final') { // indo devagar de costas pra praia, sem empinar
          const v = 2.4; g.position.z += v * dt; for (const r of g.userData.rodas) r.rotation.x += v * dt / .3; motorNivel(.08, 1);
          if (te > 6.5) { window.__tchauAte = 0; return false; }
        }
        if (g) { g.userData.sirene.material.color.setHex(Math.sin(performance.now() / 120) > 0 ? 0xff8800 : 0x552200); if (mot) mot.mixer.update(dt); if (sp) sp.position.copy(g.position).add(_a.set(0, 2.85, 0)); }
        return this.t < 70;
      },
      tio() {
        if (est === 'final' && g) { P.anim('parado', .3); const y = Math.atan2(g.position.x - tio.pos.x, g.position.z - tio.pos.z); let d = y - tio.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); tio.yaw += d * .15; return; }
        const t = this.t, desde = this.caiuEm != null ? t - this.caiuEm : -1;
        if (desde < 0) { P.anim('parado', .25); if (g) tio.yaw = Math.atan2(g.position.x - tio.pos.x, g.position.z - tio.pos.z); else tio.yaw = Math.sin(t * 2) * .7; }
        else if (desde < .05) { tio.yaw = Math.PI / 2 + .4; P.anim('caindo_de_cara', .08, 1.5); }
        else if (desde < .7) { tio.pos.x = Math.min(P.AX1, tio.pos.x + .04); tio.pos.y = chaoY(tio.pos.x); }
        else if (desde > 2.6 && desde < 2.7) P.anim('levantando_do_chao', .15, 1.2);
        else if (desde > 5.2) P.anim('parado', .3);
      },
      cam(cp, cl) {
        if (est === 'pausa' && g) { // pausa de 2 s: câmera bem de frente pro motorista, pra pessoa se ver
          const k = Math.min(1, te / .6), ld = this.var ? this.var.lado : 1; cp.set(g.position.x + .9 * ld, 1.9, g.position.z - 3.6 - 3 * (1 - k)); cl.set(g.position.x, 1.45, g.position.z); return true; }
        if (est === 'vem' || est === 'pausa') { // câmera do lado do tio, olhando a outra pista
          cp.set(T0.x - 1.3, 1.6, T0.z - 3.8); const alvo = g ? g.position : V(RUA - 2.2, 0, T0.z + 14); cl.set(alvo.x, 1.4, alvo.z); return true; }
        if (est === 'ataca' && !caiu) { cp.set(T0.x + 1.6, 2.1, T0.z - 5.5); cl.set(T0.x - .5, 1.0, T0.z + 2); return true; }
        if (est === 'final' && g) { cp.set(tio.pos.x + .1, 2.2, tio.pos.z - 5.6); cl.set(tio.pos.x * .7 + g.position.x * .3, 1.1, tio.pos.z + 4); return true; } /* atrás dos três: eles acenando e ela indo embora lá na frente */
        if (est === 'vai' && g && te > 1.4) { // indo embora empinando: câmera de lado, na frente dela
          const fw = _a.set(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y)), rt = _b.set(fw.z, 0, -fw.x);
          cp.copy(g.position).addScaledVector(fw, 6.8).addScaledVector(rt, 3.8 * (this.var ? this.var.lado : 1)); cp.y = 1.9; cl.copy(g.position).addScaledVector(fw, .6); cl.y = 1.15; return true; }
        return false;
      },
      fim() { window.__tchauAte = 0; if (this.placaPraia) { scene.remove(this.placaPraia); this.placaPraia = null; }
        ligaMotor(false); if (g) scene.remove(g); if (sp) P.rotulos.solta(nomeDe(f), sp);
        for (let i = soltos; i < pacs.length; i++) P.tiraPacote(pacs[i]);
        if (!entregou && soltos < pacs.length) { J.voando = Math.max(0, J.voando - n); P.chegouNoCaminhao(n); } // cena interrompida: o jornal conta mesmo assim
      } });
  }

  // =================================================================== FESTA DO CAMINHÃO CHEIO
  const fogosG = new THREE.SphereGeometry(.11, 6, 4);
  function fogos(dur = 8) {
    let t = 0, prox = 0; const parts = [];
    tudo.push({ update(dt) {
      t += dt;
      if (t < dur && t > prox) {
        prox = t + .35 + Math.random() * .4;
        const m = new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL(Math.random(), 1, .6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
        const c = V(tio.pos.x + (Math.random() - .5) * 7, 5.5 + Math.random() * 2.5, tio.pos.z - 3 - Math.random() * 5);
        for (let i = 0; i < 44; i++) { const s = new THREE.Mesh(fogosG, m); s.position.copy(c); scene.add(s); parts.push({ s, v: new THREE.Vector3().randomDirection().multiplyScalar(2.5 + Math.random() * 1.5), t: 0 }); }
        P.ruido(.5, 200, 60, .5, .7);
      }
      for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; p.v.y -= 2.5 * dt; p.v.multiplyScalar(1 - dt * .8); p.s.position.addScaledVector(p.v, dt); p.s.scale.setScalar(Math.max(.01, 1 - p.t / 1.4)); if (p.t > 1.4) { scene.remove(p.s); parts.splice(i, 1); } }
      return t < dur + 1.5 || parts.length > 0;
    } });
  }
  // medalha (🥇🥈🥉) numa plaquinha 3D
  const medalhaTex = {};
  function medalha(i) {
    if (!medalhaTex[i]) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.font = '100px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; if (i < 3) g.fillText(['🥇', '🥈', '🥉'][i], 64, 70); else { g.font = '900 74px Arial Black, Arial'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText((i + 1) + 'º', 64, 70); g.fillStyle = '#fde68a'; g.fillText((i + 1) + 'º', 64, 70); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; medalhaTex[i] = t; }
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: medalhaTex[i], transparent: true, depthWrite: false })); sp.scale.set(.3, .3, 1); sp.renderOrder = 5; return sp;
  }
  function turmaDanca(dur = 8, top = []) {
    const kits = P.turma(); if (!kits || !kits.length) return;
    const gente = [];
    // posições em relação à câmera: 🥇 e 🥈 na frente do tio (perto da câmera), 🥉 logo atrás dele; o resto nas pontas
    const camP = J.festaCam ? J.festaCam.cp : (window.__cam && window.__cam.position); const fw = camP ? _a.set(tio.pos.x - camP.x, 0, tio.pos.z - camP.z) : _a.set(0, 0, -1);
    if (fw.lengthSq() < .01) fw.set(0, 0, -1); fw.normalize(); const rt = _b.set(-fw.z, 0, fw.x);
    const fx = fw.x, fz = fw.z, rx = rt.x, rz = rt.z;
    [[0, 1.5], [-.78, 1.5], [.78, 1.5], [-1.56, 1.5], [1.56, 1.5], [2.5, -.4]].forEach(([la, fr], i) => {
      const pe = P.clonaPessoa(kits[i % kits.length]); const g = new THREE.Group(); g.add(pe.inner); scene.add(g);
      const x = Math.max(RUA + 4.2, Math.min(RUA + 8.8, tio.pos.x + rx * la + fx * fr)), z = tio.pos.z + rz * la + fz * fr;
      g.position.set(x, chaoY(x), z); g.rotation.y = Math.atan2(tio.pos.x - x, tio.pos.z - z) + (Math.random() - .5);
      for (const nm in pe.acts) pe.acts[nm].stop();
      const a = pe.acts[['danca1', 'danca2', 'robo'][i % 3]] || pe.acts.danca1 || pe.acts.andar; if (a) { a.reset().play(); a.time = Math.random() * 2; }
      const pessoa = { g, pe };
      if (top[i]) { // nome + foto de quem mais mandou presente, com a medalha em cima
        const [nome, d] = top[i]; pessoa.nome = nome.slice(0, 24); pessoa.sp = P.rotulos.pega(pessoa.nome, d.foto || ''); pessoa.sp.scale.multiplyScalar(1.15); scene.add(pessoa.sp);
        pessoa.md = medalha(i); scene.add(pessoa.md);
      }
      gente.push(pessoa);
    });
    let t = 0;
    tudo.push({ update(dt) {
      t += dt;
      for (const p of gente) { p.pe.mixer.update(dt); if (p.sp) { const h = 2.0 + p.sp.scale.y / 2; p.sp.position.set(p.g.position.x, p.g.position.y + h, p.g.position.z); const lx = p.sp.scale.x / 2 - .08; p.md.position.set(p.g.position.x + rx * lx - fx * .05, p.g.position.y + h + p.sp.scale.y / 2 - .12, p.g.position.z + rz * lx - fz * .05); } } // medalha: selinho no canto da própria plaquinha
      if (t > dur) { for (const p of gente) { scene.remove(p.g); if (p.sp) { P.rotulos.solta(p.nome, p.sp); scene.remove(p.md); p.md.material.dispose(); } } return false; }
      return true; } });
  }
  function top3() {
    const el = document.getElementById('top3'); if (!el) return;
    const lista = Object.entries(J.top || {}).sort((a, b) => ((b[1].d || 0) - (a[1].d || 0) || b[1].n - a[1].n)).slice(0, 5);
    const medalha = ['🥇', '🥈', '🥉', '4º', '5º'];
    const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    el.innerHTML = '<div class="tt">🎉 CAMINHÃO CHEIO! · 🏆 TOP 5</div>' + (lista.length ? lista.map(([nome, d], i) =>
      `<div class="lin"><span class="md">${medalha[i]}</span>${d.foto ? `<img src="${/^https?:/.test(d.foto) ? 'foto?u=' + encodeURIComponent(d.foto) : esc(d.foto)}" onerror="this.style.visibility='hidden'">` : '<span class="sf">🙂</span>'}<span class="nm">${esc(nome.slice(0, 18))}</span><span class="qt">${d.d || 0} 💎</span></div>`).join('')
      : '<div class="lin"><span class="nm">O Tio carregou tudo sozinho hoje!</span></div>');
    el.classList.add('mostra'); document.body.classList.add('na-festa'); clearTimeout(top3.t); top3.t = setTimeout(() => { el.classList.remove('mostra'); document.body.classList.remove('na-festa'); }, 14000);
  }
  // z na calçada sem poste/hidrante/semáforo entre a câmera (na rua) e o tio, e longe do caminhão
  function zLivre(z) {
    const curb = obstaculos().filter(o => Math.abs(o.x - (RUA + 4.3)) < .3 || o.poste);
    let melhor = z, mz = 1e9;
    for (let dz = 0; dz <= 9; dz += .5) for (const s of [1, -1]) {
      const zz = Math.max(BOCA.z + 6, Math.min(P.AZ1 - 3, z + s * dz));
      if (curb.every(o => Math.abs(o.z - zz) > 2.2) && Math.abs(zz - PILHA.z) > 2.5) { if (dz < mz) { mz = dz; melhor = zz; } }
    }
    return melhor;
  }
  function festa() { const top = Object.entries(J.top || {}).sort((a, b) => ((b[1].d || 0) - (a[1].d || 0) || b[1].n - a[1].n)).slice(0, 5); fogos(8); turmaDanca(8.5, top); top3(); }

  // caminhão já cheio (n<=0): sem cena de verdade, mas o agradecimento sai
  // NA HORA mesmo assim — entra uma cena mínima na fila (mostra o balão de
  // quem mandou e acaba no quadro seguinte, disparando o agradecimento na
  // sequência normal), em vez de esperar a garantia de 3 min do servidor.
  function cenaSemCaminhao(f, tipo) {
    P.pop('🚛 caminhão cheio!', '#fde68a');
    poeNaFila({ tipo, agradece: nomeDe(f), presente: f, prendeTio: false,
      inicio() { musica('silencio'); }, update() { return false; } });
  }

  // =================================================================== presente que chegou
  // devolve true se virou cena (ajudantes comuns ficam no trabalho.js)
  function presente(f, tipo) {
    const q = Math.max(1, Number(f.qtd) || 1), m = Math.max(1, Number(f.moedas) || 1);
    // botão de teste não tem cenaId do servidor: gera um local para a trava
    // cena -> agradecimento saber qual fala esperar (o servidor devolve o
    // mesmo id só para esta tela de teste)
    if (f.teste && !f.cenaId) f.cenaId = 'teste-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    if (tipo === 'cafe') { cenaCafe(f, m * q); return true; }
    if (tipo === 'vento') { cenaVento(f); return true; }
    if (tipo === 'passaros') { cenaPassaros(f); return true; }
    if (tipo === 'carrinho') { cenaCarrinho(f, m * q); return true; }
    if (tipo === 'empilhadeira') { cenaEmpilhadeira(f, m * q); return true; }
    return false;
  }

  P.C.anima((dt) => {
    try { updateCafe(dt); } catch (e) { console.log('café:', e.message); }
    window.__cenaAtual = cena ? { tipo: cena.tipo, t: cena.t } : null;
    { const estrela = !!cena && (cena.tipo === 'carrinho' || cena.tipo === 'empilhadeira'); if (estrela !== document.body.classList.contains('cena-estrela')) document.body.classList.toggle('cena-estrela', estrela); }
    if (cena) {
      cena.t += dt;
      let ok = true; try { ok = cena.update(dt); } catch (e) { console.log('cena:', e.message); ok = false; }
      try { if (ok !== false && cena && cena.pose) cena.pose(dt); } catch (e) { console.log('pose:', e.message); }
      if (ok === false) acabou();
    }
    for (let i = tudo.length - 1; i >= 0; i--) { let ok = true; try { ok = tudo[i].update(dt); } catch (e) { console.log('presente:', e.message); ok = false; } if (ok === false) tudo.splice(i, 1); }
  });

  return { presente, pacoteEntregue, festa, soma, fimCafe, controlaTio, moverTio, camera, temCena: () => !!cena,
    zLivre, diamantes, agradecimentoFim, aguardandoAgradecimento: () => !!esperandoAgradecimento,
    limpa() { J.cafe = null; J.top = {}; fila.length = 0; if (esperandoAgradecimento) { clearTimeout(esperandoAgradecimento.timer); esperandoAgradecimento = null; } if (cena) acabou(); } };
}
