import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const PH = "https://dl.polyhaven.org/file/ph-assets/";
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x050304);
const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .01, 50);
const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .5, .6, .85); composer.addPass(bloom); composer.addPass(new OutputPass());

const manager = new THREE.LoadingManager(), cor = {};
manager.setURLModifier((u) => cor[u] || u);
const gltf = new GLTFLoader(manager), texL = new THREE.TextureLoader();
const pm = new THREE.PMREMGenerator(renderer);
async function modele(id, res = "2k") {
  const j = await (await fetch("https://api.polyhaven.com/files/" + id)).json();
  const g = (j.gltf[res] || j.gltf["1k"]).gltf, base = g.url.slice(0, g.url.lastIndexOf("/") + 1);
  for (const k in g.include) cor[base + k] = g.include[k].url;
  const s = (await gltf.loadAsync(g.url)).scene;
  s.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return s;
}
function pbr(id, rep) {
  const t = (k, srgb) => { const x = texL.load(PH + "Textures/jpg/1k/" + id + "/" + id + "_" + k + "_1k.jpg"); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(rep, rep); if (srgb) x.colorSpace = THREE.SRGBColorSpace; return x; };
  return { map: t("diff", true), normalMap: t("nor_gl"), roughnessMap: t("rough") };
}
const boite = (o) => new THREE.Box3().setFromObject(o);
function hauteur(o, h) { const b = boite(o); o.scale.multiplyScalar(h / (b.max.y - b.min.y)); return o; }
function pose(o, x, z, y = 0) { o.position.set(0, 0, 0); const b = boite(o), c = b.getCenter(V(0, 0, 0)); o.position.set(x - c.x, y - b.min.y, z - c.z); return o; }
function env(o, k) { o.traverse((m) => { if (m.isMesh) m.material.envMapIntensity = k; }); return o; }

const glowT = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,225,170,1)"); gr.addColorStop(.2, "rgba(255,170,80,.5)"); gr.addColorStop(1, "rgba(255,120,40,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const flammes = [];
function allume(holder, taille, lum) {
  holder.updateMatrixWorld(true);
  const pts = [];
  holder.traverse((o) => {
    if (!o.isMesh || !/flame/i.test(o.material.name)) return;
    o.material = new THREE.MeshBasicMaterial({ color: 0xffe0b0 }); o.castShadow = false;
    const pos = o.geometry.attributes.position, cl = new Map(), v = V(0, 0, 0);
    for (let i = 0; i < pos.count; i += 3) { v.fromBufferAttribute(pos, i); const k = Math.round(v.x / .02) + "," + Math.round(v.z / .02); const e = cl.get(k) || { x: 0, y: 0, z: 0, n: 0 }; e.x += v.x; e.y += v.y; e.z += v.z; e.n++; cl.set(k, e); }
    for (const e of cl.values()) { if (e.n < 3) continue; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(e.x / e.n, e.y / e.n, e.z / e.n); o.parent.add(s); { const w = V(0, 0, 0); o.parent.getWorldScale(w); s.scale.setScalar(taille / w.x); } flammes.push(s); s.updateMatrixWorld(true); pts.push(s.getWorldPosition(V(0, 0, 0))); }
  });
  if (pts.length) { const m = pts.reduce((a, p) => a.add(p), V(0, 0, 0)).multiplyScalar(1 / pts.length); const l = new THREE.PointLight(0xff9a48, lum, 3, 2); l.position.copy(m).add(V(0, .04, 0)); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.003; scene.add(l); flammes.push(l); }
}
function carte() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 880; const g = c.getContext("2d");
  g.fillStyle = "#E3D6BC"; g.fillRect(0, 0, 512, 880);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(90,60,40,${Math.random() * .05})`; g.fillRect(Math.random() * 512, Math.random() * 880, 2, 2); }
  g.strokeStyle = "#3A2A22"; g.lineWidth = 3; g.strokeRect(24, 24, 464, 832); g.lineWidth = 1.5; g.strokeRect(36, 36, 440, 808);
  g.fillStyle = "#3A2A22"; g.textAlign = "center"; g.font = "56px 'Instrument Serif'"; g.fillText("XVIII", 256, 120);
  g.beginPath(); g.arc(256, 400, 130, 0, Math.PI * 2); g.lineWidth = 3; g.stroke();
  g.beginPath(); g.arc(256, 400, 130, -1.2, 1.2); g.arc(300, 400, 110, 1.3, -1.3, true); g.fillStyle = "#3A2A22"; g.fill();
  g.fillStyle = "#7a1f30"; g.font = "96px 'Jacquard 24'"; g.fillText("the moon", 256, 720);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

const MODELES = ["ornate_mirror_01", "gothic_statue", "brass_candleholders", "brass_goblets", "food_pomegranate_01", "wooden_candlestick"];
const m = {}; await Promise.all(MODELES.map(async (id) => { m[id] = await modele(id); }));
scene.environment = pm.fromEquirectangular(await new RGBELoader(manager).loadAsync(PH + "HDRIs/hdr/1k/castle_zavelstein_cellar_1k.hdr")).texture;
await document.fonts.ready;

const table = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshStandardMaterial({ ...pbr("dark_wood", 3), envMapIntensity: .15 })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
const nappe = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshStandardMaterial({ ...pbr("quatrefoil_jacquard_fabric", 6), color: 0x5a1a26, envMapIntensity: .1 })); nappe.position.set(0, 1.5, -.45); nappe.receiveShadow = true; scene.add(nappe);

const miroir = env(hauteur(m.ornate_mirror_01, .62), .5); miroir.rotation.y = 0; pose(miroir, .05, -.36); miroir.rotation.x = -.06; scene.add(miroir);
const buste = env(hauteur(m.gothic_statue, .42), .25); buste.rotation.y = .2; pose(buste, -.12, -.12); scene.add(buste);
const cand = m.brass_candleholders.getObjectByName("brass_candleholder_01") || m.brass_candleholders.children[0];
const ch = env(hauteur(cand.clone(true), .36), .4); pose(ch, .24, -.2); scene.add(ch); allume(ch, .05, .7);
const bougie = m.wooden_candlestick.clone(true); env(hauteur(bougie, .2), .3); pose(bougie, -.3, -.02); scene.add(bougie); allume(bougie, .045, .45);
const gob = env(hauteur(m.brass_goblets.getObjectByName("brass_goblet_01").clone(true), .13), .5); pose(gob, .17, .04); scene.add(gob);
const gren = env(hauteur(m.food_pomegranate_01, .07), .2); pose(gren, .02, .1); gren.rotation.y = 1; scene.add(gren);
const ca = new THREE.Mesh(new THREE.BoxGeometry(.07, .0008, .12), [0, 1, 2, 3, 4, 5].map((k) => k === 2 ? new THREE.MeshStandardMaterial({ map: carte(), roughness: .6, envMapIntensity: .2 }) : new THREE.MeshStandardMaterial({ color: 0x2a1a1a })));
ca.position.set(.02, .055, -.02); ca.rotation.set(1.2, -.2, 0); ca.castShadow = true; scene.add(ca);
const ca2 = ca.clone(); ca2.position.set(-.12, .0006, .14); ca2.rotation.set(0, -.5, 0); scene.add(ca2);

camera.position.set(0, .26, 1.25); const vise = V(-.01, .2, -.12); camera.lookAt(vise);
window.__pp = { scene, camera, vise, renderer, bloom, m, V };
let t0 = performance.now();
renderer.setAnimationLoop(() => {
  const t = (performance.now() - t0) / 1000;
  for (const f of flammes) { if (f.isLight) f.intensity *= 1; else f.material.opacity = .85 + .15 * Math.sin(t * 11 + f.id); }
  camera.lookAt(vise); composer.render();
});
addEventListener("resize", () => { renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });
document.title = "pp pret";
