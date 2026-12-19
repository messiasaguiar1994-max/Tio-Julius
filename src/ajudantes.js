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
  const { scene, J, RUA, PILHA, ENTREGA, CAMINHAO } = A;
  const lista = [], fila = [];
  let k = 0, ultimoK = -1, proxEntrada = 0;
  const chaoY = (x) => Math.abs(x - RUA) < 3.65 ? .02 : .16;
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _f = new THREE.Vector3(), _l = new THREE.Vector3();

  const { pega: rotulo, solta: soltaRotulo } = A.rotulos;
  // cada fase diz por onde o ajudante anda e o que ele carrega
  const rotaJornal = {
    fase: 'jornal', chao: (x) => chaoY(x),
    inicio: () => new THREE.Vector3(RUA + 6.3 + Math.random() * 2.3, 0, PILHA.z + 7 + Math.random() * 2.5),
    pega: (i) => new THREE.Vector3(PILHA.x - .35 - (i % 3) * .55, 0, PILHA.z - 1.05 - (i % 2) * .45), yawPega: 0, // lado da pilha que dá pro caminhão
    origem: () => new THREE.Vector3(PILHA.x - .2, PILHA.y + .9, PILHA.z - .3),
    objeto: () => A.novoPacote(), tira: (o) => A.tiraPacote(o),
    joga: (i) => new THREE.Vector3(ENTREGA.x + ((i % 5) - 2) * .5, 0, ENTREGA.z + .4 + (i % 2) * .5), yawJoga: Math.PI,
    alvo: () => A.bocaMundo(new THREE.Vector3()).add(new THREE.Vector3((Math.random() - .5) * .6, 0, -.4)),
    chegou: (n) => A.chegouNoCaminhao(n),
    volta: () => new THREE.Vector3(RUA + 6.8 + Math.random() * 1.6, 0, ENTREGA.z + .6), // sobe pra calçada antes de ir embora
    sai: () => new THREE.Vector3(RUA + 6.8 + Math.random() * 1.6, 0, CAMINHAO.z - 14),
    restam: () => A.restam(), reserva: (n) => { J.voando += n; }, libera: (n) => { J.voando = Math.max(0, J.voando - n); },
    por: A.PACOTE,
  };
  const rotaDe = (fase) => fase === 'jornal' ? rotaJornal : (A.rotaPeixe && A.rotaPeixe());
  let faseDosAjudantes = null;
  const voos = [];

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
      pos: R.inicio(i), pega: R.pega(i), corta: R.corta ? R.corta(i) : null, joga: R.joga(i), volta: R.volta(i), sai: R.sai(i),
      vel, v: 1.55 * pressa, obj: null, obj0: null, yaw: Math.PI, braco: 0, golpes: 0, faca: null,
    };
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

  function update(dt) {
    if (J.fase !== faseDosAjudantes) { if (lista.length || fila.length || voos.length) limpa(); faseDosAjudantes = J.fase; }
    const agora = performance.now();
    if (lista.length < MAX && fila.length && agora > proxEntrada && A.turma()) {
      const it = fila[0]; if (novo(it)) { fila.shift(); proxEntrada = agora + (fila.length > 20 ? 260 : 420); } else if (!rotaDe(it.fase)) fila.shift();
    }
    for (let i = lista.length - 1; i >= 0; i--) {
      const h = lista[i], R = h.R; h.t += dt;
      let segura = false, faca = null;
      if (h.estado === 'entra') {
        if (anda(h, h.pega, dt)) { h.estado = 'pega'; h.t = 0; }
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
      } else if (h.estado === 'joga') {
        vira(h, R.yawJoga, dt);
        segura = h.t < .3;
        if (h.t > .3 && h.obj) {
          const o = h.obj, n = h.n; h.obj = null; if (A.somJogar) A.somJogar();
          voos.push({ o, R, de: o.position.clone(), para: R.alvo(), t: 0, dur: .6, h: 1.1, n });
          h.n = 0;
        }
        if (h.t > .8) { h.estado = 'volta'; h.t = 0; }
      } else if (h.estado === 'volta') {
        if (anda(h, h.volta, dt)) h.estado = 'sai';
      } else if (h.estado === 'sai') {
        if (anda(h, h.sai, dt)) { tira(h); lista.splice(i, 1); continue; }
      }
      h.pos.y = R.chao(h.pos.x);
      h.g.position.copy(h.pos); h.g.rotation.y = h.yaw;
      h.mixer.update(dt);
      h.g.updateMatrixWorld(true);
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
      h.sp.position.set(_a.x, _a.y + .4 * h.alt / 1.75, _a.z);
    }
    // carga voando pro caminhão / pro balde
    for (let i = voos.length - 1; i >= 0; i--) {
      const v = voos[i]; v.t += dt / v.dur; const k = Math.min(1, v.t);
      v.o.position.lerpVectors(v.de, v.para, k); v.o.position.y += Math.sin(k * Math.PI) * v.h; v.o.rotation.z += dt * 8;
      if (k >= 1) { voos.splice(i, 1); (v.R.tira || ((o) => scene.remove(o)))(v.o); v.R.libera(v.n); v.R.chegou(v.n); }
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
  function limpa() {
    for (const h of lista) { tira(h); if (h.n) h.R.libera(h.n); }
    for (const it of fila) { const R = rotaDe(it.fase); if (R) R.libera(it.n); }
    for (const v of voos) { (v.R.tira || ((o) => scene.remove(o)))(v.o); v.R.libera(v.n); }
    lista.length = 0; fila.length = 0; voos.length = 0;
  }
  return { update, chegam, limpa, quantos: () => lista.length + fila.length, dbg: () => ({ fila: fila.length, l: lista.map(h => [h.estado, +h.pos.x.toFixed(1), +h.pos.z.toFixed(1)]) }) };
}
