// =====================================================================
// AJUDANTES (modo jogo, fase do jornal): cada diamante traz um ajudante do bairro
// (os personagens da turma), com o nome e a foto de quem mandou em cima da cabeça.
// Ele chega andando, pega um pacote na banca, leva nas mãos até o caminhão, joga no
// baú e vai embora. Cada ajudante = 1 pacote (5 jornais). Muitos de uma vez: no
// máximo MAX na tela, o resto entra em seguida.
// =====================================================================
import * as THREE from 'three';

const MAX = 12;

export function criaAjudantes(A) {
  // A: { scene, turma:()=>turmaKit, clonaPessoa, ossosBraco, ikBraco, passo:()=>n, J, RUA, PILHA, ENTREGA, CAMINHAO,
  //      novoPacote, tiraPacote, bocaMundo, chegouNoCaminhao, somJogar, restam, PACOTE }
  const { scene, J, RUA, PILHA, ENTREGA, CAMINHAO } = A; // (PILHA = as bolas no baú)
  const lista = [], fila = [];
  let k = 0, ultimoK = -1, proxEntrada = 0, ultimoFoco = 0, ultimoFocoSai = 0, ultimoFocoEsq = 0;
  const chaoY = (x) => Math.abs(x - RUA) < 3.65 ? .02 : .16;
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _f = new THREE.Vector3(), _l = new THREE.Vector3();

  const { pega: rotulo, solta: soltaRotulo } = A.rotulos;
  // cada fase diz por onde o ajudante anda e o que ele carrega
  const { TRASEIRA, CESTO, CESTO_R } = A;
  // basquete: o ajudante chega pelo lado da câmera, pega uma bola no baú do caminhão, arremessa no cesto e vai embora
  const rotaJornal = {
    fase: 'jornal', chao: (x) => chaoY(x),
    // o ajudante chega pelo mesmo caminho deles (vem lá do lado do cesto), pega a bola no baú, volta até a linha, arremessa e vai embora pelo caminho
    // chega dobrando a esquina perto do balde (vem pela calçada da rua de lado) e vai embora dobrando a esquina do fundo, perto do cesto
    inicio: () => new THREE.Vector3(RUA + 20 + Math.random() * 3, 0, TRASEIRA.z + 5.3 + Math.random() * 1.2),
    esquina: () => new THREE.Vector3(RUA + 6.3 + Math.random() * 1.2, 0, TRASEIRA.z + 5.6),
    pega: (i) => { const a = Math.PI + ((i % 5) - 2) * .5; return new THREE.Vector3(TRASEIRA.x + Math.sin(a) * .95, 0, TRASEIRA.z + Math.cos(a) * .95); }, yawPega: 0, // em volta do balde, do lado do caminho
    origem: () => new THREE.Vector3(TRASEIRA.x + (Math.random() - .5) * .4, TRASEIRA.y + .72, TRASEIRA.z),
    objeto: () => A.novoPacote(), tira: (o) => A.tiraPacote(o),
    joga: (i) => new THREE.Vector3(ENTREGA.x - 1.6 + (i % 5) * .75, 0, A.LINHA_Z + .35 + (i % 2) * .55), yawJoga: Math.atan2(CESTO.x - ENTREGA.x, CESTO.z - ENTREGA.z), // na linha, virado pro cesto
    alvo: () => A.bocaMundo(new THREE.Vector3()).add(new THREE.Vector3((Math.random() - .5) * .7, 0, (Math.random() - .5) * .7)),
    chegou: (n) => A.chegouNoCaminhao(n),
    volta: () => new THREE.Vector3(RUA + 7 + Math.random() * 1.2, 0, CESTO.z - 6.6), // a esquina do fundo
    sai: () => new THREE.Vector3(RUA + 19 + Math.random() * 3, 0, CESTO.z - 6.9),     // e some dobrando a esquina
    restam: () => A.restam(), reserva: (n) => { J.voando += n; }, libera: (n) => { J.voando = Math.max(0, J.voando - n); },
    por: A.PACOTE,
  };
  const rotaDe = (fase) => fase === 'jornal' ? rotaJornal : (A.rotaPeixe && A.rotaPeixe());
  let faseDosAjudantes = null;
  const voos = [];

  // ---------- carrinho de mão (pra quem manda presente de 30 a 99 diamantes)
  function montaCarrinho(nPac) {
    const g = new THREE.Group();
    const verde = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: .5, metalness: .3 }), ferro = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: .5, metalness: .6 });
    const bacia = new THREE.Mesh(new THREE.CylinderGeometry(.42, .3, .3, 4, 1, true), verde); bacia.rotation.y = Math.PI / 4; bacia.scale.set(1, 1, 1.4); bacia.position.set(0, .55, .1); bacia.material.side = THREE.DoubleSide; g.add(bacia);
    const fundo = new THREE.Mesh(new THREE.BoxGeometry(.42, .03, .58), verde); fundo.position.set(0, .41, .1); g.add(fundo);
    const roda = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .09, 16), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: .8 })); roda.rotation.z = Math.PI / 2; roda.position.set(0, .17, .58); g.add(roda);
    for (const x of [-.22, .22]) {
      const cabo = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, 1.25, 8), ferro); cabo.rotation.x = Math.PI / 2 - .32; cabo.position.set(x, .5, -.12); g.add(cabo);
      const pe = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .38, 6), ferro); pe.position.set(x * .8, .2, -.15); g.add(pe);
    }
    const carga = new THREE.Group(); g.add(carga);
    for (let i = 0; i < Math.min(10, nPac); i++) { const pc = A.novoPacote(); scene.remove(pc); pc.position.set(((i % 2) - .5) * .26, .52 + Math.floor(i / 4) * .2, -.08 + (Math.floor(i / 2) % 2) * .3); pc.scale.setScalar(.85); carga.add(pc); }
    g.userData = { roda, carga, maos: [new THREE.Vector3(-.24, .74, -.66), new THREE.Vector3(.24, .74, -.66)] };
    return g;
  }
  function novo(item) {
    const kits = A.turma(); if (!kits || !kits.length) return false;
    const R = rotaDe(item.fase); if (!R) return false;
    let kk = Math.floor(Math.random() * kits.length); if (kk === ultimoK) kk = (kk + 1) % kits.length; ultimoK = kk;
    const kit = kits[kk];
    const pe = A.clonaPessoa(kit);
    const g = new THREE.Group(); g.add(pe.inner); scene.add(g);
    const acts = pe.acts; for (const nm in acts) if (nm !== 'andar') acts[nm].stop();
    let osCab = null; pe.inner.traverse(o => { if (!osCab && /^bip[_\s]?Head\d*_\d+$/i.test(o.name)) osCab = o; });
    if (!osCab) pe.inner.traverse(o => { if (!osCab && o.isBone && /head/i.test(o.name) && !/nub|top|end/i.test(o.name)) osCab = o; });
    const sp = rotulo(item.nome, item.foto); if (R.escalaRotulo) sp.scale.multiplyScalar(R.escalaRotulo); scene.add(sp);
    const i = k++;
    const vel = (A.passo() || 1.5) * kit.alt / 1.78; // velocidade do "andar" dele com timeScale 1
    const pressa = fila.length > 20 ? 1.35 : 1;
    const h = {
      R, g, mixer: pe.mixer, andar: acts.andar, ossos: A.ossosBraco(pe.inner), osCab, sp, alt: kit.alt, estado: 'entra', t: 0, n: item.n, nome: item.nome,
      pos: R.inicio(i), via: R.esquina ? R.esquina(i) : null, pega: R.pega(i), corta: R.corta ? R.corta(i) : null, joga: R.joga(i), volta: R.volta(i), sai: R.sai(i),
      vel, v: 1.55 * pressa, obj: null, obj0: null, yaw: Math.PI, braco: 0, golpes: 0, faca: null, acts, nasceu: performance.now(),
    };
    // a câmera mostra a chegada dele por uns 2 s (no máx. 1 a cada 6 s, pra não ficar pulando quando chovem rosas)
    if (h.nasceu - ultimoFoco > 6000) { h.foco = true; ultimoFoco = h.nasceu; }
    // o primeiro ajudante chega perto do tio pra ganhar o tapinha nas costas
    if (h.foco && !item.carrinho && A.tio && R.fase !== 'jornal' && (!A.vaiTerFolga || A.vaiTerFolga())) { /* (no basquete ele vem andando pela esquina, nunca aparece do nada perto do tio) */ /* só vai até o tio quando ele vai sentar e dar o tapinha */ const t = A.tio(); const a = Math.random() * Math.PI * 2;
      h.pos.set(Math.max(RUA + 4.8, Math.min(RUA + 8.6, t.pos.x + Math.sin(a) * 3.6)), 0, Math.max(A.LINHA_Z, Math.min(TRASEIRA.z - 2, t.pos.z + Math.cos(a) * 3.6)));
      h.estado = 'vaiTio'; }
    if (item.carrinho) { // já chega com o carrinho cheio, direto pro caminhão
      const c = montaCarrinho(item.pac); c.position.set(0, 0, .95); g.add(c); h.carrinho = c; h.estado = 'leva'; h.v = 2.0;
      if (R.fase === 'jornal') h.pos.set(TRASEIRA.x + 1 + Math.random() * .8, 0, TRASEIRA.z - 2.2);
      h.joga = R.joga(1).add(new THREE.Vector3(0, 0, .5));
    }
    if (h.via) h.yaw = Math.atan2(h.via.x - h.pos.x, h.via.z - h.pos.z); // já chega virado pra onde vai (a câmera mostra o rosto)
    h.pos.y = R.chao(h.pos.x);
    h.andar.play();
    lista.push(h);
    return true;
  }
  // anda até o ponto; devolve true quando chega
  function anda(h, alvo, dt) {
    const dx = alvo.x - h.pos.x, dz = alvo.z - h.pos.z, d = Math.hypot(dx, dz);
    if (d < .12) { h.andar.timeScale = 0; return true; }
    const passo = Math.min(d, h.v * dt); h.pos.x += dx / d * passo; h.pos.z += dz / d * passo;
    h.andar.timeScale = Math.min(1.8, h.v / h.vel);
    vira(h, Math.atan2(dx, dz), dt);
    return false;
  }
  function vira(h, alvo, dt) { let d = alvo - h.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); h.yaw += d * Math.min(1, dt * 8); }
  function tira(h) {
    if (h.obj) (h.R.tira || ((o) => scene.remove(o)))(h.obj);
    if (h.faca && h.R.tiraCutelo) h.R.tiraCutelo(h.faca);
    if (h.carrinho) h.carrinho.userData.carga.clear();
    soltaRotulo(h.nome, h.sp);
    scene.remove(h.g); h.mixer.stopAllAction();
    h.g.traverse(o => { if (o.isMesh) o.material.dispose?.(); }); // a textura é do modelo (dividida): não descarta
  }
  // onde a carga fica: na frente do peito, segurada com as duas mãos
  function frente(h, out) {
    const o = h.ossos; if (!o) return out.copy(h.pos).setY(h.pos.y + h.alt * .62);
    o.Lupperarm.getWorldPosition(_a); o.Rupperarm.getWorldPosition(_b);
    _f.set(Math.sin(h.yaw), 0, Math.cos(h.yaw));
    return out.copy(_a).add(_b).multiplyScalar(.5).addScaledVector(_f, .32 * h.alt / 1.75).setY((_a.y + _b.y) / 2 - .2 * h.alt / 1.75);
  }
  function maos(h, alvo, soEsq) {
    const o = h.ossos; if (!o) return;
    _f.set(Math.sin(h.yaw), 0, Math.cos(h.yaw)); _l.set(_f.z, 0, -_f.x); // _l = esquerda do boneco
    const lado = .2 * h.alt / 1.75;
    A.ikBraco([o.Lupperarm, o.Lforearm, o.Lhand], alvo.clone().addScaledVector(_l, lado), _l.clone());
    if (!soEsq) A.ikBraco([o.Rupperarm, o.Rforearm, o.Rhand], alvo.clone().addScaledVector(_l, -lado), _l.clone().negate());
  }

  const DANCAS = ['danca1', 'capoeira', 'cambalhota', 'flutuar', 'danca2', 'salsa', 'salsa2', 'robo', 'cancan', 'silly', 'maraschino', 'danca']; // as que o modelo do ajudante tiver
  let baralho = [], ultimaDanca = '';
  // o ajudante só vai embora depois que o tio agradecer quem mandou (se o agradecimento atrasar, ele fica dançando, até 20 s a mais)
  const agradecidos = new Map();
  const normNome = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[@_.\d]/g, ' ').trim().split(/\s+/)[0] || '';
  function agradeceu(nomes) { const a = performance.now(); for (const n of nomes || []) { const k = normNome(n); if (k) agradecidos.set(k, a); } }
  const foiAgradecido = (h) => (agradecidos.get(normNome(h.nome)) || -1e9) >= h.nasceu - 8000;
  function comecaDanca(h) {
    const ops = DANCAS.filter(n => h.acts && h.acts[n]); h.t = 0;
    if (!ops.length) { h.estado = 'volta'; return; }
    // cada ajudante faz uma dança diferente: sorteia de um "baralho" embaralhado (só repete depois de usar todas)
    // e evita as que os outros ajudantes estão dançando agora
    const usando = new Set(lista.filter(o => o !== h && o.estado === 'danca' && o.dNome).map(o => o.dNome));
    let livres = ops.filter(n => !usando.has(n)); if (!livres.length) livres = ops;
    baralho = baralho.filter(n => livres.includes(n));
    if (!baralho.length) { baralho = livres.slice(); for (let i = baralho.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [baralho[i], baralho[j]] = [baralho[j], baralho[i]]; } if (baralho.length > 1 && baralho[0] === ultimaDanca) baralho.push(baralho.shift()); }
    h.dNome = baralho.shift(); ultimaDanca = h.dNome;
    h.dAct = h.acts[h.dNome];
    h.dAct.reset(); h.dAct.setLoop(THREE.LoopRepeat, Infinity); h.dAct.fadeIn(.3).play(); h.andar.fadeOut(.3);
    const muitos = fila.length + lista.length > 3; // chovendo rosa: tudo mais rápido pra fila andar
    h.dAct.timeScale = (muitos ? 1.5 : 1) * (.85 + Math.random() * .35); /* cada um num ritmo um pouco diferente */ h.durDanca = muitos ? .8 + Math.random() * .4 : 2.2 + Math.random() * 1.2; h.estado = 'danca';
  }
  function tapinha() { return lista.find(h => h.estado === 'tapinha') || null; }
  function vindo() { return lista.find(h => h.estado === 'vaiTio') || null; }
  let focoH = null;
  function focoOk(h, a) { return (h.estado === 'entra' && ((h.foco && a - h.nasceu < 2800) || h.comTio)) || h.estado === 'vaiTio' || h.estado === 'tapinha' || (h.estado === 'danca' && h.t <= h.durDanca) || h.estado === 'tchau' || (h.estado === 'sai' && h.focoEsq && h.t < 2.6); } // chegando (2,8 s), dançando, tchau (3 s) e dobrando a esquina na saída // esperando o agradecimento: a câmera volta pro tio
  function foco() { const a = performance.now(); if (focoH && lista.includes(focoH) && focoOk(focoH, a)) return focoH; focoH = lista.find(h => focoOk(h, a)) || null; return focoH;
    return lista.find(h => (h.foco && a - h.nasceu < 2300 && h.estado === 'entra') || (h.foco && (h.estado === 'vaiTio' || h.estado === 'tapinha')) || (h.focoSai && h.estado === 'tchau')) || null; }
  function update(dt) {
    if (J.fase !== faseDosAjudantes) { if (lista.length || fila.length || voos.length) limpa(); faseDosAjudantes = J.fase; }
    const agora = performance.now();
    if (lista.length < MAX && fila.length && agora > proxEntrada && A.turma()) {
      const it = fila[0]; if (novo(it)) { fila.shift(); proxEntrada = agora + (fila.length > 20 ? 260 : 420); } else if (!rotaDe(it.fase)) fila.shift();
    }
    for (let i = lista.length - 1; i >= 0; i--) {
      const h = lista[i], R = h.R; h.t += dt;
      let segura = false, faca = null;
      if (h.estado === 'vaiTio') { // vai até o tio (ele está sentado na folga)
        const t = A.tio(); const dx = h.pos.x - t.pos.x, dz = h.pos.z - t.pos.z, d = Math.hypot(dx, dz) || 1;
        const v0 = h.v; h.v = 2.3; const chegou = anda(h, _b.set(t.pos.x + dx / d * .95, 0, t.pos.z + dz / d * .95), dt); h.v = v0;
        if (chegou || h.t > 6) { h.estado = chegou ? 'tapinha' : 'entra'; h.t = 0; }
      } else if (h.estado === 'tapinha') { // recebe o tapinha nas costas, virado pra câmera
        const c = window.__cam; if (c) vira(h, Math.atan2(c.position.x - h.pos.x, c.position.z - h.pos.z), dt); h.andar.timeScale = 0;
        if (h.t > 1.2 || !(A.folga && A.folga())) { h.estado = 'entra'; h.t = 0; }
      } else if (h.estado === 'entra') {
        if (h.via) { if (anda(h, h.via, dt)) h.via = null; } // primeiro dobra a esquina
        else if (anda(h, h.pega, dt)) { h.estado = 'pega'; h.t = 0; }
      } else if (h.estado === 'pega') {
        vira(h, R.yawPega, dt);
        if (!h.obj) { h.obj = R.objeto(); h.obj0 = R.origem(); }
        segura = true;
        if (h.t > .55) { h.estado = h.corta ? 'vaiCortar' : 'leva'; h.t = 0; }
      } else if (h.estado === 'vaiCortar') {
        segura = true;
        if (anda(h, h.corta.pos, dt * .92)) { h.estado = 'corta'; h.t = 0; h.golpes = 0; if (!h.faca && R.cutelo) h.faca = R.cutelo(); }
      } else if (h.estado === 'corta') { // põe o peixe na tábua e dá três facadas
        vira(h, h.corta.yaw, dt);
        const ciclo = (h.t - .3) / .42;
        if (h.t > .3) { const fase = ciclo - Math.floor(ciclo); const alto = fase < .55 ? fase / .55 : 1 - (fase - .55) / .45; faca = h.corta.tabua.clone().add(_c.set(0, .06 + alto * .38, 0)); if (Math.floor(ciclo) > h.golpes - 1 && fase > .9 && h.golpes < 3) { h.golpes++; if (A.somTac) A.somTac(); } }
        if (h.t > .3 + 3 * .42) { h.estado = 'leva'; h.t = 0; if (h.faca && R.tiraCutelo) { R.tiraCutelo(h.faca); h.faca = null; } }
      } else if (h.estado === 'leva') {
        segura = true;
        if (anda(h, h.joga, dt * .92)) { h.estado = 'joga'; h.t = 0; }
      } else if (h.estado === 'joga' && h.carrinho) {
        vira(h, R.yawJoga, dt);
        const pacs = h.carrinho.userData.carga.children;
        h.solta = h.solta || 0;
        if (h.t > .4 && pacs.length && h.t > .4 + h.solta * .15) {
          const pc = pacs[pacs.length - 1]; pc.updateMatrixWorld(true); const w = pc.getWorldPosition(new THREE.Vector3()); h.carrinho.userData.carga.remove(pc); pc.position.copy(w); pc.scale.setScalar(1); scene.add(pc); h.solta++;
          const ultimo = pacs.length === 0, n = h.n; if (A.somJogar) A.somJogar();
          voos.push({ o: pc, R, de: w, para: R.alvo(), t: 0, dur: R.fase === 'jornal' ? 1.2 : .55, h: R.fase === 'jornal' ? 4.6 : .9, n: ultimo ? n : 0, so: !ultimo });
          if (ultimo) h.n = 0;
        }
        if (!pacs.length && h.t > .4 + h.solta * .15 + .5) comecaDanca(h);
      } else if (h.estado === 'joga') {
        vira(h, R.yawJoga, dt);
        segura = h.t < .3;
        if (h.t > .3 && h.obj) {
          const o = h.obj, n = h.n; h.obj = null; if (A.somJogar) A.somJogar();
          voos.push({ o, R, de: o.position.clone(), para: R.alvo(), t: 0, dur: R.fase === 'jornal' ? 1.25 : .6, h: R.fase === 'jornal' ? 5 : 1.1, n });
          h.n = 0;
        }
        if (h.t > .8) comecaDanca(h);
      } else if (h.estado === 'danca') { // jogou no caminhão: dancinha virado pra câmera, e vai embora
        const c = window.__cam; if (c) vira(h, Math.atan2(c.position.x - h.pos.x, c.position.z - h.pos.z), dt);
        if (h.t > h.durDanca && (foiAgradecido(h) || h.t > h.durDanca + 12)) { // acabou a dancinha (e o tio já agradeceu): tchauzinho pra câmera
          if (h.dAct) h.dAct.fadeOut(.3); h.andar.reset().fadeIn(.3).play(); h.andar.timeScale = 0; h.estado = 'tchau'; h.t = 0; h.durTchau = fila.length + lista.length > 3 ? 1.6 : 3.0; // 3 s de tchau com a câmera nele
          const a = performance.now(); if (a - ultimoFocoSai > 5000) { h.focoSai = true; ultimoFocoSai = a; }
        }
      } else if (h.estado === 'tchau') {
        const c = window.__cam; if (c) vira(h, Math.atan2(c.position.x - h.pos.x, c.position.z - h.pos.z), dt);
        h.andar.timeScale = 0;
        if (h.t > (h.durTchau || 2.1)) { h.andar.timeScale = 1; h.estado = 'volta'; h.t = 0; h.focoSai = false; }
      } else if (h.estado === 'volta') {
        if (anda(h, h.volta, dt)) { h.estado = 'sai'; h.t = 0; const a = performance.now(); if (a - ultimoFocoEsq > 5000) { h.focoEsq = true; ultimoFocoEsq = a; } } // chegou na esquina: a câmera mostra ele saindo
      } else if (h.estado === 'sai') {
        if (anda(h, h.sai, dt)) { tira(h); lista.splice(i, 1); continue; }
      }
      h.pos.y = R.chao(h.pos.x);
      h.g.position.copy(h.pos); h.g.rotation.y = h.yaw;
      h.mixer.update(dt);
      h.g.updateMatrixWorld(true);
      if (h.maoTio && h.estado === 'entra' && h.ossos && performance.now() - h.maoTio.t < 200) { // de mãos dadas com o tio
        _l.set(-Math.cos(h.yaw), 0, Math.sin(h.yaw)); A.ikBraco([h.ossos.Rupperarm, h.ossos.Rforearm, h.ossos.Rhand], h.maoTio.p, _l.clone()); }
      if (h.estado === 'tchau' && h.ossos && h.ossos.Rupperarm) { // braço direito levantado, abanando a mão
        h.ossos.Rupperarm.getWorldPosition(_a); _f.set(Math.sin(h.yaw), 0, Math.cos(h.yaw)); _l.set(-_f.z, 0, _f.x); // _l aqui = direita do boneco
        const k = h.alt / 1.75, alvo = _a.clone().addScaledVector(_l, (.28 + Math.sin(h.t * (h.durTchau < 2 ? 18 : 12)) * .13) * k).addScaledVector(_f, .12 * k).add(_c.set(0, .5 * k, 0));
        A.ikBraco([h.ossos.Rupperarm, h.ossos.Rforearm, h.ossos.Rhand], alvo, _l.clone());
      }
      if (h.carrinho) {
        h.carrinho.userData.roda.rotation.x += (h.andar.timeScale > 0 ? h.v : 0) * dt / .17;
        if (h.ossos) { h.carrinho.updateMatrixWorld(true); const [me, md] = h.carrinho.userData.maos; _f.set(Math.sin(h.yaw), 0, Math.cos(h.yaw)); _l.set(_f.z, 0, -_f.x);
          A.ikBraco([h.ossos.Lupperarm, h.ossos.Lforearm, h.ossos.Lhand], h.carrinho.localToWorld(md.clone()), _l.clone());
          A.ikBraco([h.ossos.Rupperarm, h.ossos.Rforearm, h.ossos.Rhand], h.carrinho.localToWorld(me.clone()), _l.clone().negate()); }
        if (h.osCab) h.osCab.getWorldPosition(_a); else _a.copy(h.pos).setY(h.pos.y + h.alt);
        h.sp.position.set(_a.x, _a.y + h.sp.scale.y / 2 + .3 * h.alt / 1.75, _a.z); // foto e nome inteiros acima da cabeça
        continue;
      }
      // braços: sobem pra segurar a carga e descem quando solta
      h.braco = Math.max(0, Math.min(1, h.braco + (segura || h.estado === 'corta' ? dt * 6 : -dt * 4)));
      if (h.estado === 'corta' && h.obj) {
        h.obj.position.lerp(h.corta.tabua.clone().add(_c.set(0, .05, 0)), Math.min(1, dt * 10)); h.obj.rotation.set(0, h.yaw + Math.PI / 2, 0);
        if (faca && h.ossos) { // mão esquerda segura o peixe, a direita corta
          A.ikBraco([h.ossos.Rupperarm, h.ossos.Rforearm, h.ossos.Rhand], faca, _l.set(-Math.cos(h.yaw), 0, Math.sin(h.yaw)));
          if (h.faca && A.seguraCutelo) A.seguraCutelo(h.faca, h.ossos.Rhand, h.ossos.Rforearm, _l);
        }
        maos(h, h.corta.tabua.clone().add(_c.set(0, .08, 0)), true);
      } else if (h.obj || h.braco > .02) {
        const alvo = frente(h, new THREE.Vector3());
        if (h.obj) {
          if (h.estado === 'pega') { const k2 = Math.min(1, h.t / .45); h.obj.position.lerpVectors(h.obj0, alvo, k2); h.obj.position.y += Math.sin(k2 * Math.PI) * .25; }
          else h.obj.position.copy(alvo);
          h.obj.rotation.set(0, h.yaw + (R.fase === 'jornal' ? 0 : Math.PI / 2), 0);
        }
        if (h.braco > .02) { const p = h.obj ? h.obj.position : alvo; maos(h, new THREE.Vector3().copy(h.pos).setY(p.y - .35).lerp(p, h.braco)); }
      }
      // nome e foto de quem mandou, em cima da cabeça
      if (h.osCab) h.osCab.getWorldPosition(_a); else _a.copy(h.pos).setY(h.pos.y + h.alt);
      h.sp.position.set(_a.x, _a.y + h.sp.scale.y / 2 + .3 * h.alt / 1.75, _a.z); // foto e nome inteiros acima da cabeça
    }
    // carga voando pro caminhão / pro balde
    for (let i = voos.length - 1; i >= 0; i--) {
      const v = voos[i]; v.t += dt / v.dur; const k = Math.min(1, v.t);
      v.o.position.lerpVectors(v.de, v.para, k); v.o.position.y += Math.sin(k * Math.PI) * v.h; v.o.rotation.z += dt * 8;
      if (k >= 1) { voos.splice(i, 1); (v.R.tira || ((o) => scene.remove(o)))(v.o); if (v.n) { v.R.libera(v.n); v.R.chegou(v.n); } }
    }
  }
  // cada diamante = um ajudante (um pacote de jornal / um peixe). Devolve quantas unidades foram reservadas.
  function chegam(f, q) {
    const R = rotaDe(J.fase); if (!R) return 0;
    q = Math.max(1, Math.min(400, Math.floor(q) || 1));
    let usado = 0;
    for (let i = 0; i < q; i++) {
      const livre = R.restam(); if (livre <= 0) break;
      const n = Math.min(R.por, livre); R.reserva(n); usado += n;
      fila.push({ n, fase: J.fase, nome: (f.nome || '?').slice(0, 24), foto: f.foto || '' });
    }
    return usado;
  }
  function chegaCarrinho(f, pacotes) {
    const R = rotaDe(J.fase); if (!R) return 0;
    const n = Math.min(Math.max(1, pacotes) * R.por, R.restam()); if (n <= 0) return 0;
    R.reserva(n); fila.unshift({ n, pac: Math.max(1, pacotes), carrinho: true, fase: J.fase, nome: (f.nome || '?').slice(0, 24), foto: f.foto || '' });
    return n;
  }
  function limpa() {
    for (const h of lista) { tira(h); if (h.n) h.R.libera(h.n); }
    for (const it of fila) { const R = rotaDe(it.fase); if (R) R.libera(it.n); }
    for (const v of voos) { (v.R.tira || ((o) => scene.remove(o)))(v.o); v.R.libera(v.n); }
    lista.length = 0; fila.length = 0; voos.length = 0;
  }
  const grupo = () => lista.filter(h => h.estado === 'danca' || h.estado === 'tchau'); // dançando ou dando tchau juntos
  return { _lista: () => lista, foco, grupo, tapinha, vindo, montaCarrinho, update, chegam, chegaCarrinho, limpa, agradeceu, quantos: () => lista.length + fila.length, dbg: () => ({ fila: fila.length, l: lista.map(h => [h.estado, +h.pos.x.toFixed(1), +h.pos.z.toFixed(1), h.dNome || '']), clips: lista[0] && lista[0].acts ? Object.keys(lista[0].acts) : [], foco: (foco() || {}).estado || null }) };
}
