// =====================================================================
// AJUDANTES (modo jogo, fase do jornal): cada rosa traz um ajudante do bairro.
// Ele chega andando, pega um pacote na banca, leva até o caminhão, joga no baú
// e vai embora. Cada ajudante = 1 pacote (5 jornais). Muitos de uma vez: no
// máximo MAX na tela, o resto espera a vez.
// =====================================================================
import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';

const MAX = 8;

export function criaAjudantes(A) {
  // A: { scene, kit:()=>npcKit, clipes, J, RUA, PILHA, ENTREGA, CAMINHAO, novoPacote, tiraPacote, bocaMundo, chegouNoCaminhao, somJogar, pop, PACOTE }
  const { scene, J, RUA, PILHA, ENTREGA, CAMINHAO } = A;
  const lista = [], fila = [];
  let k = 0;
  const chaoY = (x) => Math.abs(x - RUA) < 3.65 ? .02 : .16;
  const _a = new THREE.Vector3(), _b = new THREE.Vector3();

  function novo(item) {
    const kit = A.kit(); if (!kit || !A.clipes.carregando_caixa) return false;
    const m = cloneSkinned(kit.base);
    const altura = 1.62 + Math.random() * .25, s = altura / kit.h0;
    const mat = kit.srcMat.clone(); mat.map = kit.texs[(k * 3 + 1) % kit.texs.length]; mat.metalness = 0; mat.roughness = .9;
    m.traverse(o => { if (o.isMesh) { o.material = mat; o.frustumCulled = false; } });
    m.scale.setScalar(s); m.position.y = -kit.box.min.y * s;
    if (kit.cab && kit.enfeita) try { kit.enfeita(m, kit.cab, k + 2); } catch { }
    const g = new THREE.Group(); g.add(m); scene.add(g);
    const mixer = new THREE.AnimationMixer(m), acts = {};
    acts.andar = mixer.clipAction(kit.clip);
    for (const n of ['carregando_caixa', 'pegando_objeto', 'arremessando']) {
      const a = mixer.clipAction(A.clipes[n]); acts[n] = a;
      if (n !== 'carregando_caixa') { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
    }
    const ossos = {}; m.traverse(o => { if (o.isBone && /LeftHand$/.test(o.name)) ossos.e = o; if (o.isBone && /RightHand$/.test(o.name)) ossos.d = o; });
    const i = k++;
    const lado = (i % 3) - 1;
    const h = {
      g, mixer, acts, ossos, atual: null, estado: 'entra', t: 0, n: item.n, nome: item.nome,
      pos: new THREE.Vector3(RUA + 7.4 + (i % 3) * .45, 0, PILHA.z + 7.5 + (i % 4) * .9),
      pega: new THREE.Vector3(PILHA.x - .35 - (i % 3) * .55, 0, PILHA.z - 1.05 - (i % 2) * .45), // lado da pilha que dá pro caminhão (o tio fica do outro lado)
      joga: new THREE.Vector3(ENTREGA.x + lado * .85, 0, ENTREGA.z + .4 + (i % 2) * .5),
      volta: new THREE.Vector3(RUA + 7.2 + Math.random() * .6, 0, ENTREGA.z + .6), // sobe pra calçada antes de ir embora (não atravessa o caminhão)
      sai: new THREE.Vector3(RUA + 7.4 + Math.random() * .6, 0, CAMINHAO.z - 14),
      vel: kit.passo * altura, pacote: null, yaw: Math.PI,
    };
    toca(h, 'andar');
    lista.push(h);
    return true;
  }
  function toca(h, n, ts = 1) {
    const a = h.acts[n]; if (h.atual === a) return;
    a.reset(); a.timeScale = ts; a.play();
    if (h.atual) a.crossFadeFrom(h.atual, .2, false);
    h.atual = a;
  }
  // anda até o ponto; devolve true quando chega
  function anda(h, alvo, dt, vel) {
    const dx = alvo.x - h.pos.x, dz = alvo.z - h.pos.z, d = Math.hypot(dx, dz);
    if (d < .12) return true;
    const passo = Math.min(d, vel * dt); h.pos.x += dx / d * passo; h.pos.z += dz / d * passo;
    vira(h, Math.atan2(dx, dz), dt);
    return false;
  }
  function vira(h, alvo, dt) { let d = alvo - h.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); h.yaw += d * Math.min(1, dt * 8); }
  function tira(h) {
    if (h.pacote) A.tiraPacote(h.pacote);
    scene.remove(h.g); h.mixer.stopAllAction();
    h.g.traverse(o => { if (o.isMesh && o.material && o.material.dispose) o.material.dispose(); });
  }

  function update(dt) {
    if (J.fase !== 'jornal') { if (lista.length || fila.length) limpa(); return; }
    while (lista.length < MAX && fila.length && A.kit()) { if (!novo(fila[0])) break; fila.shift(); }
    for (let i = lista.length - 1; i >= 0; i--) {
      const h = lista[i]; h.t += dt;
      if (h.estado === 'entra') {
        toca(h, 'andar', 1.4 / h.vel);
        if (anda(h, h.pega, dt, 1.4)) { h.estado = 'pega'; h.t = 0; toca(h, 'pegando_objeto', 1.6); }
      } else if (h.estado === 'pega') {
        vira(h, 0, dt); // de frente pra pilha
        if (h.t > .45 && !h.pacote) h.pacote = A.novoPacote();
        if (h.t > 1.0) { h.estado = 'leva'; h.t = 0; toca(h, 'carregando_caixa'); }
      } else if (h.estado === 'leva') {
        if (anda(h, h.joga, dt, 1.5)) { h.estado = 'joga'; h.t = 0; toca(h, 'arremessando', 1.35); }
      } else if (h.estado === 'joga') {
        vira(h, Math.PI, dt); // de frente pro baú
        if (h.t > .62 && h.pacote) {
          const c = h.pacote, n = h.n; h.pacote = null; A.somJogar();
          J.voos.push({ obj: c, de: c.position.clone(), para: A.bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .6, 0, -.4)), t: 0, dur: .6, h: 1.2, gira: true,
            fim: (o) => { A.tiraPacote(o); J.voando -= n; A.chegouNoCaminhao(n); } });
          h.n = 0;
        }
        if (h.t > 1.2) { h.estado = 'volta'; h.t = 0; toca(h, 'andar', 1.4 / h.vel); }
      } else if (h.estado === 'volta') {
        if (anda(h, h.volta, dt, 1.5)) h.estado = 'sai';
      } else if (h.estado === 'sai') {
        if (anda(h, h.sai, dt, 1.5)) { tira(h); lista.splice(i, 1); continue; }
      }
      h.pos.y = chaoY(h.pos.x);
      h.g.position.copy(h.pos); h.g.rotation.y = h.yaw;
      h.mixer.update(dt);
      if (h.pacote && h.ossos.e && h.ossos.d) {
        h.g.updateMatrixWorld(true);
        h.ossos.e.getWorldPosition(_a); h.ossos.d.getWorldPosition(_b);
        h.pacote.position.copy(_a).add(_b).multiplyScalar(.5);
        h.pacote.position.x += Math.sin(h.yaw) * .06; h.pacote.position.z += Math.cos(h.yaw) * .06; h.pacote.position.y += .02;
        h.pacote.rotation.set(0, h.yaw, 0);
      }
    }
  }
  // uma rosa = um ajudante. Devolve quantos jornais foram reservados.
  function chegam(f, total) {
    const q = Math.max(1, Math.min(300, Number(f.qtd) || 1));
    const por = Math.max(1, Math.round(total / q));
    let usado = 0;
    for (let i = 0; i < q; i++) {
      const livre = A.restam(); if (livre <= 0) break;
      const n = Math.min(por, livre); J.voando += n; usado += n;
      fila.push({ n, nome: (f.nome || '').slice(0, 16) });
    }
    return usado;
  }
  function limpa() {
    for (const h of lista) { tira(h); J.voando -= h.n; }
    for (const it of fila) J.voando -= it.n;
    lista.length = 0; fila.length = 0; J.voando = Math.max(0, J.voando);
  }
  return { update, chegam, limpa, quantos: () => lista.length + fila.length, dbg: () => ({ fila: fila.length, l: lista.map(h => [h.estado, +h.pos.x.toFixed(1), +h.pos.z.toFixed(1), +h.t.toFixed(1)]) }) };
}
