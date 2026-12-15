import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

/* the witching hour — 3D entrance (outside, hall, rooms) and room showcases */
if (window.ACCUEIL) demarre("entree"); else if (window.ICI >= 0) demarre("vitrine");

async function demarre(mode) {

const PIECES = window.PIECES, N = PIECES.length;
const zone = document.getElementById(mode);
if (mode === "entree") { const st = document.createElement("style"); const B = "https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@27e3b9589acccf042ed3821b7fdecc625b1dc0dc/images/entree/";
  st.textContent = "#entree canvas{opacity:0;transition:opacity 1.2s}#entree.pret canvas{opacity:1}@media (max-width:760px){#entree{background:#060405 url(" + B + "dehors-mobile.webp) center bottom/cover no-repeat}}"; document.head.appendChild(st); }
const AIDES = { tarot: "Click a card to draw it", apothicaire: "Click a jar to take it down", autel: "Click an object on the altar", vitrine: "" };
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const L = () => zone.clientWidth, H = () => zone.clientHeight;
const etroit = () => L() < 760;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PH = "https://dl.polyhaven.org/file/ph-assets/";
const ROSE = "#F2A0B8";

/* rendu */
const renderer = new THREE.WebGLRenderer({ antialias: true });
let pr = Math.min(1.5, devicePixelRatio || 1);
renderer.setPixelRatio(pr);
renderer.setSize(L(), H());
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
zone.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x060405);
scene.fog = new THREE.Fog(0x060405, 2.8, 7);
const camera = new THREE.PerspectiveCamera(32, L() / H(), 0.01, 30);
const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(L(), H()), 0.55, 0.5, 0.92); composer.addPass(bloom); composer.addPass(new OutputPass());
const ENV = 0.35;

/* chargement : les objets viennent directement de Poly Haven */
const manager = new THREE.LoadingManager();
const correspondances = {};
const neutre = (r, g, b) => { const c = document.createElement("canvas"); c.width = c.height = 1; const x = c.getContext("2d"); x.fillStyle = "rgb(" + r + "," + g + "," + b + ")"; x.fillRect(0, 0, 1, 1); return c.toDataURL(); };
const PLAT = { nor: neutre(128, 128, 255), arm: neutre(255, 217, 0) };
/* outdoor props are seen at night from far away: their heavy detail maps are swapped for flat ones */
const ALLEGES = /\/(dead_quiver_trunk|dead_tree_trunk_02|tree_stump_01|rock_moss_set_01|dead_tree_trunk|dry_branches_medium_01)_(arm|nor_gl)_1k\.jpg$/;
const GARDE_NORMALE = /\/(dead_tree_trunk|dry_branches_medium_01)_nor_gl_1k\.jpg$/;
PLAT.rough = neutre(204, 204, 204);
/* indoor props: the detail maps (relief, roughness, metal) come after the room is open, the room never waits for them */
const DIFFERES = /\/Models\/jpg\/1k\/[^/]+\/[^/]+_(nor_gl|arm|rough)_1k\.jpg$/;
const differes = new Set();
manager.setURLModifier((u) => { const v = correspondances[u] || u; const m = ALLEGES.exec(v); if (m && !GARDE_NORMALE.test(v)) return m[2] === "arm" ? PLAT.arm : PLAT.nor; const d = DIFFERES.exec(v); if (d && differes.has(v)) return d[1] === "nor_gl" ? PLAT.nor : d[1] === "arm" ? PLAT.arm : PLAT.rough; return v; });
const fileFine = []; let finesEnCours = 0, finesPretes = false, enCharge = 0;
const imgL = new THREE.ImageLoader(); imgL.setCrossOrigin("anonymous");
function affine() {
  if (!finesPretes || enCharge) return;
  while (finesEnCours < 3 && fileFine.length) {
    const { tex, url } = fileFine.shift(); finesEnCours++;
    imgL.load(url, (img) => { tex.image = img; tex.needsUpdate = true; finesEnCours--; affine(); }, undefined, () => { finesEnCours--; affine(); });
  }
}
function prevoitFines(res, base) {
  const p = res.parser, j = p.json, vus = new Set();
  res.scene.traverse((o) => { if (!o.isMesh) return; for (const mat of [].concat(o.material)) for (const k of ["normalMap", "roughnessMap", "metalnessMap", "aoMap"]) {
    const t = mat && mat[k]; if (!t || vus.has(t)) continue; vus.add(t);
    const a = p.associations.get(t); if (!a || a.textures === undefined) continue;
    const img = j.images[j.textures[a.textures].source]; if (!img || !img.uri) continue;
    const url = correspondances[base + img.uri]; if (url && differes.has(url)) fileFine.push({ tex: t, url });
  } });
  affine();
}
manager.onProgress = (u, a, b) => { const e = document.getElementById("pct"); if (e) e.textContent = Math.round(a / b * 100) + " %"; };
const gltf = new GLTFLoader(manager), texL = new THREE.TextureLoader(manager);
gltf.setMeshoptDecoder(MeshoptDecoder);
texL.setCrossOrigin("anonymous");
const modeles = {};
const enCours = {};
function modele(id) { return enCours[id] || (enCours[id] = modele0(id)); }
async function modele0(id) {
  if (modeles[id]) return modeles[id];
  const j = await (await fetch("https://api.polyhaven.com/files/" + id)).json();
  const g = j.gltf["1k"].gltf, base = g.url.slice(0, g.url.lastIndexOf("/") + 1);
  for (const k in g.include) { const url = g.include[k].url; correspondances[base + k] = url; if (!ALLEGES.test(url) && DIFFERES.test(url)) differes.add(url); }
  const res = await gltf.loadAsync(g.url);
  modeles[id] = res.scene;
  try { prevoitFines(res, base); } catch (e) {}
  return modeles[id];
}
function pbr(id, rep) {
  const t = (k, srgb) => { const x = texL.load(PH + "Textures/jpg/1k/" + id + "/" + id + "_" + k + "_1k.jpg"); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(rep, rep); if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; return x; };
  return { map: t("diff", true), normalMap: t("nor_gl"), roughnessMap: t("rough") };
}
function copie(id, nom) {
  const src = nom ? modeles[id].getObjectByName(nom) : modeles[id];
  const c = src.clone(true); c.position.set(0, 0, 0);
  c.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material) { o.material = o.material.clone(); o.material.envMapIntensity = ENV; } } });
  return c;
}
function couche(o) { o.rotation.z = Math.PI / 2; return o; }
function auSol(o, y = 0) { const b = new THREE.Box3().setFromObject(o); o.position.y += y - b.min.y; return o; }
function centre(o) { const b = new THREE.Box3().setFromObject(o), c = b.getCenter(V(0, 0, 0)); const g = new THREE.Group(); o.position.sub(c); g.add(o); return g; }

/* textures typographiques (vraies polices : Princess Sofia, EB Garamond) */
function toile(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t; }
function papier(g, w, h, base) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2200; i++) { g.fillStyle = "rgba(90,60,40," + (rnd() * .06) + ")"; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 3); }
  const v = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .3, w / 2, h / 2, Math.max(w, h) * .75); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(70,40,20,.35)"); g.fillStyle = v; g.fillRect(0, 0, w, h);
}
function filet(g, x, y, w, h, col) { g.strokeStyle = col; g.lineWidth = 2; g.strokeRect(x, y, w, h); }
function ajuste(g, texte, police, taille, max) { let t = taille; do { g.font = t + "px " + police; t -= 2; } while (g.measureText(texte).width > max && t > 10); }
function lignes(g, texte, x, y, max, pas) {
  const mots = texte.split(" "); let l = "", n = 0;
  for (const m of mots) { const essai = l ? l + " " + m : m; if (g.measureText(essai).width > max && l) { g.fillText(l, x, y + n * pas); n++; l = m; } else l = essai; }
  if (l) g.fillText(l, x, y + n * pas);
}
function dosCarte() {
  const [c, g] = toile(512, 880); g.fillStyle = "#140d0f"; g.fillRect(0, 0, 512, 880);
  g.strokeStyle = "rgba(201,164,106,.18)"; for (let i = -900; i < 900; i += 22) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 880, 880); g.stroke(); g.beginPath(); g.moveTo(i + 880, 0); g.lineTo(i, 880); g.stroke(); }
  filet(g, 26, 26, 460, 828, "#C9A46A"); g.fillStyle = "#140d0f"; g.fillRect(70, 360, 372, 160); filet(g, 70, 360, 372, 160, "#C9A46A");
  g.fillStyle = ROSE; g.textAlign = "center"; g.font = "64px 'Princess Sofia'"; g.fillText("the witching", 256, 432); g.fillText("hour", 256, 494);
  return tex(c);
}
function faceCarte(p) {
  const [c, g] = toile(512, 880); papier(g, 512, 880, "#E6DAC2"); filet(g, 26, 26, 460, 828, "#3A2A22"); filet(g, 38, 38, 436, 804, "#3A2A22");
  g.fillStyle = "#3A2A22"; g.textAlign = "center";
  g.font = "54px 'EB Garamond'"; g.fillText(p.num, 256, 120);
  g.fillStyle = "#7a1f30"; ajuste(g, p.piece, "'Princess Sofia'", 104, 400); g.fillText(p.piece, 256, 470);
  g.fillStyle = "#3A2A22"; g.font = "30px 'EB Garamond'"; lignes(g, p.desc, 256, 700, 380, 36);
  return tex(c);
}
function etiquette(p) {
  const [c, g] = toile(640, 360); papier(g, 640, 360, "#EAE0C8"); filet(g, 14, 14, 612, 332, "#3A2A22");
  g.fillStyle = "#3A2A22"; g.textAlign = "center";
  g.font = "40px 'EB Garamond'"; g.fillText("No. " + p.num, 320, 96);
  g.fillStyle = "#7a1f30"; ajuste(g, p.piece, "'Princess Sofia'", 92, 560); g.fillText(p.piece, 320, 220);
  return tex(c);
}

/* briques communes */
const glow = (() => { const [c, g] = toile(128, 128); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,220,160,.9)"); gr.addColorStop(.25, "rgba(255,170,80,.35)"); gr.addColorStop(1, "rgba(255,120,40,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
const flammes = [];
function allume(holder, taille) {
  holder.updateMatrixWorld(true);
  holder.traverse((o) => {
    if (!o.isMesh || !/flame/i.test(o.material.name)) return;
    o.material = new THREE.MeshBasicMaterial({ color: 0xffd9a0 }); o.castShadow = false;
    const pos = o.geometry.attributes.position, cl = new Map(), v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 3) { v.fromBufferAttribute(pos, i); const k = Math.round(v.x / .02) + "," + Math.round(v.z / .02); const e = cl.get(k) || { x: 0, y: 0, z: 0, n: 0 }; e.x += v.x; e.y += v.y; e.z += v.z; e.n++; cl.set(k, e); }
    for (const e of cl.values()) { if (e.n < 3) continue; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(e.x / e.n, e.y / e.n, e.z / e.n); s.scale.setScalar(taille); o.parent.add(s); flammes.push(s); }
  });
}
function bocal(r, h, coul) {
  const gr = new THREE.Group();
  const pts = [[0, 0], [r * .92, 0], [r, .006], [r, h * .82], [r * .78, h * .9], [r * .66, h * .93], [r * .66, h]].map(([x, y]) => new THREE.Vector2(x, y));
  gr.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshPhysicalMaterial({ color: 0xfaf6f0, roughness: .04, transmission: 1, thickness: .02, ior: 1.5, envMapIntensity: 1, transparent: true, side: THREE.DoubleSide })));
  const hc = h * (.35 + Math.random() * .3);
  const contenu = new THREE.Mesh(new THREE.CylinderGeometry(r * .9, r * .9, hc, 32), new THREE.MeshStandardMaterial({ color: coul, roughness: .95, envMapIntensity: ENV }));
  contenu.position.y = hc / 2 + .003; gr.add(contenu);
  const liege = new THREE.Mesh(new THREE.CylinderGeometry(r * .7, r * .6, h * .14, 24), new THREE.MeshStandardMaterial({ color: 0x8A6440, roughness: .9, envMapIntensity: ENV }));
  liege.position.y = h + h * .04; gr.add(liege);
  gr.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return gr;
}

/* les objets des pièces (autel et vitrines) */
const couverture = () => { const [c2, g2] = toile(512, 680); g2.fillStyle = "#3a1418"; g2.fillRect(0, 0, 512, 680); filet(g2, 30, 30, 452, 620, "#C9A46A"); filet(g2, 42, 42, 428, 596, "#C9A46A"); g2.fillStyle = ROSE; g2.textAlign = "center"; g2.font = "92px 'Princess Sofia'"; g2.fillText("the witching", 256, 320); g2.fillText("hour", 256, 410); return tex(c2); };
const fab = [
  () => { const gr = new THREE.Group(); const pot = centre(copie("planter_pot_clay")); { const b = new THREE.Box3().setFromObject(pot), h = b.max.y - b.min.y; pot.scale.setScalar(.085 / h); } auSol(pot); gr.add(pot); const bp = new THREE.Box3().setFromObject(pot), haut = bp.max.y, lp = bp.max.x - bp.min.x; const terre = new THREE.Mesh(new THREE.CircleGeometry(lp * .44, 32), new THREE.MeshStandardMaterial({ color: 0x1c130d, roughness: 1 })); terre.rotation.x = -Math.PI / 2; terre.position.y = haut - .007; gr.add(terre); const pl = centre(copie("periwinkle_plant")); { const b = new THREE.Box3().setFromObject(pl), w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z); pl.scale.setScalar(lp * 2.1 / w); } auSol(pl, haut - .012); gr.add(pl); return gr; },
  () => { const o = copie("lambis_shell"); o.scale.setScalar(1.15); o.rotation.y = 1.2; return auSol(o); },
  () => { const o = new THREE.Mesh(new THREE.BoxGeometry(.09, .0008, .155), [0, 1, 2, 3, 4, 5].map((k) => k === 2 ? new THREE.MeshStandardMaterial({ map: (() => { const t = faceCarte(PIECES[2]); t.center.set(.5, .5); t.rotation = Math.PI; return t; })(), roughness: .6, envMapIntensity: ENV }) : new THREE.MeshStandardMaterial({ color: 0xC9A46A, envMapIntensity: ENV }))); o.position.y = .0004; o.rotation.y = .4; return o; },
  () => auSol(copie("brass_goblets", "brass_goblet_01")),
  () => { const gr = new THREE.Group(); const bo = copie("wooden_bowl_01"); bo.scale.setScalar(.55); auSol(bo); gr.add(bo); const pg = copie("food_pomegranate_01"); pg.scale.setScalar(.7); pg.position.y = .025; gr.add(pg); return gr; },
  () => { const o = copie("magnifying_glass_01"); o.rotation.set(-Math.PI / 2, 0, .7); return auSol(o); },
  () => auSol(copie("Lantern_01")),
  () => { const o = copie("pocket_watch"); o.scale.setScalar(1.6); o.rotation.set(-Math.PI / 2, 0, -.3); return auSol(o); },
  () => { const o = copie("standing_picture_frame_01"); o.traverse((m) => { if (!m.isMesh) return; const n = m.material.name; if (/artwork/.test(n)) { m.material.map = annexe.toile; m.material.color.set(0xffffff); m.material.roughness = .7; m.material.needsUpdate = true; } else if (/glass/.test(n)) { m.material = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .08, roughness: .05, metalness: 0, envMapIntensity: 1, depthWrite: false }); m.castShadow = false; } }); o.rotation.y = -Math.PI / 2 - .35; o.scale.setScalar(.7); return auSol(o); },
  () => { const o = annexe.boite.clone(true); o.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; if (m.material) m.material.envMapIntensity = .6; } }); o.scale.setScalar(1.5); o.rotation.y = -.55; return auSol(o); }
];
/* the gallery (IX) and the music room (X): a framed Fuseli and the music box */
const annexe = { toile: null, boite: null };
async function chargeAnnexes() {
  if (!annexe.boite) annexe.boite = (await gltf.loadAsync(BOITE)).scene;
  if (!annexe.toile) { annexe.toile = await texL.loadAsync("https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@27e3b9589acccf042ed3821b7fdecc625b1dc0dc/images/fuseli/nightmare1790.jpg"); annexe.toile.colorSpace = THREE.SRGBColorSpace; annexe.toile.flipY = false; }
}

/* scènes */
const SCENES = {};
let actuelle = null, sel = 0, tps = 0, survol = -1;

SCENES.tarot = {
  g: new THREE.Group(), cartes: [], besoins: ["brass_candleholders", "food_pomegranate_01", "lambis_shell", "brass_goblets", "ornate_medieval_dagger", "moon_rock_01", "moon_rock_03", "round_spectacles", "vintage_oil_lamp"],
  init() {
    const g = this.g;
    const table = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshStandardMaterial({ ...pbr("dark_wood", 5), envMapIntensity: ENV }));
    table.rotation.x = -Math.PI / 2; table.receiveShadow = true; g.add(table);
    const nappe = new THREE.Mesh(new THREE.CircleGeometry(.55, 96), new THREE.MeshStandardMaterial({ ...pbr("quatrefoil_jacquard_fabric", 2.2), color: 0x8a3a4a, envMapIntensity: ENV }));
    nappe.rotation.x = -Math.PI / 2; nappe.position.y = .001; nappe.receiveShadow = true; g.add(nappe);
    const dos = new THREE.MeshStandardMaterial({ map: dosCarte(), roughness: .55, envMapIntensity: ENV });
    const bord = new THREE.MeshStandardMaterial({ color: 0xC9A46A, metalness: .7, roughness: .35, envMapIntensity: ENV });
    const geo = new THREE.BoxGeometry(.09, .155, .0008);
    PIECES.forEach((p, i) => { const m = new THREE.Mesh(geo, [bord, bord, bord, bord, dos, new THREE.MeshStandardMaterial({ map: faceCarte(p), roughness: .6, envMapIntensity: ENV })]); m.castShadow = true; m.userData.i = i; g.add(m); this.cartes.push(m); });
    const c2 = copie("brass_candleholders", "brass_candleholder_03"); c2.scale.setScalar(.38); c2.position.set(0, 0, -.55); auSol(c2); g.add(c2); allume(c2, .06);
    const c1 = copie("brass_candleholders", "brass_candleholder_02"); c1.scale.setScalar(.45); c1.position.set(-.62, 0, -.3); auSol(c1); g.add(c1); allume(c1, .06);
    const c3 = copie("brass_candleholders", "brass_candleholder_01"); c3.scale.setScalar(.55); c3.position.set(.62, 0, -.3); auSol(c3); g.add(c3); allume(c3, .06);
    const gre = copie("food_pomegranate_01"); gre.position.set(.42, 0, .22); auSol(gre); g.add(gre);
    const coq = copie("lambis_shell"); coq.scale.setScalar(1.2); coq.rotation.y = .8; coq.position.set(-.45, 0, .2); auSol(coq); g.add(coq);
    const gob = copie("brass_goblets", "brass_goblet_02"); gob.position.set(.5, 0, -.05); auSol(gob); g.add(gob);
    const dag = couche(copie("ornate_medieval_dagger", "ornate_medieval_dagger")); dag.scale.setScalar(.6); dag.rotation.y = -.35; dag.position.set(.14, 0, .34); auSol(dag); g.add(dag);
    const p1 = copie("moon_rock_03", "moon_rock_03_LOD0"); p1.scale.setScalar(.35); p1.position.set(-.3, 0, .3); auSol(p1); g.add(p1);
    const p2 = copie("moon_rock_01", "moon_rock_01_LOD0"); p2.scale.setScalar(.2); p2.rotation.y = 1.1; p2.position.set(-.22, 0, .36); auSol(p2); g.add(p2);
    const lun = copie("round_spectacles"); lun.scale.setScalar(.7); lun.rotation.y = .5; lun.position.set(.3, 0, .1); auSol(lun); g.add(lun);
    const lamp = copie("vintage_oil_lamp"); lamp.scale.setScalar(.42); lamp.position.set(-.38, 0, -.52); auSol(lamp); g.add(lamp); allume(lamp, .05);
    this.lum = [V(.02, .4, -.38), V(-.5, .3, .3)];
  },
  items() { return this.cartes; },
  cam: () => etroit() ? [V(0, .62, 2.1), V(0, .05, 0)] : [V(-.1, .52, 1.5), V(-.1, .1, 0)],
  maj(dt, t, s) {
    this.cartes.forEach((m, i) => {
      const a = (i - (N - 1) / 2) * (N > 8 ? .145 : .17), R = .6;
      const f = m.userData.f = THREE.MathUtils.lerp(m.userData.f || 0, i === s ? 1 : 0, Math.min(1, dt * 5));
      const h = m.userData.h = THREE.MathUtils.lerp(m.userData.h || 0, survol === i && i !== s ? 1 : 0, Math.min(1, dt * 8));
      const x = Math.sin(a) * R, z = -Math.cos(a) * R + R - .2;
      m.position.set(THREE.MathUtils.lerp(x, .02, f), .08 + h * .015 + f * .07 + Math.sin(t * 1.3 + i) * .002, THREE.MathUtils.lerp(z, .28, f));
      m.castShadow = f < .3;
      m.rotation.set(-.12 * (1 - f), -a * (1 - f) + Math.PI * f + Math.sin(t * .8) * .04 * f, 0);
    });
  }
};

SCENES.apothicaire = {
  g: new THREE.Group(), bocaux: [], besoins: ["wooden_bookshelf_worn", "wine_bottles_01", "chemistry_set", "Lantern_01", "antique_ceramic_vase_01", "brass_pot_01", "wicker_basket_01", "jug_01", "wooden_bowl_02", "moon_rock_03"],
  init() {
    const g = this.g;
    const sol = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshStandardMaterial({ ...pbr("dark_wood", 6), envMapIntensity: ENV })); sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; g.add(sol);
    const mur = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), new THREE.MeshStandardMaterial({ color: 0x2a1d1a, roughness: 1, envMapIntensity: ENV })); mur.position.set(0, 2, -.4); mur.receiveShadow = true; g.add(mur);
    const et = copie("wooden_bookshelf_worn"); auSol(et);
    const b = new THREE.Box3().setFromObject(et), c = b.getCenter(V(0, 0, 0)); et.position.x -= c.x; et.position.z -= c.z + .1;
    et.traverse((o) => { if (o.isMesh) o.material.color.multiplyScalar(.55); });
    g.add(et); g.updateMatrixWorld(true);
    const ray = new THREE.Raycaster(V(.0, 3, -.1), V(0, -1, 0)), planches = [];
    for (const h of ray.intersectObject(et, true)) if (h.face && h.face.normal.clone().transformDirection(h.object.matrixWorld).y > .8) planches.push(h.point.y);
    planches.sort((a, b) => a - b);
    const niv = planches.filter((y, k) => k === 0 || y - planches[k - 1] > .08);
    const n1 = niv[Math.max(0, niv.length - 4)], n2 = niv[Math.max(0, niv.length - 3)], bas = niv[Math.max(0, niv.length - 5)] ?? niv[0], haut = niv[niv.length - 2];
    PIECES.forEach((p, i) => {
      const r = .055 + (i % 3) * .008, h = .15 + ((i * 7) % 3) * .025;
      const bo = bocal(r, h, p.coul);
      const lab = new THREE.Mesh(new THREE.CylinderGeometry(r + .001, r + .001, h * .36, 40, 1, true, -.75, 1.5), new THREE.MeshStandardMaterial({ map: etiquette(p), roughness: .8, side: THREE.DoubleSide, envMapIntensity: ENV }));
      lab.position.y = h * .45; bo.add(lab);
      const col = i % 5, y = i < 5 ? n2 : n1;
      bo.userData = { i, base: V(-.4 + col * .2, y, -.12) };
      bo.traverse((o) => { if (o.isMesh) o.userData.i = i; });
      g.add(bo); this.bocaux.push(bo);
    });
    if (haut !== undefined) { const bt = copie("wine_bottles_01"); bt.scale.setScalar(.9); bt.position.set(0, 0, -.12); auSol(bt); bt.position.y += haut; g.add(bt); }
    if (bas !== undefined) { const ch = copie("chemistry_set"); ch.scale.setScalar(.9); ch.position.set(.05, 0, -.12); auSol(ch); ch.position.y += bas; g.add(ch); }
    const la = copie("Lantern_01"); la.position.set(.58, 0, -.08); auSol(la); la.position.y += n1; g.add(la);
    const lp = new THREE.PointLight(0xffa850, .6, 1.2, 2); lp.position.set(.58, n1 + .12, -.05); g.add(lp); this.lanterne = lp;
    const va = copie("antique_ceramic_vase_01"); va.scale.setScalar(.45); va.position.set(-.58, 0, -.15); auSol(va); va.position.y += n2; g.add(va);
    const chaud = copie("brass_pot_01"); chaud.scale.setScalar(.95); chaud.position.set(.42, 0, .32); auSol(chaud); g.add(chaud);
    const pan = copie("wicker_basket_01"); pan.scale.setScalar(.9); pan.rotation.y = .3; pan.position.set(-.4, 0, .34); auSol(pan); g.add(pan);
    if (haut !== undefined) {
      const cr = copie("jug_01"); cr.scale.setScalar(.7); cr.rotation.y = -.6; cr.position.set(.45, 0, -.12); auSol(cr); cr.position.y += haut; g.add(cr);
    }
    if (bas !== undefined) {
      const bol = copie("wooden_bowl_02"); bol.position.set(-.48, 0, -.1); auSol(bol); bol.position.y += bas; g.add(bol);
      const pi = copie("moon_rock_03", "moon_rock_03_LOD0"); pi.scale.setScalar(.45); pi.position.set(.5, 0, -.1); auSol(pi); pi.position.y += bas; g.add(pi);
    }
    this.cy = (n1 + n2) / 2 + .1;
    this.lum = [V(-.9, this.cy + .6, .9), V(.9, this.cy, .8)];
  },
  items() { return this.bocaux.flatMap((b) => b.children); },
  cam() { const y = this.cy || 1.2; return etroit() ? [V(0, y, N > 8 ? 4.1 : 3.4), V(0, y - .3, 0)] : [V(-.55, y - .1, 3.1), V(-.55, y - .25, 0)]; },
  maj(dt, t, s) {
    this.bocaux.forEach((b, i) => {
      const f = b.userData.f = THREE.MathUtils.lerp(b.userData.f || 0, i === s ? 1 : 0, Math.min(1, dt * 4));
      const h = b.userData.h = THREE.MathUtils.lerp(b.userData.h || 0, survol === i && i !== s ? 1 : 0, Math.min(1, dt * 8));
      b.position.set(b.userData.base.x, b.userData.base.y + h * .012 + f * .03, b.userData.base.z + f * .38);
      b.rotation.y = f * (calme ? 0 : Math.sin(t * .7) * .6) + h * .2;
    });
    if (this.lanterne) this.lanterne.intensity = .6 * (.85 + .1 * Math.sin(t * 9) + .05 * Math.sin(t * 17));
  }
};

SCENES.autel = {
  g: new THREE.Group(), objets: [], async prepare() { await chargeAnnexes(); }, besoins: ["standing_picture_frame_01", "brass_candleholders", "dry_branches_medium_01", "planter_pot_clay", "periwinkle_plant", "lambis_shell", "brass_goblets", "wooden_bowl_01", "food_pomegranate_01", "magnifying_glass_01", "Lantern_01", "pocket_watch", "ornate_medieval_dagger", "moon_rock_01", "moon_rock_03", "vintage_oil_lamp", "round_spectacles"],
  init() {
    const g = this.g;
    const table = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshStandardMaterial({ ...pbr("dark_wood", 5), envMapIntensity: ENV })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; g.add(table);
    const nappe = new THREE.Mesh(new THREE.CircleGeometry(.62, 96), new THREE.MeshStandardMaterial({ ...pbr("quatrefoil_jacquard_fabric", 2.6), color: 0x7a2a3a, envMapIntensity: ENV })); nappe.rotation.x = -Math.PI / 2; nappe.position.y = .001; nappe.receiveShadow = true; g.add(nappe);
    const [c, gg] = toile(1024, 1024);
    gg.strokeStyle = "rgba(214,176,112,.75)"; gg.lineWidth = 3; for (const r of [300, 318, 470]) { gg.beginPath(); gg.arc(512, 512, r, 0, 7); gg.stroke(); }
    gg.fillStyle = "rgba(214,176,112,.9)"; gg.font = "36px 'EB Garamond'"; gg.textAlign = "center";
    PIECES.forEach((p, i) => { const a = i / N * Math.PI * 2 - Math.PI / 2 + Math.PI / N; gg.save(); gg.translate(512 + Math.cos(a) * 400, 512 + Math.sin(a) * 400); gg.rotate(a + Math.PI / 2); gg.fillText(p.piece, 0, 10); gg.restore(); });
    const brode = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.24), new THREE.MeshStandardMaterial({ map: tex(c), transparent: true, roughness: .6, metalness: .4, envMapIntensity: ENV }));
    brode.rotation.x = -Math.PI / 2; brode.position.y = .002; g.add(brode);
    const ch = copie("brass_candleholders", "brass_candleholder_02"); ch.scale.setScalar(.42); auSol(ch); g.add(ch); allume(ch, .055);
    const br = copie("dry_branches_medium_01"); br.scale.setScalar(.18); br.rotation.y = .6; auSol(br); br.position.set(.02, 0, .05); g.add(br);
    PIECES.forEach((p, i) => {
      const o = fab[i](); const piv = new THREE.Group(); piv.add(o);
      const a = i / N * Math.PI * 2 - Math.PI / 2; piv.position.set(Math.cos(a) * .4, 0, Math.sin(a) * .4);
      piv.traverse((m) => { if (m.isMesh) { m.userData.i = i; m.castShadow = true; } });
      g.add(piv); this.objets.push(piv);
    });
    const extras = [
      [couche(copie("ornate_medieval_dagger", "ornate_medieval_dagger")), .9, .4, .78, -.3],
      [copie("moon_rock_03", "moon_rock_03_LOD0"), .7, .4, -.86, -.08],
      [copie("moon_rock_01", "moon_rock_01_LOD0"), .35, 1, -.76, .02],
      [copie("vintage_oil_lamp"), .5, 0, -.95, -.55],
      [copie("round_spectacles"), .9, -.4, .6, .6]
    ];
    for (const [o, sc, ry, x, z] of extras) { o.scale.setScalar(sc); o.rotation.y += ry; o.position.set(x, 0, z); auSol(o); g.add(o); }
    allume(extras[3][0], .05);
    const ll = new THREE.PointLight(0xffa850, .35, 1, 2); ll.position.copy(this.objets[6].position).add(V(0, .12, 0)); g.add(ll);
    this.lum = [V(0, .34, 0), V(.8, .6, .8)];
  },
  items() { const l = []; this.objets.forEach((o) => o.traverse((m) => m.isMesh && l.push(m))); return l; },
  cam: () => etroit() ? [V(0, 2.5, 1.7), V(0, 0, .45)] : [V(-.42, 1.85, 1.6), V(-.42, 0, .1)],
  maj(dt, t, s) {
    this.objets.forEach((o, i) => {
      const f = o.userData.f = THREE.MathUtils.lerp(o.userData.f || 0, i === s ? 1 : 0, Math.min(1, dt * 5));
      const h = o.userData.h = THREE.MathUtils.lerp(o.userData.h || 0, survol === i && i !== s ? 1 : 0, Math.min(1, dt * 8));
      o.position.y = h * .012 + f * .04 + (f > .05 ? Math.sin(t * 1.4) * .006 * f : 0);
      o.rotation.y = f * t * (calme ? 0 : .5);
    });
  }
};

SCENES.vitrine = {
  g: new THREE.Group(), besoins: ["brass_candleholders", "moon_rock_03"].concat([["planter_pot_clay", "periwinkle_plant"], ["lambis_shell"], [], ["brass_goblets"], ["wooden_bowl_01", "food_pomegranate_01"], ["magnifying_glass_01"], ["Lantern_01"], ["pocket_watch"], ["standing_picture_frame_01"], []][window.ICI] || []),
  async prepare() { if (window.ICI >= 8) await chargeAnnexes(); },
  init() {
    const g = this.g, i = window.ICI;
    const table = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshStandardMaterial({ ...pbr("dark_wood", 5), envMapIntensity: ENV })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; g.add(table);
    const nappe = new THREE.Mesh(new THREE.CircleGeometry(.42, 96), new THREE.MeshStandardMaterial({ ...pbr("quatrefoil_jacquard_fabric", 2), color: 0x7a2a3a, envMapIntensity: ENV })); nappe.rotation.x = -Math.PI / 2; nappe.position.y = .001; nappe.receiveShadow = true; g.add(nappe);
    const o = fab[i](); o.scale.multiplyScalar([1.5, 1.8, 1.7, 1.3, 1.6, 1.5, 1.05, 2.4, 1.43, 1.6][i]);
    auSol(o);
    const piv = new THREE.Group(); piv.add(o); piv.traverse((m) => { if (m.isMesh) m.castShadow = true; }); g.add(piv); this.obj = piv;
    const ch = copie("brass_candleholders", "brass_candleholder_03"); ch.scale.setScalar(.4); ch.position.set(-.32, 0, -.34); auSol(ch); g.add(ch); allume(ch, .05);
    const pi = copie("moon_rock_03", "moon_rock_03_LOD0"); pi.scale.setScalar(.4); pi.position.set(.24, 0, .16); auSol(pi); g.add(pi);
    if (i === 6) { const ll = new THREE.PointLight(0xffa850, .5, 1, 2); ll.position.set(0, .15, 0); g.add(ll); }
    this.lum = [V(-.18, .38, -.12), V(.6, .4, .6)];
  },
  items() { return []; },
  cam: () => etroit() ? [V(0, .42, .95), V(0, .05, 0)] : [V(-.32, .36, .85), V(-.32, .06, 0)],
  maj(dt, t) { this.obj.rotation.y = calme ? .5 : t * .25; }
};

/* ---------- outside: the pyre, the forest and the castle ---------- */
const DEPOT = "https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@02210675e918a3503d113a2f035cb28c8e878b14/models/";
const feuT = { value: 0 };
let hauteur = () => 0;
function haloTex() { const [c, g] = toile(128, 128); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(.4, "rgba(255,255,255,.12)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
function grandesFlammes() {
  const gr = new THREE.Group();
  const bruit = `float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int k=0;k<5;k++){ v += a*n(p); p = p*2.03 + vec2(1.7,9.2); a *= 0.5; } return v; }
    vec3 corps(float f){ vec3 c = mix(vec3(0.35,0.03,0.0), vec3(0.95,0.25,0.02), smoothstep(0.0,0.35,f));
      c = mix(c, vec3(1.0,0.6,0.15), smoothstep(0.3,0.65,f)); return mix(c, vec3(1.0,0.85,0.55), smoothstep(0.8,1.0,f)); }`;
  /* billboard flames: always face the camera around the vertical axis, so no flat sheets show */
  const vert = `varying vec2 vU; void main(){ vU = uv;
      vec3 c = (modelMatrix * vec4(0.0,0.0,0.0,1.0)).xyz; vec3 d = cameraPosition - c; d.y = 0.0; d = normalize(d);
      vec3 droite = normalize(cross(vec3(0.0,1.0,0.0), d));
      vec3 w = c + droite * position.x * length(modelMatrix[0].xyz) + vec3(0.0,1.0,0.0) * position.y * length(modelMatrix[1].xyz);
      gl_Position = projectionMatrix * viewMatrix * vec4(w,1.0); }`;
  const frag = `uniform float t; uniform float o; uniform float k; varying vec2 vU; ${bruit}
    void main(){
      vec2 u = vU; float x = (u.x - 0.5) * 2.0, y = u.y;
      vec2 q = vec2(x*1.6, y*2.2 - t*1.9 + o);
      vec2 w = vec2(fbm(q + vec2(0.0, t*0.4)), fbm(q + vec2(5.2, 1.3)));
      float turb = fbm(q + w*1.6 - vec2(0.0, t*0.9));
      float xs = x + (w.x - 0.5) * 0.55 * y;
      float largeur = mix(0.75, 0.05, pow(y, 0.8));
      float nn = turb * 1.25 + 0.42 - y * 1.15 - pow(abs(xs) / largeur, 1.6) * 0.75;
      float f = smoothstep(0.0, 0.22, nn) * smoothstep(0.0, 0.08, y) * (1.0 - smoothstep(0.75, 0.98, abs(x)));
      float chaleur = smoothstep(0.05, 0.75, nn);
      vec3 c = corps(chaleur);
      gl_FragColor = vec4(c * f * k, f * k);
    }`;
  const nb = 9;
  for (let i = 0; i < nb; i++) {
    const coeur = i < 3, w = coeur ? 2.4 + Math.random() * .6 : 1.3 + Math.random() * .9, h = coeur ? 4.4 + Math.random() * 1.2 : 2.4 + Math.random() * 1.6;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { t: feuT, o: { value: Math.random() * 20 }, k: { value: coeur ? .4 : .36 } }, vertexShader: vert, fragmentShader: frag });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); p.geometry.translate(0, .5, 0); p.scale.set(w, h, 1); p.frustumCulled = false;
    const a = i * 2.4, r = coeur ? Math.random() * .25 : .5 + Math.random() * .7;
    p.position.set(Math.cos(a) * r, .1, Math.sin(a) * r); p.renderOrder = 2; gr.add(p);
  }
  /* rising tongues of fire: soft particles that change colour as they cool */
  const N = 220, pos = new Float32Array(N * 3), vie = new Float32Array(N), taille = new Float32Array(N), etat = [];
  for (let i = 0; i < N; i++) etat.push({ age: Math.random(), duree: .7 + Math.random() * .8, vx: 0, vz: 0, vy: 0, s: 0 });
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("vie", new THREE.BufferAttribute(vie, 1)); geo.setAttribute("taille", new THREE.BufferAttribute(taille, 1));
  const pm2 = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { t: feuT, ech: { value: 1 } },
    vertexShader: `attribute float vie; attribute float taille; uniform float ech; varying float vV; void main(){ vV = vie; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = taille * ech / -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float vV; uniform float t; ${bruit}
      void main(){ vec2 p = gl_PointCoord - 0.5; float d = length(p) * 2.0;
        float b = fbm(gl_PointCoord * 3.0 + vec2(vV * 4.0, t)) ;
        float a = smoothstep(1.0, 0.2, d + (b - 0.5) * 0.7) * smoothstep(0.0, 0.12, vV) * (1.0 - smoothstep(0.55, 1.0, vV));
        float chaud = 1.0 - vV; vec3 c = corps(chaud * 0.95);
        gl_FragColor = vec4(c * a * 0.3, a * 0.3); }` });
  const pts = new THREE.Points(geo, pm2); pts.frustumCulled = false; pts.renderOrder = 3; gr.add(pts);
  gr.userData.maj = (dt) => {
    pm2.uniforms.ech.value = renderer.domElement.height / (2 * Math.tan(camera.fov * Math.PI / 360));
    for (let i = 0; i < N; i++) { const e = etat[i]; e.age += dt / e.duree;
      if (e.age >= 1) { e.age = 0; e.duree = .6 + Math.random() * .9; const a = Math.random() * 6.283, r = Math.pow(Math.random(), .7) * 1.5;
        pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = .4 + Math.random() * .8; pos[i * 3 + 2] = Math.sin(a) * r;
        e.vx = -Math.cos(a) * r * .5; e.vz = -Math.sin(a) * r * .5; e.vy = 2.2 + Math.random() * 2.2; e.s = .9 + Math.random() * 1.2; }
      e.vx += (Math.random() - .5) * dt * 3; e.vz += (Math.random() - .5) * dt * 3;
      pos[i * 3] += e.vx * dt; pos[i * 3 + 1] += e.vy * dt; pos[i * 3 + 2] += e.vz * dt;
      vie[i] = e.age; taille[i] = e.s * (1.0 - e.age * .55); }
    geo.attributes.position.needsUpdate = geo.attributes.vie.needsUpdate = geo.attributes.taille.needsUpdate = true;
  };
  return gr;
}
function etincelles() {
  const N = 260, pos = new Float32Array(N * 3), vit = []; for (let i = 0; i < N; i++) vit.push([0, 0, 0, Math.random() * 3]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const [c, g] = toile(64, 64); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,220,160,1)"); gr.addColorStop(.3, "rgba(255,140,40,.6)"); gr.addColorStop(1, "rgba(255,80,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: .16, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.userData.maj = (dt) => {
    for (let i = 0; i < N; i++) { const v = vit[i]; v[3] -= dt;
      if (v[3] <= 0) { pos[i * 3] = (Math.random() - .5) * 2; pos[i * 3 + 1] = 1.5 + Math.random() * 2; pos[i * 3 + 2] = (Math.random() - .5) * 2; v[0] = (Math.random() - .5) * .6; v[1] = 1.5 + Math.random() * 2.5; v[2] = (Math.random() - .5) * .6; v[3] = 1.5 + Math.random() * 2.5; }
      v[0] += (Math.random() - .5) * dt * 1.5; v[2] += (Math.random() - .5) * dt * 1.5; pos[i * 3] += v[0] * dt; pos[i * 3 + 1] += v[1] * dt; pos[i * 3 + 2] += v[2] * dt; }
    geo.attributes.position.needsUpdate = true;
  };
  return pts;
}
function fumees() {
  const gr = new THREE.Group(); const [c, g] = toile(128, 128);
  for (let k = 0; k < 40; k++) { const x = 64 + (Math.random() - .5) * 50, y = 64 + (Math.random() - .5) * 50, r = 10 + Math.random() * 30; const gg = g.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, "rgba(255,255,255,.18)"); gg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gg; g.fillRect(0, 0, 128, 128); }
  const tx = new THREE.CanvasTexture(c), items = [];
  for (let k = 0; k < 26; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, color: 0x2a2624, transparent: true, depthWrite: false, opacity: 0 })); sp.userData.v = Math.random(); gr.add(sp); items.push(sp); }
  gr.userData.maj = (dt) => { for (const sp of items) { sp.userData.v = (sp.userData.v + dt * .07) % 1; const v = sp.userData.v; sp.position.set(Math.sin(v * 7 + sp.id) * (1 + v * 4) + v * 9, 6 + v * 34, Math.cos(v * 5 + sp.id) * (1 + v * 3)); const z = 4 + v * 18; sp.scale.set(z, z, 1); sp.material.opacity = Math.sin(v * Math.PI) * .55; sp.material.rotation = v * 2 + sp.id; } };
  return gr;
}
/* fir silhouettes drawn branch by branch, on crossed cards */
function sapinTex(graine) {
  let s = graine * 9301 + 49297; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const [c, g] = toile(256, 512); g.clearRect(0, 0, 256, 512);
  const tronc = 6 + r() * 4; g.fillStyle = "#050505"; g.fillRect(128 - tronc / 2, 380, tronc, 132);
  const etages = 26 + Math.floor(r() * 10);
  for (let i = 0; i < etages; i++) {
    const y = 20 + (i / etages) * 440 + r() * 10, ratio = (y - 10) / 470, larg = 8 + ratio * (100 + r() * 22);
    for (const cote of [-1, 1]) {
      const L = larg * (.75 + r() * .4), chute = 10 + ratio * 26 + r() * 14;
      g.beginPath(); g.moveTo(128, y - 4);
      const n = 7 + Math.floor(r() * 5);
      for (let k = 1; k <= n; k++) { const tt = k / n, x = 128 + cote * L * tt, yy = y + chute * tt * tt + (r() - .5) * 6; g.lineTo(x + cote * (r() * 5), yy - (k % 2 ? 5 + r() * 6 : 0)); }
      g.lineTo(128, y + 8 + ratio * 10); g.closePath();
      const v = 6 + Math.floor(r() * 7); g.fillStyle = `rgb(${v},${v + 2},${v + 3})`; g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function foret(n, hMin, hMax, zMin, zMax) {
  const g = new THREE.Group(), variantes = 4, m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(1, 1, 1), p = V(0, 0, 0), axe = V(0, 1, 0);
  const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, .5, 0);
  const croix = geo.clone(); croix.rotateY(Math.PI / 2);
  const deux = new THREE.BufferGeometry(); { const a = geo.toNonIndexed(), b = croix.toNonIndexed();
    for (const k of ["position", "uv", "normal"]) { const x = a.attributes[k], y = b.attributes[k]; const arr = new Float32Array(x.array.length + y.array.length); arr.set(x.array); arr.set(y.array, x.array.length); deux.setAttribute(k, new THREE.BufferAttribute(arr, x.itemSize)); } }
  for (let v = 0; v < variantes; v++) {
    const mat = new THREE.MeshBasicMaterial({ map: sapinTex(v + 3), alphaTest: .5, side: THREE.DoubleSide, color: 0xffffff });
    const k = Math.ceil(n / variantes), im = new THREE.InstancedMesh(deux, mat, k), col = new THREE.Color();
    for (let i = 0; i < k; i++) {
      const x = (Math.random() - .5) * 700, z = zMin + Math.random() * (zMax - zMin), h = hMin + Math.random() * (hMax - hMin);
      p.set(x, hauteur(x, z) - 1.5, z); q.setFromAxisAngle(axe, Math.random() * 3.14); sc.set(h * (.45 + Math.random() * .15), h, h * (.45 + Math.random() * .15)); m.compose(p, q, sc); im.setMatrixAt(i, m);
      const l = .8 + Math.random() * .6; im.setColorAt(i, col.setRGB(l, l, l * 1.08));
    }
    g.add(im);
  }
  return g;
}
SCENES.dehors = {
  g: new THREE.Group(), attente: "lighting the pyre…",
  besoins: ["dead_tree_trunk", "dead_quiver_trunk", "dry_branches_medium_01"],
  ambiance: { fond: null, brume: new THREE.FogExp2(0x0b0e17, .0042), expo: 1.0, env: "nuit", fov: 38, loin: 900, pres: .1, sansBougie: true, bloom: true, parallaxe: .8, arrivee: V(0, 0, 0) },
  async prepare() {
    const [hdr, chateau] = await Promise.all([envs.nuit ? null : new RGBELoader(manager).loadAsync(PH + "HDRIs/hdr/1k/moonless_golf_1k.hdr"), gltf.loadAsync("https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@27e3b9589acccf042ed3821b7fdecc625b1dc0dc/models/castle-l/castle.gltf")]);
    if (hdr) envs.nuit = pm.fromEquirectangular(hdr).texture;
    this.chateau = chateau.scene;
  },
  init() {
    const g = this.g;
    const ciel = new THREE.Mesh(new THREE.SphereGeometry(700, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: `varying vec3 vP; float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
        void main(){ float y = clamp(vP.y, -0.2, 1.0);
          vec3 c = mix(vec3(0.075,0.07,0.095), vec3(0.035,0.04,0.07), smoothstep(-0.05, 0.18, y)); c = mix(c, vec3(0.01,0.012,0.025), smoothstep(0.18, 0.9, y));
          vec3 cell = floor(vP * 420.0); float s = step(0.9975, h(cell)) * smoothstep(0.05, 0.4, y); c += vec3(0.55,0.55,0.62) * s * (0.4 + 0.6 * h(cell + 3.1));
          gl_FragColor = vec4(c, 1.0); }` }));
    g.add(ciel);
    g.add(new THREE.HemisphereLight(0x3a4560, 0x0b0806, .18));
    const lune = new THREE.DirectionalLight(0x8090b8, .5); lune.position.set(-120, 90, 60); g.add(lune);
    const sg = new THREE.PlaneGeometry(1400, 1400, 280, 280); sg.rotateX(-Math.PI / 2);
    const hh = (x, z) => Math.sin(x * .021) * .5 + Math.sin(x * .047 + 1.3) * .3 + Math.sin(x * .11 + z * .03) * .2;
    hauteur = (x, z) => THREE.MathUtils.smoothstep(Math.hypot(x, z + 10), 110, 240) * (16 + 14 * hh(x, z));
    { const p = sg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hauteur(p.getX(i), p.getZ(i))); sg.computeVertexNormals(); }
    const sol = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ ...pbr("forest_ground_04", 380), envMapIntensity: .3 })); sol.receiveShadow = true; g.add(sol);
    g.add(foret(3200, 12, 30, -330, -120));
    const b = new THREE.Group(); b.position.set(3.2, 0, -10); g.add(b); this.bucher = b;
    const pieu = centre(copie("dead_quiver_trunk", "dead_quiver_trunk_LOD0")); pieu.scale.set(1.6, 2.4, 1.6); auSol(pieu); b.add(pieu);
    const nb = etroit() ? 28 : 46;
    for (let k = 0; k < nb; k++) {
      const a = k * 2.399, ch = k % 3, r = 2.3 - ch * .55 + Math.random() * .3, pente = .25 + ch * .25 + Math.random() * .15, Lg = 1.8 + Math.random() * .9;
      const dir = V(-Math.cos(a), pente, -Math.sin(a)).normalize(), bas = V(Math.cos(a) * r, .05 + ch * .35, Math.sin(a) * r);
      const log = centre(copie("dead_tree_trunk")); log.scale.set(Lg / 3.05, .6 + Math.random() * .4, .6 + Math.random() * .4);
      log.quaternion.setFromUnitVectors(V(1, 0, 0), dir); log.rotateX(Math.random() * 6); log.position.copy(bas).addScaledVector(dir, Lg / 2); if (k % 4) log.traverse((o) => { o.castShadow = false; }); b.add(log);
    }
    for (let k = 0; k < 7; k++) { const br = centre(copie("dry_branches_medium_01")); br.scale.setScalar(1.6 + Math.random()); br.rotation.set(Math.random() * .6, k * .9, Math.random() * .6); const a = k * .9, r = 1.2 + Math.random() * .8; br.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); auSol(br, Math.random() * .4); b.add(br); }
    const fl = grandesFlammes(); fl.scale.set(1.6, 1.7, 1.6); b.add(fl); this.flammes = fl;
    this.etinc = etincelles(); this.etinc.position.y = .3; b.add(this.etinc);
    this.fumee = fumees(); b.add(this.fumee);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: 0xff7a30, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .18, fog: false })); halo.scale.set(26, 26, 1); halo.position.y = 5; b.add(halo);
    const feu = new THREE.PointLight(0xff7a2a, 160, 38, 2); feu.castShadow = true; feu.shadow.mapSize.set(1024, 1024); feu.shadow.bias = -.002; feu.shadow.radius = 3; feu.position.set(3.2, 3.2, -10); g.add(feu); this.feu = feu;
    Promise.all(["rock_moss_set_01", "dead_tree_trunk_02", "tree_stump_01"].map(modele)).then(() => {
      const roc = centre(copie("rock_moss_set_01", "rock_moss_set_01_rock01")); roc.scale.setScalar(1.2); roc.position.set(-4.2, 0, -3.5); auSol(roc); g.add(roc);
      const tr = centre(copie("dead_tree_trunk_02")); tr.scale.setScalar(1.3); tr.rotation.y = .6; tr.position.set(-6, 0, -12); auSol(tr); g.add(tr);
      const st = centre(copie("tree_stump_01")); st.position.set(7, 0, -9); auSol(st); g.add(st);
    }).catch(() => {});
    const c = this.chateau, S = 2.4; c.scale.setScalar(S);
    c.traverse((o) => { if (o.isMesh) { o.material.envMapIntensity = .5; o.userData.chateau = true; } });
    const ch = new THREE.Group(); ch.add(c); g.add(ch);
    const bb = new THREE.Box3().setFromObject(c), cc = bb.getCenter(V(0, 0, 0));
    c.position.x -= cc.x; c.position.z -= cc.z; c.position.y -= bb.min.y + (34.75 - 5) * S - 36;
    ch.position.set(-30, 0, -300); ch.rotation.y = .4; this.ch = ch;
    const fen = new THREE.PointLight(0xffb060, 2500, 220, 1.4); fen.position.set(-30, 110, -240); g.add(fen);
    this.meshes = []; c.traverse((o) => { if (o.isMesh) this.meshes.push(o); });
  },
  items() { return this.meshes || []; },
  clic() { voyage("salle", () => this.avance()); },
  survol(o) { document.body.classList.toggle("sur-chateau", !!o); },
  cam: () => etroit() ? [V(3, 2.6, 12), V(.4, 1.2, -40)] : [V(0, 1.7, 5), V(-4, 9, -60)],
  avance() { return new Promise((ok) => { if (calme) return ok(); this.vers = performance.now(); this.vitesseAvant = this.vitesse; this.vitesse = 1.2; camPos.set(-14, 14, -110); camVise.set(-30, 60, -300); setTimeout(ok, 1500); }); },
  quitte() { this.vitesse = 3; },
  vitesse: 3,
  maj(dt) {
    feuT.value += dt; if (this.flammes) this.flammes.userData.maj(dt);
    if (this.feu) this.feu.intensity = 160 * (.8 + .12 * Math.sin(performance.now() * .011) + .08 * Math.sin(performance.now() * .023 + 1.7));
    if (this.etinc) this.etinc.userData.maj(dt);
    if (this.fumee) this.fumee.userData.maj(dt);
  }
};

/* ---------- the hall inside the castle ---------- */
const PORTES = [
  { nom: "autel", label: "the altar", p: V(3.1, -1.25, 8.9) },
  { nom: "tarot", label: "the tarot", p: V(-.2, -1.29, 5.6) },
  { nom: "apothicaire", label: "the apothecary", p: V(-3.7, -1.29, 8.6) },
  { nom: "boite", label: "the music box", p: V(2.3, -1.29, 5.1) },
  { nom: "bal", label: "the witches' ball", p: V(-2.8, -1.29, 5.3) }
];
const bougiesSalle = { value: PORTES.map((d) => d.p.clone()) }, flammeSalle = { value: 1 };
SCENES.salle = {
  g: new THREE.Group(), attente: "opening the doors…",
  besoins: ["brass_candleholders"],
  ambiance: { fond: new THREE.Color(0x050405), brume: null, expo: 1.0, env: "cave", fov: 62, loin: 100, pres: .05, sansBougie: true, bloom: true, parallaxe: .35, arrivee: V(0, 0, 1.6) },
  async prepare() { this.modele = (await gltf.loadAsync(DEPOT + "hall/hall.gltf")).scene; },
  init() {
    const g = this.g, h = this.modele;
    h.traverse((o) => { if (!o.isMesh) return; const m = o.material; o.material = new THREE.ShaderMaterial({
      uniforms: { map: { value: m.map }, bougies: bougiesSalle, vac: flammeSalle },
      vertexShader: "varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vW = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vW,1.0); }",
      fragmentShader: `uniform sampler2D map; uniform vec3 bougies[5]; uniform float vac; varying vec2 vU; varying vec3 vW;
        void main(){ vec3 c = texture2D(map, vU).rgb; c = pow(c, vec3(2.2));
          float l = dot(c, vec3(.3,.59,.11));
          vec3 nuit = mix(vec3(l) * vec3(.55,.6,.85), c, .35) * .3;
          nuit = mix(nuit, vec3(l) * vec3(.12,.15,.28), smoothstep(.55, .9, l));
          for (int i = 0; i < 5; i++) { float d = length(vW - bougies[i] - vec3(0., .55, 0.)); nuit += c * vec3(1., .66, .38) * 2.2 * vac * exp(-d * .75); }
          gl_FragColor = vec4(nuit, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` }); });
    g.add(h);
    const bb = new THREE.Box3().setFromObject(h); this.bb = bb;
    for (const d of PORTES) { const c = copie("brass_candleholders", "brass_candleholder_03"); c.scale.setScalar(1.3); c.position.copy(d.p); auSol(c, d.p.y); g.add(c); allume(c, .07); }
  },
  items() { return []; },
  cam() { const b = this.bb, cx = b ? (b.min.x + b.max.x) / 2 : 0; return b ? [V(cx, b.min.y + 1.55, b.max.z - 1.4), V(cx, b.min.y + 1.25, b.min.z)] : [V(0, 0, 0), V(0, 0, -1)]; },
  entre() { this.portes = PORTES.map((d) => document.querySelector('.porte[data-aller="' + d.nom + '"]')); },
  apres() {
    if (!this.portes) return; const v = V(0, 0, 0), r = renderer.domElement.getBoundingClientRect();
    PORTES.forEach((d, i) => { const b = this.portes[i]; if (!b) return; v.copy(d.p); v.y += 1.25; v.project(camera); b.style.left = ((v.x + 1) / 2 * r.width) + "px"; b.style.top = ((1 - v.y) / 2 * r.height) + "px"; b.style.opacity = v.z < 1 && Math.abs(v.x) < 1.02 ? 1 : 0; b.style.pointerEvents = b.style.opacity === "1" ? "" : "none"; });
  },
  maj(dt, t) { flammeSalle.value = .85 + .1 * Math.sin(t * 7.3) + .05 * Math.sin(t * 13.1); }
};


/* ---------- the music box ---------- */
const BOITE = "https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@27e3b9589acccf042ed3821b7fdecc625b1dc0dc/models/music_box/music_box.gltf";
const CHANSONS = [
  ["on screen", [
    ["I Put a Spell on You", "Hocus Pocus · Bette Midler", "DCTbr3vjb6I"], ["Come Little Children", "Hocus Pocus · Sarah's song", "gEYgyWC_BpM"], ["One Way or Another (Until the End)", "Hocus Pocus 2", "VzzcraqQIgc"],
    ["No One Mourns the Wicked", "Wicked", "ofz2uoquALs"], ["Popular", "Wicked · Kristin Chenoweth", "OdQ1CG11wTQ"], ["Defying Gravity", "Wicked · Idina Menzel", "WEL1UonApAw"], ["Defying Gravity", "Wicked · Cynthia Erivo, Ariana Grande", "qemetmTzkeE"],
    ["Ding-Dong! The Witch Is Dead", "The Wizard of Oz", "kPIdRJlzERo"], ["Poor Unfortunate Souls", "The Little Mermaid · Pat Carroll", "AJEiI_MJfK0"], ["Once Upon a Dream", "Maleficent · Lana Del Rey", "8waJ7W3QcJc"],
    ["Last Midnight", "Into the Woods", "dTmLXL0firU"], ["This Is Halloween", "The Nightmare Before Christmas", "OBeVDXx1bIQ"],
    ["If You Ever Did Believe", "Practical Magic · Stevie Nicks", "89IE9m1ZRHk"], ["Main Titles", "Practical Magic · Alan Silvestri", "4d2dLquSDsk"],
    ["Hedwig's Theme", "Harry Potter · John Williams", "wtHra9tFISY"], ["Double Trouble", "Harry Potter · John Williams", "6I1P1Vml8WM"],
    ["Bewitched", "the 1964 theme", "dpb4YAAo4Tk"], ["How Soon Is Now", "Charmed · Love Spit Love", "9FDl2ylXLko"], ["How Soon Is Now", "The Craft · Love Spit Love", "EkBN9-KVuP0"],
    ["Sabrina the Teenage Witch", "the opening titles", "3zUu3ObsMy0"], ["Main Title", "Chilling Adventures of Sabrina", "JGzmdYXXpMM"],
    ["Agatha All Along", "WandaVision", "P8u8md-NiHM"], ["The Ballad of the Witches' Road", "Agatha All Along", "VnjYeJ5blxo"], ["Toss a Coin to Your Witcher", "The Witcher", "U9OQAySv184"],
    ["Suspiria", "Suspiria, 1977 · Goblin", "esUBqxsiJ-s"], ["Suspirium", "Suspiria, 2018 · Thom Yorke", "BTZl9KMjbrU"], ["What Went We", "The Witch · Mark Korven", "SwLN9s6inTs"],
    ["Under Your Spell", "Drive · Desire", "9K7rmxjk5RQ"]
  ]],
  ["drawn by hand", [
    ["Rouge no Dengon", "Kiki's Delivery Service · Yumi Matsutoya", "UJwtKY_iWkM"], ["Yasashisa ni Tsutsumareta nara", "Kiki's Delivery Service · Yumi Arai", "2gAGzN4rjHY"], ["A Town with an Ocean View", "Kiki's Delivery Service · Joe Hisaishi", "pR4iCWB-VVQ"],
    ["Merry-Go-Round of Life", "Howl's Moving Castle · Joe Hisaishi", "HMGetv40FkI"], ["Shiny Ray", "Little Witch Academia · YURiKA", "Tc0nQB3J8FE"], ["Connect", "Madoka Magica · ClariS", "g1vw9ftAWSc"],
    ["Literature", "Wandering Witch · Reina Ueda", "mMOILA57F_g"], ["Fly Me to the Moon", "Bayonetta", "EV6E13xODyA"]
  ]],
  ["the records", [
    ["Rhiannon", "Fleetwood Mac", "jQAK6sVovUk"], ["Seven Wonders", "Fleetwood Mac", "9b4F_ppjnKU"], ["Waking the Witch", "Kate Bush", "ZlZmpe-svno"], ["Spellbound", "Siouxsie and the Banshees", "TjvvK-Rj0WI"],
    ["Seven Devils", "Florence + the Machine", "QAjSopwX4j4"], ["willow", "Taylor Swift", "RsEZmictANA"], ["Season of the Witch", "Lana Del Rey", "zA4OjrpVsiY"], ["Abracadabra", "Lady Gaga", "vBynw9Isr28"],
    ["I Put a Spell on You", "Screamin' Jay Hawkins", "7kGPhpvqtOc"], ["I Put a Spell on You", "Nina Simone", "Ba1DUOLlkdo"], ["Witchcraft", "Frank Sinatra", "_RCtDnfYPGo"], ["That Old Black Magic", "Louis Prima, Keely Smith", "mHcYjPEYSsk"],
    ["Bewitched, Bothered and Bewildered", "Ella Fitzgerald", "dtnrPXxhynI"], ["Witch Doctor", "David Seville", "cmjrTcYMqBM"], ["Superstition", "Stevie Wonder", "0CFuCYNx-1g"],
    ["Season of the Witch", "Donovan", "GU35oCHGhJ0"], ["Witchy Woman", "Eagles", "clqsYJfQ6GQ"], ["Black Magic Woman", "Santana", "9wT1s96JIb0"], ["Strange Brew", "Cream", "GLdz6zfJMDI"], ["Abracadabra", "Steve Miller Band", "tY8B0uQpwZs"]
  ]],
  ["from everywhere", [
    ["Malamente", "Rosalía · Spain", "Rht7rBHuXW8"], ["La Llorona", "Chavela Vargas · Mexico", "mwNBa40y2oA"], ["Os Alquimistas Estão Chegando", "Jorge Ben Jor · Brazil", "0y1kGcMi_l8"],
    ["Mimoun Marhaba", "Maalem Mahmoud Guinia, Floating Points · Morocco", "JLGPV3KNU6M"], ["Ami Je Tomar", "Bhool Bhulaiyaa · India", "9dUnzmFvD7M"], ["Shum", "Go_A · Ukraine", "sDeMfL8Ib9A"],
    ["Helvegen", "Wardruna · Norway", "4Iuc0Eaw7Rs"], ["Krigsgaldr", "Heilung · Denmark", "K7ZqZVunCb4"], ["Leaves of Yggdrasil", "Myrkur · Denmark", "vHODx_-02Xo"]
  ]],
  ["the old masters", [
    ["Songe d'une nuit du sabbat", "Berlioz, Symphonie fantastique", "kYQHTTL-Gqw"], ["Le Streghe", "Paganini", "gD5NU9WNL2A"], ["Baba Yaga", "Mussorgsky, Pictures at an Exhibition", "sxTLk8gWJHg"], ["Hexenritt", "Humperdinck, Hänsel und Gretel", "KD2PK6C17SA"]
  ]]
];
const STYLE_BOITE = `
body.v-boite .retour-salle{ display:block!important}
body.v-boite .descendre,body.v-boite .indice{ display:none!important}
.ui-boite{ display:none}
body.v-boite .ui-boite{ display:block}
.ui-boite .gauche{ position:absolute;left:32px;bottom:34px;z-index:5;max-width:420px}
.ui-boite .num{ margin:0;font:400 22px/1 'EB Garamond',serif;color:#b8aca4}
.ui-boite h1{ margin:8px 0 10px;font:400 clamp(48px,5.4vw,76px)/.95 'Princess Sofia',serif;color:#F2A0B8}
.ui-boite p.dit{ margin:0 0 16px;color:#D8CCC2;font-size:16px}
.ui-boite .joue{ margin:0 0 12px;font:400 19px/1.3 'EB Garamond',serif;color:#EDE3CF;min-height:25px}
.ui-boite .lecteur{ width:320px;aspect-ratio:16/9;border:1px solid rgba(237,227,207,.35);background:#000}
.ui-boite .lecteur[hidden]{ display:none}
.ui-boite .lecteur iframe{ width:100%;height:100%;border:0;display:block}
.ui-boite .actions{ display:flex;gap:16px;margin-top:10px;font:400 16px 'EB Garamond',serif}
.ui-boite .actions a,.ui-boite .actions button{ color:#b8aca4;background:none;border:0;padding:0;font:inherit;cursor:pointer;text-decoration:none}
.ui-boite .actions a:hover,.ui-boite .actions button:hover{ color:#F2A0B8}
.ui-boite .credit-boite{ position:absolute;left:32px;top:84px;z-index:5;margin:0;font-size:11px;color:#6d635d}
.ui-boite .credit-boite a{ color:inherit}
.ui-boite .cartes{ position:absolute;right:24px;top:118px;bottom:24px;width:330px;z-index:5;overflow-y:auto;padding:4px 10px 24px 4px;scrollbar-width:thin;scrollbar-color:#3A3033 transparent}
.ui-boite h2{ margin:22px 0 10px;font:400 18px 'EB Garamond',serif;color:#b8aca4}
.ui-boite h2:first-child{ margin-top:0}
.ui-boite .carte{ display:block;width:100%;text-align:left;margin:0 0 8px;padding:10px 14px 10px 30px;border:0;border-radius:2px;cursor:pointer;color:#2a1a1c;
  background:radial-gradient(circle at 13px 50%,#060405 0 3px,transparent 3.5px),#EDE3CF;transition:transform .2s,background-color .2s}
.ui-boite .carte:hover{ transform:translateX(-4px)}
.ui-boite .carte[aria-pressed=true]{ background:radial-gradient(circle at 13px 50%,#060405 0 3px,transparent 3.5px),#F2A0B8}
.ui-boite .carte b{ display:block;font:400 25px/1.1 'Princess Sofia',serif}
.ui-boite .carte span{ display:block;margin-top:3px;font:400 14px/1.25 'EB Garamond',serif;color:#5a4a48}
@media (max-width:760px){
  .ui-boite .gauche{ left:16px;right:16px;bottom:auto;top:118px;max-width:none}
  .ui-boite h1{ font-size:44px}
  .ui-boite p.dit{ display:none}
  .ui-boite .lecteur{ width:200px}
  .ui-boite .credit-boite{ display:none}
  .ui-boite .cartes{ left:0;right:0;top:auto;bottom:118px;width:auto;height:auto;display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;padding:0 16px}
  .ui-boite h2{ display:none}
  .ui-boite .carte{ flex:0 0 170px;margin:0;padding:8px 12px 8px 28px}
  .ui-boite .carte b{ font-size:21px}
}`;
function cadreYT(id) { return '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1" title="music box" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; }
SCENES.boite = {
  g: new THREE.Group(), attente: "winding the box…",
  besoins: ["brass_candleholders", "moon_rock_03"],
  ouvert: 0, cible: 0, cle: 0, joue: false,
  async prepare() { this.modele = (await gltf.loadAsync(BOITE)).scene; },
  init() {
    const g = this.g;
    const table = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshStandardMaterial({ ...pbr("dark_wood", 5), envMapIntensity: ENV })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; g.add(table);
    const nappe = new THREE.Mesh(new THREE.CircleGeometry(.46, 96), new THREE.MeshStandardMaterial({ ...pbr("quatrefoil_jacquard_fabric", 2), color: 0x7a2a3a, envMapIntensity: ENV })); nappe.rotation.x = -Math.PI / 2; nappe.position.y = .001; nappe.receiveShadow = true; g.add(nappe);
    /* the box: the lid (with its mirror) and the key are split out so they can move */
    const m = this.modele; m.updateMatrixWorld(true);
    const parts = {}; m.traverse((o) => { if (o.isMesh) { parts[o.name] = o; o.castShadow = o.receiveShadow = true; if (o.material) o.material.envMapIntensity = .6; } });
    const nom = (r) => parts[Object.keys(parts).find((k) => r.test(k))];
    const coupe = (mesh, test) => { const geo = mesh.geometry, p = geo.attributes.position, idx = geo.index.array, a = [], b = [], v = V(0, 0, 0); const ok = (i) => test(v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld)); for (let i = 0; i < idx.length; i += 3) (ok(idx[i]) && ok(idx[i + 1]) && ok(idx[i + 2]) ? a : b).push(idx[i], idx[i + 1], idx[i + 2]); const g1 = geo.clone(); g1.setIndex(a); const g2 = geo.clone(); g2.setIndex(b); mesh.geometry = g2; const n = new THREE.Mesh(g1, mesh.material); n.castShadow = n.receiveShadow = true; n.matrixAutoUpdate = false; n.matrix.copy(mesh.matrixWorld); return n; };
    const charn = nom(/Hinges/), couvercle = nom(/Lid/), pieds = nom(/Legs/);
    const miroir = coupe(charn, (v) => v.z < -.019 && v.y > .021);
    const cle = coupe(pieds, (v) => v.x > .0366);
    const pl = new THREE.Group(); pl.position.set(0, .02, -.0215); m.add(pl);
    const versPl = new THREE.Matrix4().makeTranslation(0, -.02, .0215);
    const cw = couvercle.matrixWorld.clone(); couvercle.parent.remove(couvercle); couvercle.matrixAutoUpdate = false; couvercle.matrix.copy(versPl.clone().multiply(cw));
    miroir.matrix.copy(versPl.clone().multiply(miroir.matrix)); pl.add(couvercle, miroir); this.couvercle = pl;
    cle.geometry.computeBoundingBox(); const kb = new THREE.Box3().setFromObject(cle); const kc = kb.getCenter(V(0, 0, 0));
    const pk = new THREE.Group(); pk.position.set(kb.min.x, kc.y, kc.z); m.add(pk);
    cle.matrix.premultiply(new THREE.Matrix4().makeTranslation(-kb.min.x, -kc.y, -kc.z)); pk.add(cle); this.cle3d = pk;
    pl.rotation.x = Math.PI / 2;
    const boite = new THREE.Group(); boite.add(m); boite.scale.setScalar(4.4); boite.rotation.y = -.55; auSol(boite); g.add(boite); this.boite = boite;
    this.cliquables = []; boite.traverse((o) => { if (o.isMesh) this.cliquables.push(o); });
    const ch = copie("brass_candleholders", "brass_candleholder_03"); ch.scale.setScalar(.4); ch.position.set(-.34, 0, -.3); auSol(ch); g.add(ch); allume(ch, .05);
    const pi = copie("moon_rock_03", "moon_rock_03_LOD0"); pi.scale.setScalar(.35); pi.position.set(.3, 0, .2); auSol(pi); g.add(pi);
    this.lum = [V(-.2, .42, -.1), V(.6, .4, .6)];
    this.ui();
  },
  ui() {
    const st = document.createElement("style"); st.textContent = STYLE_BOITE; document.head.appendChild(st);
    const d = document.createElement("div"); d.className = "ui-boite";
    d.innerHTML = '<p class="credit-boite">music box: <a href="https://sketchfab.com/weirdo.ar" target="_blank" rel="noopener">Weirdo.ar</a>, CC BY 4.0</p>'
      + '<div class="gauche"><p class="num">a room of the midnight coven</p><h1>the music box</h1><p class="dit">Songs about witches, from films, records and everywhere else. Pick a card and the box plays it.</p>'
      + '<p class="joue" aria-live="polite"></p><div class="lecteur" hidden></div><div class="actions" hidden><button type="button" class="stop">close the lid</button><a class="yt" href="#" target="_blank" rel="noopener">open on YouTube ↗</a></div></div>'
      + '<div class="cartes" role="list"></div>';
    zone.appendChild(d); this.dom = d;
    const cartes = d.querySelector(".cartes");
    for (const [titre, liste] of CHANSONS) {
      const h = document.createElement("h2"); h.textContent = titre; cartes.appendChild(h);
      for (const [nom, src, id] of liste) {
        const b = document.createElement("button"); b.type = "button"; b.className = "carte"; b.setAttribute("aria-pressed", "false"); b.setAttribute("role", "listitem");
        const t = document.createElement("b"); t.textContent = nom; const s = document.createElement("span"); s.textContent = src; b.append(t, s);
        b.onclick = () => this.joueCarte(b, nom, src, id); cartes.appendChild(b);
      }
    }
    d.querySelector(".stop").onclick = () => this.arrete();
  },
  joueCarte(b, nom, src, id) {
    const d = this.dom; d.querySelectorAll(".carte").forEach((c) => c.setAttribute("aria-pressed", c === b ? "true" : "false"));
    d.querySelector(".joue").textContent = "now playing: " + nom + " · " + src;
    const l = d.querySelector(".lecteur"); l.innerHTML = cadreYT(id); l.hidden = false;
    d.querySelector(".actions").hidden = false; d.querySelector(".yt").href = "https://www.youtube.com/watch?v=" + id;
    this.cible = 1; this.joue = true;
  },
  arrete() {
    const d = this.dom; d.querySelector(".lecteur").innerHTML = ""; d.querySelector(".lecteur").hidden = true; d.querySelector(".actions").hidden = true;
    d.querySelector(".joue").textContent = ""; d.querySelectorAll(".carte").forEach((c) => c.setAttribute("aria-pressed", "false"));
    this.cible = 0; this.joue = false;
  },
  items() { return this.cliquables || []; },
  clic() { if (this.joue) return; this.cible = this.cible ? 0 : 1; },
  cam: () => etroit() ? [V(.05, 1.05, 2.8), V(.05, .42, 0)] : [V(.16, .6, 1.5), V(.06, .13, 0)],
  entre() { document.body.classList.add("v-boite"); const a = el("aide"); if (a) a.textContent = ""; },
  quitte() { document.body.classList.remove("v-boite"); this.arrete(); },
  maj(dt, t) {
    this.ouvert += (this.cible - this.ouvert) * Math.min(1, dt * 2.2);
    if (this.couvercle) this.couvercle.rotation.x = (1 - this.ouvert) * Math.PI / 2 - this.ouvert * .08;
    if (this.joue && !calme) this.cle += dt * 1.6;
    if (this.cle3d) this.cle3d.rotation.x = this.cle;
  }
};


/* ---------- the witches' ball ---------- */
const BAL = "https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@27e3b9589acccf042ed3821b7fdecc625b1dc0dc/models/ballroom/ballroom.gltf";
const INVITEES = [
  ["Circe", "circe"], ["Medea", "medea"], ["Hecate", "hecate"], ["Morgan le Fay", "morgan le fay"], ["Baba Yaga", "baba yaga"], ["La Befana", "la befana"],
  ["Yamauba", "yamauba"], ["Tituba", "tituba"], ["Marie Laveau", "marie laveau"], ["Pamela Colman Smith", "pamela colman smith"],
  ["Elphaba", "elphaba"], ["the Sanderson sisters", "sanderson sisters"], ["Sabrina Spellman", "sabrina spellman"], ["Kiki", "kiki"]
];
const SABBATS = [
  { nom: "Samhain", tag: "samhain", date: "31 October", dit: "The veil is thin. The dead are invited too.", teinte: [1.15, .72, .5], lum: .85, part: [1, .45, .12], dir: 1 },
  { nom: "Yule", tag: "yule", date: "around 21 December", dit: "The longest night. Candles until the sun comes back.", teinte: [.72, .82, 1.15], lum: .8, part: [1, 1, 1], dir: -1 },
  { nom: "Imbolc", tag: "imbolc", date: "1 February", dit: "Milk, snowdrops and the first light of the year.", teinte: [1, .98, 1.05], lum: 1.05, part: [1, 1, 1], dir: -1 },
  { nom: "Ostara", tag: "ostara", date: "around 20 March", dit: "Equal day and night. Eggs, hares and new shoots.", teinte: [1, .95, 1.02], lum: 1.15, part: [1, .7, .82], dir: -1 },
  { nom: "Beltane", tag: "beltane", date: "1 May", dit: "Fires, flowers and the May Queen.", teinte: [1.2, .8, .8], lum: 1, part: [1, .5, .3], dir: 1 },
  { nom: "Litha", tag: "litha", date: "around 21 June", dit: "The longest day. The sun at its height.", teinte: [1.2, 1.05, .78], lum: 1.3, part: [1, .9, .4], dir: 1 },
  { nom: "Lughnasadh", tag: "lughnasadh", date: "1 August", dit: "The first harvest and the first bread.", teinte: [1.15, .98, .7], lum: 1.1, part: [1, .8, .35], dir: -1 },
  { nom: "Mabon", tag: "mabon", date: "around 22 September", dit: "Equal night again. Apples, wine and falling leaves.", teinte: [1.12, .82, .62], lum: .95, part: [.85, .42, .18], dir: -1 }
];
function sabbatDuJour() { const d = new Date(), j = (d.getMonth() * 31 + d.getDate()); const debuts = [[9 * 31 + 15, 0], [11 * 31 + 5, 1], [0 * 31 + 20, 2], [2 * 31 + 5, 3], [3 * 31 + 18, 4], [5 * 31 + 5, 5], [6 * 31 + 18, 6], [8 * 31 + 5, 7]]; let r = 1, best = -1; for (const [s, i] of debuts) if (j >= s && s > best) { best = s; r = i; } if (best < 0) r = 1; return r; }
async function billets(tag) {
  try {
    const r = await fetch("/tagged/" + encodeURIComponent(tag), { credentials: "same-origin" }); if (!r.ok) return []; const t = await r.text();
    const doc = new DOMParser().parseFromString(t, "text/html");
    return [...doc.querySelectorAll("article.billet")].map((b) => {
      const h = b.querySelector("h2"), q = b.querySelector(".question"), lien = b.querySelector("a.quand");
      const corps = (b.querySelector(".corps") || {}).textContent || "";
      return { titre: (h ? h.textContent : corps.replace(/^\s*Gather round, coven\.\s*/i, "")).trim().slice(0, 90), question: q ? q.textContent.trim() : "", lien: lien ? lien.getAttribute("href") : "/tagged/" + encodeURIComponent(tag) };
    });
  } catch (e) { return []; }
}
const STYLE_BAL = `
body.v-bal .retour-salle{ display:block!important}
body.v-bal .descendre,body.v-bal .indice{ display:none!important}
.ui-bal{ display:none}
body.v-bal .ui-bal{ display:block}
.ui-bal .gauche{ position:absolute;left:32px;bottom:34px;z-index:5;max-width:430px}
.ui-bal .num{ margin:0;font:400 22px/1 'EB Garamond',serif;color:#b8aca4}
.ui-bal h1{ margin:8px 0 6px;font:400 clamp(46px,5.2vw,72px)/.95 'Princess Sofia',serif;color:#F2A0B8}
.ui-bal .sab{ margin:0 0 4px;font:400 26px/1.1 'Princess Sofia',serif;color:#EDE3CF}
.ui-bal .sab small{ font:400 15px 'EB Garamond',serif;color:#b8aca4;margin-left:8px}
.ui-bal p.dit{ margin:0 0 12px;color:#D8CCC2;font-size:15px}
.ui-bal ul{ list-style:none;margin:0 0 14px;padding:0;font:400 17px/1.35 'EB Garamond',serif}
.ui-bal ul a{ color:#EDE3CF;text-decoration:none;border-bottom:1px solid rgba(237,227,207,.3)}
.ui-bal ul a:hover{ color:#F2A0B8}
.ui-bal .rien{ color:#8a7f78;font:400 16px 'EB Garamond',serif;margin:0 0 14px}
.ui-bal .musique{ display:flex;gap:16px;align-items:center;font:400 16px 'EB Garamond',serif}
.ui-bal .musique button{ background:none;border:1px solid rgba(237,227,207,.45);border-radius:999px;color:#EDE3CF;padding:7px 14px;font:inherit;cursor:pointer}
.ui-bal .musique button:hover{ background:#EDE3CF;color:#120d0e}
.ui-bal .musique span{ color:#b8aca4}
.ui-bal .lecteur-bal{ width:240px;aspect-ratio:16/9;margin-top:10px;border:1px solid rgba(237,227,207,.35)}
.ui-bal .lecteur-bal[hidden]{ display:none}
.ui-bal .lecteur-bal iframe{ width:100%;height:100%;border:0;display:block}
.ui-bal .roue{ position:absolute;right:28px;top:110px;width:230px;height:230px;z-index:5}
.ui-bal .roue button{ position:absolute;transform:translate(-50%,-50%);background:rgba(6,4,5,.55);border:1px solid rgba(237,227,207,.35);border-radius:999px;color:#D8CCC2;font:400 15px 'EB Garamond',serif;padding:5px 10px;cursor:pointer;white-space:nowrap}
.ui-bal .roue button[aria-pressed=true]{ background:#EDE3CF;color:#120d0e}
.ui-bal .roue .centre{ position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:400 22px/1 'Princess Sofia',serif;color:#F2A0B8;text-align:center;pointer-events:none}
.ui-bal .lettres{ position:absolute;right:24px;top:370px;bottom:24px;width:280px;z-index:5;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#3A3033 transparent}
.ui-bal .lettres h2{ margin:0 0 10px;font:400 18px 'EB Garamond',serif;color:#b8aca4}
.ui-bal .lettre{ display:block;margin:0 0 8px;padding:10px 14px;background:#EDE3CF;color:#2a1a1c;text-decoration:none;font:400 15px/1.35 'EB Garamond',serif;border-radius:2px}
.ui-bal .lettre b{ display:block;font:400 20px/1.1 'Princess Sofia',serif;margin-bottom:3px}
.ui-bal .lettres p{ color:#8a7f78;font:400 15px/1.4 'EB Garamond',serif;margin:0}
.ui-bal .lettres p a{ color:#EDE3CF}
.ui-bal .invitee{ position:absolute;z-index:4;transform:translate(-50%,-100%);font:400 19px/1 'Princess Sofia',serif;color:#EDE3CF;background:rgba(6,4,5,.5);border:0;border-radius:999px;padding:5px 11px;cursor:pointer;white-space:nowrap}
.ui-bal .invitee.lue{ color:#F2A0B8}
.ui-bal .invitee:hover{ background:#EDE3CF;color:#120d0e}
.ui-bal .bulle{ position:absolute;z-index:6;left:50%;top:84px;transform:translateX(-50%);background:rgba(6,4,5,.75);color:#EDE3CF;font:400 17px 'EB Garamond',serif;padding:8px 16px;border-radius:999px;opacity:0;transition:opacity .3s;pointer-events:none}
.ui-bal .bulle.vu{ opacity:1}
.ui-bal .credit-bal{ position:absolute;left:32px;top:84px;z-index:5;margin:0;font-size:11px;color:#6d635d}
.ui-bal .credit-bal a{ color:inherit}
@media (max-width:760px){
  .ui-bal .gauche{ left:16px;right:16px;bottom:118px;max-width:none}
  .ui-bal h1{ font-size:42px}
  .ui-bal p.dit,.ui-bal .credit-bal{ display:none}
  .ui-bal .roue{ left:0;right:0;top:118px;width:auto;height:auto;display:flex;gap:6px;overflow-x:auto;padding:0 16px}
  .ui-bal .roue button{ position:static;transform:none;flex:0 0 auto}
  .ui-bal .roue .centre{ display:none}
  .ui-bal .lettres{ display:none}
  .ui-bal .lecteur-bal{ width:180px}
  .ui-bal .invitee{ font-size:16px}
}`;
const fondBal = { value: new THREE.Vector3(1, 1, 1) }, lumBal = { value: 1 }, vacBal = { value: 1 }, tBal = { value: 0 };
SCENES.bal = {
  g: new THREE.Group(), attente: "the musicians are tuning…",
  ambiance: { fond: new THREE.Color(0x050405), brume: null, expo: 1.0, env: "cave", fov: 62, fovEtroit: 74, loin: 100, pres: .05, sansBougie: true, bloom: true, parallaxe: .3, arrivee: V(0, 0, 1.2) },
  centre: V(0, .48, -1), rayon: 1.55, tour: 0, sab: -1, survolee: -1,
  async prepare() { this.modele = (await gltf.loadAsync(BAL)).scene; },
  init() {
    const g = this.g, h = this.modele;
    h.traverse((o) => { if (!o.isMesh) return; const m = o.material; o.material = new THREE.ShaderMaterial({
      uniforms: { map: { value: m.map }, teinte: fondBal, lum: lumBal, vac: vacBal },
      vertexShader: "varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vW = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vW,1.0); }",
      fragmentShader: `uniform sampler2D map; uniform vec3 teinte; uniform float lum; uniform float vac; varying vec2 vU; varying vec3 vW;
        void main(){ vec3 c = texture2D(map, vU).rgb; c = pow(c, vec3(2.2));
          float l = dot(c, vec3(.3,.59,.11));
          vec3 nuit = mix(vec3(l) * vec3(.5,.55,.8), c, .65) * 1.0;
          float d = length(vW - vec3(0., 3.0, -1.));
          nuit += c * vec3(1., .7, .42) * 2.2 * vac * exp(-d * .42);
          float d2 = length(vW - vec3(0., 1.1, -1.));
          nuit += c * vec3(1., .66, .38) * 1.2 * vac * exp(-d2 * .8);
          gl_FragColor = vec4(nuit * teinte * lum, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` }); });
    g.add(h);
    /* lights for the dancers */
    this.feu = new THREE.PointLight(0xffb070, 1.6, 9, 2); this.feu.position.set(0, 2.8, -1); g.add(this.feu);
    this.bas = new THREE.PointLight(0xff9a60, 1.2, 5, 2); this.bas.position.set(0, 1.2, -1); g.add(this.bas);
    g.add(new THREE.HemisphereLight(0x5a5070, 0x1a1210, .12));
    /* the hooded dancers */
    const profil = [[.31, 0], [.29, .15], [.24, .55], [.19, 1.0], [.18, 1.2], [.21, 1.32], [.16, 1.42], [.135, 1.52], [.125, 1.62], [.09, 1.72], [.035, 1.8], [0, 1.82]].map(([x, y]) => new THREE.Vector2(x, y));
    const corps = new THREE.LatheGeometry(profil, 40);
    const etoffe = new THREE.MeshStandardMaterial({ color: 0x120c16, roughness: .78, metalness: 0, envMapIntensity: .25 });
    etoffe.onBeforeCompile = (s) => { s.uniforms.tB = tBal; s.vertexShader = "uniform float tB;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n float a = atan(position.z, position.x); float bas = max(0., 1. - position.y / 1.1); transformed.xz += normalize(position.xz + vec2(1e-4)) * sin(a * 5. + tB * 3. + position.y * 2.) * .035 * bas;"); };
    const vide = new THREE.Mesh(new THREE.SphereGeometry(.1, 24, 16), new THREE.MeshBasicMaterial({ color: 0x000000 })); vide.scale.set(1, 1.25, .5); vide.position.set(0, 1.56, .1);
    this.danseuses = []; this.cliquables = [];
    INVITEES.forEach(([nom, tag], i) => {
      const d = new THREE.Group(); d.scale.setScalar(.88); const c = new THREE.Mesh(corps, etoffe); c.castShadow = true; d.add(c); d.add(vide.clone());
      const main = new THREE.Group(); main.position.set(.24, 1.02, .12); d.add(main);
      const cierge = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, .14, 12), new THREE.MeshStandardMaterial({ color: 0xf2e8d8, roughness: .6 })); cierge.position.y = .07; main.add(cierge);
      const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffc070, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); fl.position.y = .17; fl.scale.setScalar(.16); main.add(fl);
      main.visible = false;
      d.userData = { nom, tag, i, main, lue: false, ph: Math.random() * 6 };
      c.userData.danseuse = d; this.cliquables.push(c);
      g.add(d); this.danseuses.push(d);
    });
    this.ui();
  },
  ui() {
    const st = document.createElement("style"); st.textContent = STYLE_BAL; document.head.appendChild(st);
    const d = document.createElement("div"); d.className = "ui-bal";
    d.innerHTML = '<p class="credit-bal">ballroom: <a href="https://sketchfab.com/TheHallwylMuseum" target="_blank" rel="noopener">The Hallwyl Museum</a>, CC BY 4.0</p>'
      + '<div class="gauche"><p class="num">a room of the midnight coven</p><h1>the witches\' ball</h1><p class="sab"></p><p class="dit"></p><div class="articles"></div>'
      + '<div class="musique"><button type="button" class="jouer">play the waltz</button><button type="button" class="autre" hidden>another song</button><span class="titre-m"></span></div><div class="lecteur-bal" hidden></div></div>'
      + '<div class="roue" role="group" aria-label="the wheel of the year"><div class="centre">the wheel</div></div>'
      + '<div class="lettres"><h2>letters from the coven</h2><div class="liste"><p>Looking for ravens…</p></div></div><p class="bulle"></p>';
    zone.appendChild(d); this.dom = d;
    const roue = d.querySelector(".roue");
    SABBATS.forEach((s, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = s.nom; const a = i / 8 * Math.PI * 2 - Math.PI / 2; b.style.left = (50 + Math.cos(a) * 40) + "%"; b.style.top = (50 + Math.sin(a) * 40) + "%"; b.onclick = () => this.choisitSab(i); roue.appendChild(b); });
    this.etiquettes = this.danseuses.map((dd) => { const b = document.createElement("button"); b.type = "button"; b.className = "invitee"; b.textContent = dd.userData.nom; b.onclick = () => this.invitee(dd); d.appendChild(b); return b; });
    const joue = (id, titre) => { const l = d.querySelector(".lecteur-bal"); l.innerHTML = cadreYT(id); l.hidden = false; d.querySelector(".titre-m").textContent = titre; d.querySelector(".autre").hidden = false; d.querySelector(".jouer").textContent = "stop"; this.musique = true; };
    d.querySelector(".jouer").onclick = () => { if (this.musique) { const l = d.querySelector(".lecteur-bal"); l.innerHTML = ""; l.hidden = true; d.querySelector(".titre-m").textContent = ""; d.querySelector(".autre").hidden = true; d.querySelector(".jouer").textContent = "play the waltz"; this.musique = false; } else joue("HMGetv40FkI", "Merry-Go-Round of Life"); };
    d.querySelector(".autre").onclick = () => { const tout = CHANSONS.flatMap((x) => x[1]); const [n, , id] = tout[Math.floor(Math.random() * tout.length)]; joue(id, n); };
    this.choisitSab(sabbatDuJour());
    this.charge();
  },
  async charge() {
    const res = await Promise.all(this.danseuses.map((dd) => billets(dd.userData.tag)));
    res.forEach((r, i) => { const dd = this.danseuses[i]; dd.userData.lue = r.length > 0; dd.userData.lien = r.length ? r[0].lien : null; dd.userData.main.visible = dd.userData.lue; this.etiquettes[i].classList.toggle("lue", dd.userData.lue); });
    const lettres = await billets("raven"), liste = this.dom.querySelector(".lettres .liste");
    liste.innerHTML = "";
    if (!lettres.length) { liste.innerHTML = '<p>No raven yet. <a href="/ask">Send the first one.</a></p>'; return; }
    for (const l of lettres.slice(0, 20)) { const a = document.createElement("a"); a.className = "lettre"; a.href = l.lien; const b = document.createElement("b"); b.textContent = "a raven came"; const s = document.createElement("span"); s.textContent = l.question || l.titre; a.append(b, s); liste.appendChild(a); }
  },
  async choisitSab(i) {
    this.sab = i; const s = SABBATS[i], d = this.dom;
    d.querySelectorAll(".roue button").forEach((b, k) => b.setAttribute("aria-pressed", k === i ? "true" : "false"));
    d.querySelector(".sab").innerHTML = ""; d.querySelector(".sab").append(s.nom, Object.assign(document.createElement("small"), { textContent: s.date }));
    d.querySelector(".dit").textContent = s.dit;
    this.cibleTeinte = new THREE.Vector3(...s.teinte); this.cibleLum = s.lum;
    if (this.part) { this.part.material.color.setRGB(...s.part); this.part.userData.dir = s.dir; }
    const zoneA = d.querySelector(".articles"); zoneA.innerHTML = '<p class="rien">…</p>';
    const r = await billets(s.tag); if (this.sab !== i) return;
    zoneA.innerHTML = "";
    if (!r.length) { zoneA.innerHTML = '<p class="rien">No story for ' + s.nom + ' yet.</p>'; return; }
    const ul = document.createElement("ul"); for (const b of r.slice(0, 4)) { const li = document.createElement("li"), a = document.createElement("a"); a.href = b.lien; a.textContent = b.titre || s.nom; li.appendChild(a); ul.appendChild(li); } zoneA.appendChild(ul);
  },
  invitee(dd) {
    if (dd.userData.lue && dd.userData.lien) { location.href = dd.userData.lien; return; }
    const b = this.dom.querySelector(".bulle"); b.textContent = dd.userData.nom + " is dancing, but her story is not written yet."; b.classList.add("vu"); clearTimeout(this.tb); this.tb = setTimeout(() => b.classList.remove("vu"), 2600);
  },
  particules() {
    const n = 500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 9; p[i * 3 + 1] = .5 + Math.random() * 4.6; p[i * 3 + 2] = -1 + (Math.random() - .5) * 9; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: haloTex(), size: .07, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .7 }));
    pts.userData.dir = -1; this.g.add(pts); this.part = pts; const s = SABBATS[this.sab]; pts.material.color.setRGB(...s.part); pts.userData.dir = s.dir;
  },
  items() { return this.cliquables || []; },
  clic(o) { if (o.userData.danseuse) this.invitee(o.userData.danseuse); },
  cam: () => etroit() ? [V(-4.1, 3.6, 3.1), V(.3, .7, -1.6)] : [V(-3.6, 2.6, 2.5), V(.2, .8, -1.4)],
  entre() { document.body.classList.add("v-bal"); if (!this.part) this.particules(); },
  quitte() { document.body.classList.remove("v-bal"); },
  maj(dt, t) {
    tBal.value = t; vacBal.value = .88 + .08 * Math.sin(t * 7.3) + .04 * Math.sin(t * 13.1);
    if (this.cibleTeinte) { fondBal.value.lerp(this.cibleTeinte, Math.min(1, dt * 1.5)); lumBal.value += (this.cibleLum - lumBal.value) * Math.min(1, dt * 1.5); this.feu.color.setRGB(fondBal.value.x, fondBal.value.y * .75, fondBal.value.z * .5); }
    this.tour += dt * (calme ? 0 : .16);
    const n = this.danseuses.length, c = this.centre;
    this.danseuses.forEach((dd, i) => {
      const a = this.tour + i / n * Math.PI * 2, u = dd.userData;
      dd.position.set(c.x + Math.cos(a) * this.rayon, c.y + (calme ? 0 : Math.abs(Math.sin(t * 2.2 + u.ph)) * .05), c.z + Math.sin(a) * this.rayon);
      dd.rotation.y = -a + (calme ? 0 : Math.sin(t * 1.1 + u.ph) * .5);
      dd.rotation.z = calme ? 0 : Math.sin(t * 2.2 + u.ph) * .04;
    });
    if (this.part) { const p = this.part.geometry.attributes.position, dir = this.part.userData.dir; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + dir * dt * .25; if (y > 5.1) y = .5; if (y < .5) y = 5.1; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(t + i) * dt * .05); } p.needsUpdate = true; }
  },
  apres() {
    if (!this.etiquettes) return; const v = V(0, 0, 0), r = renderer.domElement.getBoundingClientRect();
    const rang = this.danseuses.map((dd, i) => [dd.position.distanceTo(camera.position), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); const proches = new Set(rang.slice(0, 4)); if (this.survolee >= 0) proches.add(this.survolee);
    this.danseuses.forEach((dd, i) => { const b = this.etiquettes[i]; v.copy(dd.position); v.y += 1.78; const dist = v.distanceTo(camera.position); v.project(camera); b.style.left = ((v.x + 1) / 2 * r.width) + "px"; b.style.top = ((1 - v.y) / 2 * r.height) + "px"; const vis = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1; b.style.opacity = vis && proches.has(i) ? 1 : 0; b.style.zIndex = Math.round(100 - dist * 10); b.style.pointerEvents = vis && proches.has(i) ? "" : "none"; });
  },
  survol(o) { this.survolee = o && o.userData.danseuse ? o.userData.danseuse.userData.i : -1; }
};


/* lumières */
const bougie = new THREE.PointLight(0xffa25a, 1.2, 4, 2); bougie.castShadow = true; bougie.shadow.mapSize.set(1024, 1024); bougie.shadow.bias = -.0005; bougie.shadow.radius = 4; scene.add(bougie);
const appoint = new THREE.PointLight(0xf2b0c0, .25, 4, 2); scene.add(appoint);

/* texte et interactions */
const el = (id) => document.getElementById(id);
function majTexte() {
  const p = PIECES[sel], bloc = el("bloc"); bloc.classList.add("out");
  setTimeout(() => { el("num3d").textContent = p.num + " · a room"; el("titre3d").textContent = p.piece; el("desc3d").textContent = p.desc; el("entrer").href = "/tagged/" + encodeURIComponent(p.piece); el("compte").textContent = (sel + 1) + " of " + N; bloc.classList.remove("out"); }, calme ? 0 : 200);
}
function choisir(i) { sel = (i + N) % N; majTexte(); }
const camPos = V(0, 0, 0), camVise = V(0, 0, 0), vise = V(0, 0, 0);
let attente = null;
/* scenes load ahead of time, so walking into a room never waits on a black screen */
const charges = {};
function charge(nom) {
  const S = SCENES[nom]; if (!S || S.pret) return Promise.resolve();
  return charges[nom] || (charges[nom] = (async () => { enCharge++; try { await Promise.all([...(S.besoins || []).map(modele), nom === "dehors" ? null : cave()]); if (S.prepare) await S.prepare(); if (!S.pret) { S.init(); S.pret = true; } } finally { enCharge--; affine(); } })());
}
const PIECES3D = ["tarot", "apothicaire", "autel", "boite", "bal"];
let chauffe = false;
async function prechauffe(nom) { if (chauffe) return; chauffe = true; try { await charge("salle").catch(() => {}); for (const n of PIECES3D) await charge(n).catch(() => {}); } finally { chauffe = false; } }
async function montre(nom) {
  document.querySelectorAll(".onglets button").forEach((b) => b.setAttribute("aria-selected", b.dataset.s === nom));
  const aide = el("aide"); if (aide) aide.textContent = AIDES[nom] || "";
  const S = SCENES[nom];
  attente = nom;
  if (!S.pret) {
    const ch = el("chargement"); if (ch) { ch.firstChild.textContent = S.attente || "lighting the candles…"; ch.hidden = false; }
    await charge(nom);
    if (ch) ch.hidden = true;
    if (attente !== nom) return;
  }
  if (actuelle) { scene.remove(SCENES[actuelle].g); if (SCENES[actuelle].quitte) SCENES[actuelle].quitte(); }
  actuelle = nom; scene.add(S.g); zone.classList.add("pret"); finesPretes = true; affine();
  const a = S.ambiance || AMB_PIECE;
  scene.background = a.fond; scene.fog = a.brume; renderer.toneMappingExposure = a.expo;
  scene.environment = a.env ? envs[a.env] : null;
  camera.fov = etroit() && a.fovEtroit ? a.fovEtroit : (a.fov || 32) * (a.fov === 38 && etroit() ? 1.25 : 1); camera.far = a.loin || 30; camera.near = a.pres || 0.01; camera.updateProjectionMatrix();
  bougie.visible = appoint.visible = !a.sansBougie;
  bloom.enabled = !!a.bloom;
  const [p, v] = S.cam(); camPos.copy(p); camVise.copy(v); camera.position.copy(p).add(a.arrivee || V(0, .15, .3)); vise.copy(v);
  if (S.lum) { bougie.position.copy(S.lum[0]); appoint.position.copy(S.lum[1]); }
  document.body.classList.toggle("v-dehors", nom === "dehors");
  document.body.classList.toggle("v-salle", nom === "salle");
  document.body.classList.toggle("v-piece", nom === "autel" || nom === "tarot" || nom === "apothicaire");
  if (S.entre) S.entre();
  if (mode === "entree") { try { history.replaceState(null, "", "#" + (nom === "dehors" ? "" : nom)); } catch (e) {} setTimeout(() => prechauffe(nom), 600); }
}
async function voyage(nom, avant) {
  const f = el("fondu");
  if (avant) await avant();
  if (!SCENES[nom].pret) { const ch = el("chargement"); if (ch) { ch.firstChild.textContent = SCENES[nom].attente || "lighting the candles…"; ch.hidden = false; } await charge(nom); if (ch) ch.hidden = true; }
  if (f) { f.classList.add("noir"); await new Promise((r) => setTimeout(r, calme ? 0 : 700)); }
  await montre(nom);
  if (f) f.classList.remove("noir");
}
document.querySelectorAll(".onglets button").forEach((b) => b.onclick = () => montre(b.dataset.s));
el("prec").onclick = () => choisir(sel - 1);
el("suiv").onclick = () => choisir(sel + 1);
addEventListener("keydown", (e) => { if (e.target.closest && e.target.closest("input")) return; if (e.key === "ArrowRight") choisir(sel + 1); if (e.key === "ArrowLeft") choisir(sel - 1); });
const ray = new THREE.Raycaster(), pt = new THREE.Vector2(), souris = new THREE.Vector2();
const boite = new THREE.Box3(), coin = V(0, 0, 0), touches = [];
/* picking tests bounding boxes first and only walks the triangles of light meshes, so hovering never stalls */
function touche(e) {
  if (!actuelle) return null;
  const r = renderer.domElement.getBoundingClientRect(); pt.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(pt, camera);
  let best = null, dmin = Infinity;
  for (const m of SCENES[actuelle].items()) {
    if (!m.isMesh || !m.visible || !m.geometry) continue;
    const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox();
    boite.copy(g.boundingBox).applyMatrix4(m.matrixWorld);
    if (!ray.ray.intersectBox(boite, coin)) continue;
    let d = coin.distanceTo(ray.ray.origin);
    const n = g.index ? g.index.count / 3 : g.attributes.position.count / 3;
    if (n < 20000) { touches.length = 0; m.raycast(ray, touches); if (!touches.length) continue; d = touches.reduce((a, t) => Math.min(a, t.distance), Infinity); }
    if (d < dmin) { dmin = d; best = m; }
  }
  return best;
}
let survolEv = null;
renderer.domElement.addEventListener("pointermove", (e) => { const r = renderer.domElement.getBoundingClientRect(); souris.set((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); if (e.pointerType === "mouse") survolEv = e; });
function majSurvol() { const e = survolEv; survolEv = null; if (!e) return; const o = touche(e); survol = o && o.userData.i !== undefined ? o.userData.i : -1; renderer.domElement.style.cursor = o ? "pointer" : "default"; if (SCENES[actuelle] && SCENES[actuelle].survol) SCENES[actuelle].survol(o); }
renderer.domElement.addEventListener("click", (e) => { const o = touche(e); if (!o) return; if (SCENES[actuelle].clic) return SCENES[actuelle].clic(o); if (o.userData.i !== undefined) choisir(o.userData.i); });
addEventListener("resize", () => { renderer.setSize(L(), H()); composer.setSize(L(), H()); camera.aspect = L() / H(); camera.updateProjectionMatrix(); if (actuelle) { const [p, v] = SCENES[actuelle].cam(); camPos.copy(p); camVise.copy(v); } });

/* démarrage */
if (mode === "vitrine") zone.classList.add("allume");
if (mode === "entree" && !(location.hash || "").slice(1)) document.body.classList.add("v-dehors");
try { await Promise.all([document.fonts.load("96px 'Princess Sofia'"), document.fonts.load("40px 'EB Garamond'")]); } catch (e) {}
majTexte();
const pm = new THREE.PMREMGenerator(renderer);
const envs = {};
let caveP = null;
const cave = () => caveP || (caveP = new RGBELoader(manager).loadAsync(PH + "HDRIs/hdr/1k/castle_zavelstein_cellar_1k.hdr").then((t) => { envs.cave = pm.fromEquirectangular(t).texture; }));
const AMB_PIECE = { fond: new THREE.Color(0x060405), brume: new THREE.Fog(0x060405, 2.8, 7), expo: 1.1, env: "cave" };
const depart = (location.hash || "").slice(1);
document.querySelectorAll("[data-aller]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); const n = b.dataset.aller; if (n === "salle" && actuelle === "dehors") voyage("salle", () => SCENES.dehors.avance()); else voyage(n); }));
await montre(mode === "vitrine" ? "vitrine" : (SCENES[depart] && depart !== "vitrine" ? depart : "dehors"));
zone.classList.add("pret");

let visible = true;
new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(zone);
let prec = performance.now(), prec0 = prec, moy = 16, image = 0, ombresFaites = false;
renderer.setAnimationLoop((now) => {
  const dt = Math.min(.05, (now - prec) / 1000); prec = now;
  if (!visible || !actuelle) return;
  tps += dt;
  SCENES[actuelle].maj(dt, tps, sel);
  bougie.intensity = 1.2 * (.84 + .09 * Math.sin(tps * 7.3) + .05 * Math.sin(tps * 13.1 + 1.3) + .04 * Math.sin(tps * 23.7));
  for (const f of flammes) f.material.opacity = .8 + .2 * Math.sin(tps * 11 + f.id);
  const px = (SCENES[actuelle].ambiance && SCENES[actuelle].ambiance.parallaxe) || .05;
  camera.position.lerp(V(camPos.x + souris.x * px, camPos.y - souris.y * px * .6, camPos.z), Math.min(1, dt * (SCENES[actuelle].vitesse || 3)));
  vise.lerp(camVise, Math.min(1, dt * 3)); camera.lookAt(vise);
  if (SCENES[actuelle].apres) SCENES[actuelle].apres();
  if (++image % 2 === 0) majSurvol();
  if (image % 2 === 1 || !ombresFaites) { renderer.shadowMap.needsUpdate = true; ombresFaites = true; }
  if (bloom.enabled) composer.render(); else renderer.render(scene, camera);
  /* if the device struggles, render fewer pixels */
  moy = moy * .95 + (now - prec0) * .05; prec0 = now;
  if (image > 90 && moy > 30 && pr > 1) { pr = Math.max(1, pr - .25); renderer.setPixelRatio(pr); composer.setPixelRatio(pr); renderer.setSize(L(), H()); composer.setSize(L(), H()); moy = 16; image = 0; }
});
window.__e = { choisir, montre, voyage, S: SCENES, scene, camera };
}
