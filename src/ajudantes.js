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

  function novo(item) {
    const kits = A.turma(); if (!kits || !kits.length) return false;
    let kk = Math.floor(Math.random() * kits.length); if (kk === ultimoK) kk = (kk + 1) % kits.length; ultimoK = kk;
    const kit = kits[kk];
    const pe = A.clonaPessoa(kit);
    const g = new THREE.Group(); g.add(pe.inner); scene.add(g);
    const acts = pe.acts; for (const nm in acts) if (nm !== 'andar') acts[nm].stop();
    let osCab = null; pe.inner.traverse(o => { if (!osCab && /^bip[_\s]?Head\d*_\d+$/i.test(o.name)) osCab = o; });
    if (!osCab) pe.inner.traverse(o => { if (!osCab && o.isBone && /head/i.test(o.name) && !/nub|top|end/i.test(o.name)) osCab = o; });
    const sp = rotulo(item.nome, item.foto); scene.add(sp);
    const i = k++;
    const vel = (A.passo() || 1.5) * kit.alt / 1.78; // velocidade do "andar" dele com timeScale 1
    const pressa = fila.length > 20 ? 1.35 : 1;
    const h = {
      g, mixer: pe.mixer, andar: acts.andar, ossos: A.ossosBraco(pe.inner), osCab, sp, alt: kit.alt, estado: 'entra', t: 0, n: item.n, nome: item.nome,
      pos: new THREE.Vector3(RUA + 6.3 + Math.random() * 2.3, 0, PILHA.z + 7 + Math.random() * 2.5),
      pega: new THREE.Vector3(PILHA.x - .35 - (i % 3) * .55, 0, PILHA.z - 1.05 - (i % 2) * .45), // lado da pilha que dá pro caminhão (o tio fica do outro lado)
      joga: new THREE.Vector3(ENTREGA.x + ((i % 5) - 2) * .5, 0, ENTREGA.z + .4 + (i % 2) * .5),
      volta: new THREE.Vector3(RUA + 6.8 + Math.random() * 1.6, 0, ENTREGA.z + .6), // sobe pra calçada antes de ir embora (não atravessa o caminhão)
      sai: new THREE.Vector3(RUA + 6.8 + Math.random() * 1.6, 0, CAMINHAO.z - 14),
      vel, v: 1.55 * pressa, pacote: null, pac0: null, yaw: Math.PI, braco: 0,
    };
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
    if (h.pacote) A.tiraPacote(h.pacote);
    soltaRotulo(h.nome, h.sp);
    scene.remove(h.g); h.mixer.stopAllAction();
    h.g.traverse(o => { if (o.isMesh) o.material.dispose?.(); }); // a textura é do modelo (dividida): não descarta
  }
  // onde o pacote fica: na frente do peito, segurado com as duas mãos
  function frente(h, out) {
    const o = h.ossos; if (!o) return out.copy(h.pos).setY(h.pos.y + h.alt * .62);
    o.Lupperarm.getWorldPosition(_a); o.Rupperarm.getWorldPosition(_b);
    _f.set(Math.sin(h.yaw), 0, Math.cos(h.yaw));
    return out.copy(_a).add(_b).multiplyScalar(.5).addScaledVector(_f, .32 * h.alt / 1.75).setY((_a.y + _b.y) / 2 - .2 * h.alt / 1.75);
  }
  function maos(h, alvo) {
    const o = h.ossos; if (!o) return;
    _f.set(Math.sin(h.yaw), 0, Math.cos(h.yaw)); _l.set(_f.z, 0, -_f.x); // _l = esquerda do boneco
    const lado = .2 * h.alt / 1.75;
    A.ikBraco([o.Lupperarm, o.Lforearm, o.Lhand], alvo.clone().addScaledVector(_l, lado), _l.clone());
    A.ikBraco([o.Rupperarm, o.Rforearm, o.Rhand], alvo.clone().addScaledVector(_l, -lado), _l.clone().negate());
  }

  function update(dt) {
    if (J.fase !== 'jornal') { if (lista.length || fila.length) limpa(); return; }
    const agora = performance.now();
    if (lista.length < MAX && fila.length && agora > proxEntrada && A.turma()) {
      const it = fila[0]; if (novo(it)) { fila.shift(); proxEntrada = agora + (fila.length > 20 ? 260 : 420); }
    }
    for (let i = lista.length - 1; i >= 0; i--) {
      const h = lista[i]; h.t += dt;
      let segura = false;
      if (h.estado === 'entra') {
        if (anda(h, h.pega, dt)) { h.estado = 'pega'; h.t = 0; }
      } else if (h.estado === 'pega') {
        vira(h, 0, dt); // de frente pra pilha
        if (!h.pacote) { h.pacote = A.novoPacote(); h.pac0 = new THREE.Vector3(PILHA.x - .2, PILHA.y + .9, PILHA.z - .3); }
        segura = true;
        if (h.t > .55) { h.estado = 'leva'; h.t = 0; }
      } else if (h.estado === 'leva') {
        segura = true;
        if (anda(h, h.joga, dt * .92)) { h.estado = 'joga'; h.t = 0; }
      } else if (h.estado === 'joga') {
        vira(h, Math.PI, dt); // de frente pro baú
        segura = h.t < .3;
        if (h.t > .3 && h.pacote) {
          const c = h.pacote, n = h.n; h.pacote = null; A.somJogar();
          J.voos.push({ obj: c, de: c.position.clone(), para: A.bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .6, 0, -.4)), t: 0, dur: .6, h: 1.2, gira: true,
            fim: (o) => { A.tiraPacote(o); J.voando -= n; A.chegouNoCaminhao(n); } });
          h.n = 0;
        }
        if (h.t > .8) { h.estado = 'volta'; h.t = 0; }
      } else if (h.estado === 'volta') {
        if (anda(h, h.volta, dt)) h.estado = 'sai';
      } else if (h.estado === 'sai') {
        if (anda(h, h.sai, dt)) { tira(h); lista.splice(i, 1); continue; }
      }
      h.pos.y = chaoY(h.pos.x);
      h.g.position.copy(h.pos); h.g.rotation.y = h.yaw;
      h.mixer.update(dt);
      h.g.updateMatrixWorld(true);
      // braços: sobem pra segurar o pacote e descem quando solta
      h.braco = Math.max(0, Math.min(1, h.braco + (segura ? dt * 6 : -dt * 4)));
      if (h.pacote || h.braco > .02) {
        const alvo = frente(h, new THREE.Vector3());
        if (h.pacote) {
          if (h.estado === 'pega') { const k2 = Math.min(1, h.t / .45); h.pacote.position.lerpVectors(h.pac0, alvo, k2); h.pacote.position.y += Math.sin(k2 * Math.PI) * .25; }
          else h.pacote.position.copy(alvo);
          h.pacote.rotation.set(0, h.yaw, 0);
        }
        if (h.braco > .02) { const p = h.pacote ? h.pacote.position : alvo; maos(h, new THREE.Vector3().copy(h.pos).setY(p.y - .35).lerp(p, h.braco)); }
      }
      // nome e foto de quem mandou, em cima da cabeça
      if (h.osCab) h.osCab.getWorldPosition(_a); else _a.copy(h.pos).setY(h.pos.y + h.alt);
      h.sp.position.set(_a.x, _a.y + .38 * h.alt / 1.75, _a.z);
    }
  }
  // cada diamante = um ajudante (um pacote). Devolve quantos jornais foram reservados.
  function chegam(f, q) {
    q = Math.max(1, Math.min(400, Math.floor(q) || 1));
    let usado = 0;
    for (let i = 0; i < q; i++) {
      const livre = A.restam(); if (livre <= 0) break;
      const n = Math.min(A.PACOTE, livre); J.voando += n; usado += n;
      fila.push({ n, nome: (f.nome || '?').slice(0, 24), foto: f.foto || '' });
    }
    return usado;
  }
  function limpa() {
    for (const h of lista) { tira(h); J.voando -= h.n; }
    for (const it of fila) J.voando -= it.n;
    lista.length = 0; fila.length = 0; J.voando = Math.max(0, J.voando);
  }
  return { update, chegam, limpa, quantos: () => lista.length + fila.length, dbg: () => ({ fila: fila.length, l: lista.map(h => [h.estado, +h.pos.x.toFixed(1), +h.pos.z.toFixed(1)]) }) };
}
