// nome + foto de quem mandou, numa plaquinha 3D (uma textura por pessoa, dividida entre os ajudantes/cachorros dela)
import * as THREE from 'three';
export function criaRotulos(scene) {
  const rotulos = new Map(); // nome -> { tex, n }
  function rotulo(nome, foto) {
    let r = rotulos.get(nome);
    if (!r) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 600; const g = c.getContext('2d'); g.scale(2, 2); g.imageSmoothingQuality = 'high'; // o dobro de pixels: foto nítida
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
      const desenha = (img) => {
        g.clearRect(0, 0, 256, 300); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
        g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(128, 104, 100, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f97316'; g.beginPath(); g.arc(128, 104, 94, 0, Math.PI * 2); g.fill();
        g.save(); g.beginPath(); g.arc(128, 104, 82, 0, Math.PI * 2); g.clip();
        if (img) { const sz = Math.min(img.width, img.height); g.drawImage(img, (img.width - sz) / 2, (img.height - sz) / 2, sz, sz, 46, 22, 164, 164); }
        else { g.fillStyle = '#0f5132'; g.fillRect(0, 0, 256, 300); g.fillStyle = '#fff'; g.font = 'bold 96px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((nome || '?')[0].toUpperCase(), 128, 108); }
        g.restore();
        const txt = (nome || '').slice(0, 12); g.font = 'bold 46px Arial'; const w = Math.min(254, g.measureText(txt).width + 28);
        g.fillStyle = 'rgba(17,24,39,.94)'; g.beginPath(); g.roundRect(128 - w / 2, 220, w, 66, 33); g.fill();
        g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 128, 254, 244);
        tex.needsUpdate = true;
      };
      desenha(null);
      if (foto) { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => desenha(im); im.src = /^https?:/.test(foto) ? 'foto?u=' + encodeURIComponent(foto) : foto; }
      r = { tex, n: 0 }; rotulos.set(nome, r);
    }
    r.n++;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: r.tex, transparent: true, depthWrite: false }));
    sp.scale.set(.55, .55 * 300 / 256, 1); // 10% maior sp.renderOrder = 3;
    return sp;
  }
  function soltaRotulo(nome, sp) {
    scene.remove(sp); sp.material.dispose();
    const r = rotulos.get(nome); if (r && --r.n <= 0) { r.tex.dispose(); rotulos.delete(nome); }
  }

  return { pega: rotulo, solta: soltaRotulo };
}
