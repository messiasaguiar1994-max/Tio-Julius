// =====================================================================
// PRESENTES DO MODO JOGO (fase do jornal)
//   1 diamante ........ ajudante (ajudantes.js)
//   2 a 9 diamantes ... CAFÉ TURBO: o tio dá um gole, sente o poder, uma luz amarela desce nele
//                       e ele leva os pacotes num piscar de olhos (1 pacote por diamante)
//   10 a 29 ........... PÁSSARO LADRÃO (rouba um pacote) ou VENTANIA (os jornais saem voando)
//   30 a 99 ........... CARRINHO DE MÃO (um ajudante chega empurrando: 1 pacote por diamante)
//   100 ou mais ....... EMPILHADEIRA (um palete inteiro: 1 pacote por diamante)
// Caminhão cheio = FESTA: fogos, turma dançando e o Top 3 ajudantes do dia.
// =====================================================================
import * as THREE from 'three';

export function tipoDoPresente(moedas) {
  const m = Math.max(1, Number(moedas) || 1);
  if (m <= 1) return 'ajudante';
  if (m < 10) return 'cafe';
  if (m < 30) return 'bagunca';
  if (m < 100) return 'carrinho';
  return 'empilhadeira';
}

export function criaPresentes(P) {
  // P: { C, J, scene, tio, anim, pop, aviso, ruido, ctxSom, saida, somJogar, somPlim, novoPacote, tiraPacote, bocaMundo, chegouNoCaminhao,
  //      restam, PACOTE, RUA, PILHA, PEGA, ENTREGA, BOCA, CAMINHAO, rotulos, criaAve, texturaJornal, grito, turma, clonaPessoa, ossosBraco, ikBraco, desenhaPilha }
  const { scene, J, tio, PACOTE } = P;
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
  const chaoY = (x) => Math.abs(x - P.RUA) < 3.65 ? .02 : .16;
  const mat = (cor, r = .6, m = 0, extra = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: r, metalness: m, ...extra });
  const tudo = []; // coisas animadas (cada uma tem update(dt) que devolve false quando acaba)
  const os = {}; tio.obj.traverse(o => { if (o.isBone) { const n = o.name.replace(/^mixamorig:?/, ''); if (!os[n]) os[n] = o; } });

  // ---------- quem mais ajudou hoje (pro Top 3 da festa)
  J.top = J.top || {};
  function soma(nome, foto, jornais) { if (!nome || !(jornais > 0)) return; const t = J.top[nome] || (J.top[nome] = { foto: '', n: 0 }); t.n += jornais; if (foto) t.foto = foto; }

  // =================================================================== CAFÉ TURBO
  const copo = (() => { const g = new THREE.Group();
    const c = new THREE.Mesh(new THREE.CylinderGeometry(.045, .035, .09, 14), mat(0xffffff, .5)); g.add(c);
    const cafe = new THREE.Mesh(new THREE.CircleGeometry(.04, 14), mat(0x4a2c17, .3)); cafe.rotation.x = -Math.PI / 2; cafe.position.y = .04; g.add(cafe);
    const vap = new THREE.Mesh(new THREE.ConeGeometry(.03, .14, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .35, depthWrite: false })); vap.position.y = .12; g.add(vap); g.userData.vap = vap;
    g.scale.setScalar(1.7); g.visible = false; scene.add(g); return g; })();
  // a luz amarela que desce em cima dele
  const luz = new THREE.PointLight(0xffd23f, 0, 7, 1.4); scene.add(luz);
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(.35, 1.1, 4.2, 28, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  cone.renderOrder = 6; scene.add(cone);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,240,150,1)'); gr.addColorStop(.4, 'rgba(255,214,63,.55)'); gr.addColorStop(1, 'rgba(255,200,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t; })(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
  aura.scale.set(2.4, 3.2, 1); aura.renderOrder = 6; scene.add(aura);
  const faiscaG = new THREE.SphereGeometry(.035, 6, 4), faiscaM = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const faiscas = [];
  const somPoder = () => { const a = P.ctxSom(); if (!a) return; [392, 523, 659, 784, 1046].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o.frequency.value = f; const t = a.currentTime + i * .07; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g); g.connect(P.saida()); o.start(t); o.stop(t + .55); }); P.ruido(.6, 300, 3000, .25, .8); };
  const somGole = () => P.ruido(.25, 400, 180, .35, 2.2);

  function cafe(f, pacotes) {
    const n = Math.max(1, Math.min(25, pacotes));
    if (J.cafe) { J.cafe.falta += n; J.cafe.quem.push(f.nome); P.pop('☕ ' + (f.nome || '').slice(0, 16) + ' +' + n + ' pacotes no turbo', '#fde68a'); soma(f.nome, f.foto, n * PACOTE); return; }
    J.cafe = { fase: 'espera', t: 0, falta: n, quem: [f.nome], nome: f.nome };
    soma(f.nome, f.foto, n * PACOTE);
    P.pop('☕ Café de ' + (f.nome || '').slice(0, 14), '#fde68a');
  }
  // chamado pelo trabalho quando o tio joga um pacote no caminhão
  function pacoteEntregue() {
    const c = J.cafe; if (!c || c.fase !== 'turbo') return;
    c.falta--; if (c.falta <= 0 || P.restam() <= 0) fimCafe();
  }
  function fimCafe() {
    const c = J.cafe; if (!c) return; J.cafe = null;
    P.pop('⚡ TURBO DO CAFÉ ACABOU', '#fde68a');
    // agora sim ele agradece (do jeitão dele)
    try { window.__sock && window.__sock.emit('jogoAgradece', { tipo: 'cafe', nomes: c.quem.slice(0, 3) }); } catch { }
  }
  function updateCafe(dt) {
    const c = J.cafe, agora = performance.now();
    let brilho = 0;
    if (c) {
      if (c.fase === 'espera') { if (J.estado === 'livre') { c.fase = 'bebe'; c.t = 0; } }
      else if (c.fase === 'bebe') {
        c.t += dt;
        // braço direito leva o copo à boca, ele dá um gole e balança a cabeça sentindo o poder
        copo.visible = c.t < 2.0;
        if (os.RightArm && os.Head) {
          tio.obj.updateMatrixWorld(true);
          os.Head.getWorldPosition(_a); const fr = _b.set(Math.sin(tio.yaw), 0, Math.cos(tio.yaw)), dir = _c.set(-Math.cos(tio.yaw), 0, Math.sin(tio.yaw));
          const boca = _a.clone().addScaledVector(fr, .16).add(new THREE.Vector3(0, -.07, 0));
          const baixo = _a.clone().addScaledVector(fr, .35).addScaledVector(dir, .22).add(new THREE.Vector3(0, -.55, 0));
          const k = c.t < .5 ? c.t / .5 : c.t < 1.1 ? 1 : Math.max(0, 1 - (c.t - 1.1) / .4);
          const alvo = baixo.clone().lerp(boca, k);
          P.ikBraco([os.RightArm, os.RightForeArm, os.RightHand], alvo, dir);
          os.RightHand.getWorldPosition(copo.position); copo.position.y += .02;
          copo.rotation.set(k > .9 ? -.9 * fr.z : 0, 0, k > .9 ? .9 * fr.x : 0);
          if (c.t > .55 && !c.gole) { c.gole = 1; somGole(); }
          if (c.t > 1.15 && c.t < 2.1) { const s = Math.sin((c.t - 1.15) * 26) * .45 * (1 - (c.t - 1.15) / .95); os.Head.rotation.y += s; os.Head.updateMatrixWorld(true); }
        }
        if (c.t > 1.2 && !c.poder) { c.poder = 1; somPoder(); P.aviso('☕⚡ SUPER CAFÉ!<small>' + (c.nome || '').slice(0, 18) + ' deu o poder da velocidade pro Tio</small>', 3200); }
        if (c.t > 2.4) { c.fase = 'turbo'; c.t = 0; copo.visible = false; }
      } else if (c.fase === 'turbo') {
        c.t += dt; if (c.t > 60) fimCafe(); // segurança
      }
      brilho = c.fase === 'bebe' ? Math.max(0, Math.min(1, (c.t - 1.15) / .4)) : c.fase === 'turbo' ? 1 : 0;
    } else copo.visible = false;
    // luz amarela em cima dele + faíscas
    const p = tio.obj.position;
    luz.intensity += ((brilho ? 9 + Math.sin(agora / 70) * 2 : 0) - luz.intensity) * Math.min(1, dt * 8);
    luz.position.set(p.x, p.y + 2.6, p.z + .3);
    cone.material.opacity += (brilho * .22 - cone.material.opacity) * Math.min(1, dt * 8); cone.visible = cone.material.opacity > .01; cone.position.set(p.x, p.y + 2.1, p.z);
    aura.material.opacity += (brilho * .75 - aura.material.opacity) * Math.min(1, dt * 8); aura.visible = aura.material.opacity > .01; aura.position.set(p.x, p.y + 1.05, p.z);
    if (brilho > .5 && Math.random() < dt * 40) { const m = new THREE.Mesh(faiscaG, faiscaM); m.position.set(p.x + (Math.random() - .5) * .8, p.y + Math.random() * 1.8, p.z + (Math.random() - .5) * .8); scene.add(m); faiscas.push({ m, t: 0, v: .6 + Math.random() }); }
    for (let i = faiscas.length - 1; i >= 0; i--) { const s = faiscas[i]; s.t += dt; s.m.position.y += s.v * dt; s.m.scale.setScalar(Math.max(.01, 1 - s.t / .7)); if (s.t > .7) { scene.remove(s.m); faiscas.splice(i, 1); } }
  }

  // =================================================================== PÁSSARO LADRÃO (a garça)
  function passaro(f, q = 1) {
    q = Math.max(1, Math.min(3, q));
    P.pop('🐦 Pássaro de ' + (f.nome || '').slice(0, 14) + '!', '#fca5a5');
    for (let i = 0; i < q; i++) setTimeout(() => umPassaro(f, i), i * 1400);
  }
  function umPassaro(f, i) {
    const ave = P.criaAve(); if (!ave) return; scene.add(ave);
    const sp = P.rotulos.pega((f.nome || '?').slice(0, 24), f.foto || ''); sp.scale.multiplyScalar(.9); scene.add(sp);
    const lado = i % 2 ? -1 : 1;
    const de = new THREE.Vector3(tio.pos.x + lado * 9, 7, tio.pos.z - 6);
    let alvo = null, roubou = null, t = 0, estado = 'vem', gritou = false;
    const sai = new THREE.Vector3(tio.pos.x - lado * 10, 9, tio.pos.z - 14);
    ave.position.copy(de);
    tudo.push({ update(dt) {
      t += dt;
      // a ave mira no pacote que o tio carrega; se ele estiver de mãos vazias, num pacote da banca
      if (estado === 'vem') {
        alvo = J.carregando ? J.carregando.position.clone().add(_a.set(0, .25, 0)) : P.PILHA.clone().add(_a.set(-.2, 1.25, 0));
        const d = _b.subVectors(alvo, ave.position), dist = d.length();
        if (dist > 3 && !gritou) { }
        if (dist < 3.5 && !gritou) { gritou = true; P.grito('passaro'); }
        if (dist < .25) {
          estado = 'leva'; t = 0;
          if (J.carregando) { roubou = J.carregando; J.carregando = null; } // tirou da mão dele!
          else { roubou = P.novoPacote(); roubou.position.copy(alvo); }
          P.ruido(.3, 2500, 900, .35, 1.2);
          P.pop('🐦 Levou um pacote!', '#fca5a5');
        } else ave.position.addScaledVector(d.normalize(), Math.min(dist, 9 * dt));
        ave.lookAt(alvo);
      } else {
        const d = _b.subVectors(sai, ave.position), dist = d.length();
        ave.position.addScaledVector(d.normalize(), Math.min(dist, 7 * dt)); ave.lookAt(sai);
        if (roubou) { roubou.position.copy(ave.position).add(_a.set(0, -.35, 0)); roubou.rotation.y += dt * 2; }
        if (dist < .3 || t > 6) { scene.remove(ave); if (roubou) P.tiraPacote(roubou); P.rotulos.solta((f.nome || '?').slice(0, 24), sp); return false; }
      }
      const bate = Math.sin(performance.now() / 55) * .7;
      if (ave.userData.asas) for (const [piv, s] of ave.userData.asas) piv.rotation.z = s * bate;
      if (ave.userData.flap) ave.userData.flap.value = bate;
      sp.position.copy(ave.position).add(_a.set(0, .7, 0));
      return true;
    } });
  }

  // =================================================================== VENTANIA
  const folhaG = new THREE.PlaneGeometry(.34, .42);
  let folhaM = null;
  const somVento = () => { const a = P.ctxSom(); if (!a) return; const dur = 3.5, n = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(); s.buffer = n; const fl = a.createBiquadFilter(); fl.type = 'bandpass'; fl.Q.value = .8; fl.frequency.setValueAtTime(300, a.currentTime); fl.frequency.linearRampToValueAtTime(900, a.currentTime + 1.2); fl.frequency.linearRampToValueAtTime(250, a.currentTime + dur);
    const g = a.createGain(); g.gain.setValueAtTime(.0001, a.currentTime); g.gain.exponentialRampToValueAtTime(.35, a.currentTime + .6); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + dur); s.connect(fl); fl.connect(g); g.connect(P.saida()); s.start(); };
  function ventania(f) {
    if (!folhaM) folhaM = new THREE.MeshStandardMaterial({ map: P.texturaJornal(), roughness: .9, side: THREE.DoubleSide });
    P.pop('🌪️ Vento de ' + (f.nome || '').slice(0, 14), '#93c5fd');
    P.aviso('🌪️ VENTANIA!<small>os jornais saíram voando</small>', 2800);
    somVento(); setTimeout(() => P.grito('vento'), 500);
    // se ele está carregando, o pacote estoura na mão; senão, voa jornal da banca
    let origem;
    if (J.carregando) { origem = J.carregando.position.clone(); P.tiraPacote(J.carregando); J.carregando = null; }
    else origem = P.PILHA.clone().add(_a.set(-.3, 1.1, 0));
    const folhas = [];
    for (let i = 0; i < 34; i++) {
      const m = new THREE.Mesh(folhaG, folhaM); m.position.copy(origem).add(_a.set((Math.random() - .5) * .4, Math.random() * .3, (Math.random() - .5) * .4));
      m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6); scene.add(m);
      folhas.push({ m, v: new THREE.Vector3(-3 - Math.random() * 5, 1.5 + Math.random() * 3, (Math.random() - .5) * 4), r: new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8), atraso: Math.random() * .8 });
    }
    let t = 0;
    tudo.push({ update(dt) {
      t += dt;
      for (const fo of folhas) {
        if (t < fo.atraso) continue;
        fo.v.x += (-2.2 + Math.sin(t * 3 + fo.atraso * 9) * 2) * dt; fo.v.y += (Math.sin(t * 5 + fo.atraso * 7) * 3 - 1.2) * dt; fo.v.z += Math.cos(t * 4 + fo.atraso * 5) * 2 * dt;
        fo.m.position.addScaledVector(fo.v, dt); if (fo.m.position.y < .2) { fo.m.position.y = .2; fo.v.y = Math.abs(fo.v.y) * .4; }
        fo.m.rotation.x += fo.r.x * dt; fo.m.rotation.y += fo.r.y * dt; fo.m.rotation.z += fo.r.z * dt;
      }
      if (t > 5.5) { for (const fo of folhas) scene.remove(fo.m); return false; }
      return true;
    } });
  }

  // =================================================================== EMPILHADEIRA
  const filaEmp = [];
  let empAtiva = false;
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
    // mastro e garfo (sobem juntos)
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
  const somBip = () => { const a = P.ctxSom(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.value = 1100; g.gain.setValueAtTime(.06, a.currentTime); g.gain.setValueAtTime(.0001, a.currentTime + .18); o.connect(g); g.connect(P.saida()); o.start(); o.stop(a.currentTime + .2); };
  function empilhadeira(f, pacotes) {
    const n = Math.max(1, pacotes) * PACOTE;
    const usado = Math.min(n, P.restam()); if (usado <= 0) return 0;
    J.voando += usado; soma(f.nome, f.foto, usado);
    filaEmp.push({ f, n: usado });
    P.pop('🚜 ' + (f.nome || '').slice(0, 14) + ' +' + usado + ' 📰', '#fde68a');
    if (!empAtiva) proximaEmp();
    return usado;
  }
  function proximaEmp() {
    const it = filaEmp.shift(); if (!it) { empAtiva = false; return; }
    empAtiva = true;
    const g = montaEmpilhadeira(); scene.add(g); g.rotation.y = Math.PI; // de frente pro caminhão (o caminhão fica pro lado -z)
    const X = P.CAMINHAO.x + .3, zIni = P.BOCA.z + 22, zFim = P.BOCA.z + 2.9;
    g.position.set(X, 0, zIni);
    // motorista: um da turma, sentado, com nome e foto
    let mot = null; const kits = P.turma();
    if (kits && kits.length) { const pe = P.clonaPessoa(kits[Math.floor(Math.random() * kits.length)]); mot = pe; pe.inner.position.set(0, .6, -.28); pe.inner.rotation.y = 0; g.add(pe.inner); for (const nm in pe.acts) pe.acts[nm].stop(); (pe.acts.sentar || pe.acts.andar).reset().play(); }
    const sp = P.rotulos.pega((it.f.nome || '?').slice(0, 24), it.f.foto || ''); scene.add(sp);
    const { rodas, garfo, carga, sirene } = g.userData;
    let t = 0, estado = 'vem', bip = 0, soltos = 0;
    const pacs = carga.children.slice();
    tudo.push({ update(dt) {
      t += dt; if (mot) mot.mixer.update(dt);
      sirene.material.color.setHex(Math.sin(performance.now() / 120) > 0 ? 0xff8800 : 0x552200);
      if (estado === 'vem') {
        const v = Math.min(4.5, 1 + t * 2.2); g.position.z = Math.max(zFim, g.position.z - v * dt); for (const r of rodas) r.rotation.x -= v * dt / .3;
        if (g.position.z <= zFim + .01) { estado = 'sobe'; t = 0; }
      } else if (estado === 'sobe') {
        garfo.position.y = .15 + Math.min(1, t / 1.6) * 1.15; if (t > 1.8) { estado = 'despeja'; t = 0; }
      } else if (estado === 'despeja') {
        // os pacotes vão pro baú um atrás do outro
        while (soltos < pacs.length && t > soltos * .16) {
          const pc = pacs[soltos++]; pc.updateMatrixWorld(true); const w = pc.getWorldPosition(new THREE.Vector3()); carga.remove(pc); pc.position.copy(w); scene.add(pc);
          const ultimo = soltos === pacs.length;
          J.voos.push({ obj: pc, de: w, para: P.bocaMundo(new THREE.Vector3()).add(_a.set((Math.random() - .5) * .7, 0, -.4 - Math.random() * .6)), t: 0, dur: .5, h: .6, gira: true,
            fim: (o) => { P.tiraPacote(o); if (ultimo) { J.voando = Math.max(0, J.voando - it.n); P.chegouNoCaminhao(it.n); } } });
          P.somJogar();
        }
        if (soltos >= pacs.length && t > pacs.length * .16 + .6) { estado = 'desce'; t = 0; }
      } else if (estado === 'desce') {
        garfo.position.y = .15 + Math.max(0, 1 - t / 1.2) * 1.15; if (t > 1.3) { estado = 'vai'; t = 0; }
      } else if (estado === 'vai') {
        const v = Math.min(4, .5 + t * 2); g.position.z += v * dt; for (const r of rodas) r.rotation.x += v * dt / .3;
        bip += dt; if (bip > .5) { bip = 0; somBip(); }
        if (g.position.z > zIni) { scene.remove(g); P.rotulos.solta((it.f.nome || '?').slice(0, 24), sp); proximaEmp(); return false; }
      }
      sp.position.copy(g.position).add(_a.set(0, 2.85, -.1));
      return true;
    } });
  }

  // =================================================================== FESTA DO CAMINHÃO CHEIO
  const fogosG = new THREE.SphereGeometry(.11, 6, 4);
  function fogos(dur = 8) {
    let t = 0, prox = 0; const parts = [];
    const somFogo = () => P.ruido(.5, 200, 60, .5, .7);
    tudo.push({ update(dt) {
      t += dt;
      if (t < dur && t > prox) {
        prox = t + .35 + Math.random() * .4;
        const cor = new THREE.Color().setHSL(Math.random(), 1, .6), m = new THREE.MeshBasicMaterial({ color: cor, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
        const c = new THREE.Vector3(tio.pos.x + (Math.random() - .5) * 7, 5.5 + Math.random() * 2.5, tio.pos.z - 3 - Math.random() * 5);
        for (let i = 0; i < 44; i++) { const s = new THREE.Mesh(fogosG, m); s.position.copy(c); scene.add(s); const v = new THREE.Vector3().randomDirection().multiplyScalar(2.5 + Math.random() * 1.5); parts.push({ s, v, t: 0 }); }
        somFogo();
      }
      for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; p.v.y -= 2.5 * dt; p.v.multiplyScalar(1 - dt * .8); p.s.position.addScaledVector(p.v, dt); p.s.scale.setScalar(Math.max(.01, 1 - p.t / 1.4)); if (p.t > 1.4) { scene.remove(p.s); parts.splice(i, 1); } }
      return t < dur + 1.5 || parts.length > 0;
    } });
  }
  function turmaDanca(dur = 8) {
    const kits = P.turma(); if (!kits || !kits.length) return;
    const gente = [];
    const lugares = [[-1.6, -1.2], [1.6, -1.2], [-2.4, .4], [2.4, .4], [-1.2, 1.4], [1.3, 1.5]];
    lugares.forEach(([dx, dz], i) => {
      const pe = P.clonaPessoa(kits[i % kits.length]); const g = new THREE.Group(); g.add(pe.inner); scene.add(g);
      const x = Math.max(P.RUA + 4.2, Math.min(P.RUA + 8.8, tio.pos.x + dx)), z = tio.pos.z + dz;
      g.position.set(x, chaoY(x), z); g.rotation.y = Math.atan2(tio.pos.x - x, tio.pos.z - z) + (Math.random() - .5);
      for (const nm in pe.acts) pe.acts[nm].stop();
      const a = pe.acts[['danca1', 'danca2', 'robo'][i % 3]] || pe.acts.danca1 || pe.acts.andar; if (a) { a.reset().play(); a.time = Math.random() * 2; }
      gente.push({ g, pe });
    });
    let t = 0;
    tudo.push({ update(dt) { t += dt; for (const p of gente) p.pe.mixer.update(dt); if (t > dur) { for (const p of gente) scene.remove(p.g); return false; } return true; } });
  }
  function top3() {
    const el = document.getElementById('top3'); if (!el) return;
    const lista = Object.entries(J.top || {}).sort((a, b) => b[1].n - a[1].n).slice(0, 3);
    const medalha = ['🥇', '🥈', '🥉'];
    const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    el.innerHTML = '<div class="tt">🏆 TOP 3 AJUDANTES DO DIA</div>' + (lista.length ? lista.map(([nome, d], i) =>
      `<div class="lin"><span class="md">${medalha[i]}</span>${d.foto ? `<img src="${/^https?:/.test(d.foto) ? 'foto?u=' + encodeURIComponent(d.foto) : esc(d.foto)}" onerror="this.style.visibility='hidden'">` : '<span class="sf">🙂</span>'}<span class="nm">${esc(nome.slice(0, 18))}</span><span class="qt">${d.n} 📰</span></div>`).join('')
      : '<div class="lin"><span class="nm">O Tio carregou tudo sozinho hoje!</span></div>');
    el.classList.add('mostra'); clearTimeout(top3.t); top3.t = setTimeout(() => el.classList.remove('mostra'), 9000);
  }
  function festa() { fogos(8); turmaDanca(8.5); top3(); }

  // =================================================================== presente que chegou
  // devolve true se cuidou do presente (o resto: ajudantes, no trabalho.js)
  function presente(f, tipo) {
    const q = Math.max(1, Number(f.qtd) || 1), m = Math.max(1, Number(f.moedas) || 1);
    if (tipo === 'cafe') { cafe(f, m * q); return true; }
    if (tipo === 'passaro') { passaro(f, q); return true; }
    if (tipo === 'vento') { ventania(f); return true; }
    if (tipo === 'empilhadeira') { for (let i = 0; i < Math.min(q, 5); i++) empilhadeira(f, m); return true; }
    return false;
  }

  P.C.anima((dt) => {
    try { updateCafe(dt); } catch (e) { console.log('café:', e.message); }
    for (let i = tudo.length - 1; i >= 0; i--) { let ok = true; try { ok = tudo[i].update(dt); } catch (e) { console.log('presente:', e.message); ok = false; } if (ok === false) tudo.splice(i, 1); }
  });

  return { presente, pacoteEntregue, festa, soma, fimCafe, limpa() { J.cafe = null; filaEmp.length = 0; J.top = {}; } };
}
