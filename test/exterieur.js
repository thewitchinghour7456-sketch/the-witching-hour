import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const PH = "https://dl.polyhaven.org/file/ph-assets/";
const CASTLE = "https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@30f809eb34eb33b3221181e1149c66561d55593b/models/hohenzollern_castle.glb";
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const q = new URLSearchParams(location.search);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
const NUIT = new THREE.Color(0x0b0e17);
scene.fog = new THREE.FogExp2(NUIT, 0.0042);
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.1, 900);

/* sky: dark gradient dome with faint stars, no moon */
{
  const g = new THREE.SphereGeometry(700, 48, 24);
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {},
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `varying vec3 vP;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
      void main(){
        float y = clamp(vP.y, -0.2, 1.0);
        vec3 bas = vec3(0.075,0.07,0.095), mil = vec3(0.035,0.04,0.07), haut = vec3(0.01,0.012,0.025);
        vec3 c = mix(bas, mil, smoothstep(-0.05, 0.18, y));
        c = mix(c, haut, smoothstep(0.18, 0.9, y));
        vec3 cell = floor(vP * 420.0);
        float s = step(0.9975, h(cell)) * smoothstep(0.05, 0.4, y);
        c += vec3(0.55,0.55,0.62) * s * (0.4 + 0.6 * h(cell + 3.1));
        gl_FragColor = vec4(c, 1.0);
      }`
  });
  scene.add(new THREE.Mesh(g, m));
}

/* lights */
scene.add(new THREE.HemisphereLight(0x3a4560, 0x0b0806, 0.18));
const lune = new THREE.DirectionalLight(0x8090b8, 0.5); lune.position.set(-120, 90, 60); scene.add(lune);
const feu = new THREE.PointLight(0xff7a2a, 160, +(q.get("fd") || 38), 2);
feu.castShadow = true; feu.shadow.mapSize.set(2048, 2048); feu.shadow.bias = -0.002; feu.shadow.radius = 3;
scene.add(feu);

/* loading */
const manager = new THREE.LoadingManager();
const map = {};
manager.setURLModifier((u) => map[u] || u);
let n = 0; manager.onProgress = () => { document.getElementById("p").textContent = "loading " + (++n); };
const gltf = new GLTFLoader(manager); gltf.setMeshoptDecoder(MeshoptDecoder);
const texL = new THREE.TextureLoader(manager);
const modeles = {};
async function modele(id) {
  const j = await (await fetch("https://api.polyhaven.com/files/" + id)).json();
  const g = j.gltf["1k"].gltf, base = g.url.slice(0, g.url.lastIndexOf("/") + 1);
  for (const k in g.include) map[base + k] = g.include[k].url;
  modeles[id] = (await gltf.loadAsync(g.url)).scene;
}
function pbr(id, rep) {
  const t = (k, srgb) => { const x = texL.load(PH + "Textures/jpg/1k/" + id + "/" + id + "_" + k + "_1k.jpg"); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(rep, rep); if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; return x; };
  return { map: t("diff", true), normalMap: t("nor_gl"), roughnessMap: t("rough") };
}
function copie(id, nom) {
  const src = nom ? modeles[id].getObjectByName(nom) : modeles[id];
  const c = src.clone(true); c.position.set(0, 0, 0);
  c.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.material = o.material.clone(); o.material.envMapIntensity = 0.25; } });
  return c;
}
function centre(o) { const b = new THREE.Box3().setFromObject(o), c = b.getCenter(V(0, 0, 0)); const g = new THREE.Group(); o.position.sub(c); g.add(o); return g; }
function auSol(o, y = 0) { const b = new THREE.Box3().setFromObject(o); o.position.y += y - b.min.y; return o; }

/* fire: layered billboards with a noise shader + sparks */
const feuUniforms = { t: { value: 0 } };
function flammes() {
  const gr = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: feuUniforms,
    vertexShader: "varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `uniform float t; varying vec2 vU;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int k=0;k<5;k++){ v += a*n(p); p *= 2.03; a *= 0.5; } return v; }
      void main(){
        vec2 u = vU; float x = (u.x - 0.5) * 2.0;
        float flick = fbm(vec2(x*2.2, u.y*3.0 - t*2.6)) ;
        float forme = 1.0 - smoothstep(0.2, 1.0, abs(x) / max(0.02, pow(1.0 - u.y, 0.7) * 0.95 + 0.05));
        float f = forme * (flick * 1.9 - u.y * 1.05);
        f = clamp(f, 0.0, 1.0);
        vec3 c = mix(vec3(0.9,0.18,0.02), vec3(1.0,0.62,0.18), smoothstep(0.15,0.55,f));
        c = mix(c, vec3(1.0,0.93,0.72), smoothstep(0.55,0.95,f));
        gl_FragColor = vec4(c * f * 0.55, f * 0.6);
      }`
  });
  for (let k = 0; k < 14; k++) {
    const w = 1.6 + Math.random() * 1.2, h = 3.0 + Math.random() * 1.8;
    const m2 = mat.clone(); m2.uniforms = { t: feuUniforms.t, o: { value: Math.random() * 10 } };
    m2.fragmentShader = mat.fragmentShader.replace("uniform float t;", "uniform float t; uniform float o;").replace("u.y*3.0 - t*2.6", "u.y*3.0 - t*2.6 + o");
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m2);
    p.geometry.translate(0, h / 2, 0);
    p.position.set((Math.random() - 0.5) * 1.4, 0.3, (Math.random() - 0.5) * 1.4); p.rotation.y = k * Math.PI / 7;
    gr.add(p);
  }
  return gr;
}
const etincelles = (() => {
  const N = 260, pos = new Float32Array(N * 3), vit = [];
  for (let i = 0; i < N; i++) { vit.push([0, 0, 0, Math.random() * 3]); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,220,160,1)"); gr.addColorStop(0.3, "rgba(255,140,40,0.6)"); gr.addColorStop(1, "rgba(255,80,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.16, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.userData.maj = (dt) => {
    for (let i = 0; i < N; i++) {
      const v = vit[i];
      v[3] -= dt;
      if (v[3] <= 0) {
        pos[i * 3] = (Math.random() - 0.5) * 2; pos[i * 3 + 1] = 1.5 + Math.random() * 2; pos[i * 3 + 2] = (Math.random() - 0.5) * 2;
        v[0] = (Math.random() - 0.5) * 0.6; v[1] = 1.5 + Math.random() * 2.5; v[2] = (Math.random() - 0.5) * 0.6; v[3] = 1.5 + Math.random() * 2.5;
      }
      v[0] += (Math.random() - 0.5) * dt * 1.5; v[2] += (Math.random() - 0.5) * dt * 1.5;
      pos[i * 3] += v[0] * dt; pos[i * 3 + 1] += v[1] * dt; pos[i * 3 + 2] += v[2] * dt;
    }
    geo.attributes.position.needsUpdate = true;
  };
  return pts;
})();


function haloTex() { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(0.4, "rgba(255,255,255,.12)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
function fumees() {
  const gr = new THREE.Group(); const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
  for (let k = 0; k < 40; k++) { const x = 64 + (Math.random() - .5) * 50, y = 64 + (Math.random() - .5) * 50, r = 10 + Math.random() * 30; const gg = g.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, "rgba(255,255,255,.18)"); gg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gg; g.fillRect(0, 0, 128, 128); }
  const tex = new THREE.CanvasTexture(c); const items = [];
  for (let k = 0; k < 26; k++) { const m = new THREE.SpriteMaterial({ map: tex, color: 0x2a2624, transparent: true, depthWrite: false, opacity: 0 }); const sp = new THREE.Sprite(m); sp.userData.v = Math.random(); gr.add(sp); items.push(sp); }
  gr.userData.maj = (dt) => { for (const sp of items) { sp.userData.v += dt * 0.07; if (sp.userData.v > 1) sp.userData.v -= 1; const v = sp.userData.v; sp.position.set(Math.sin(v * 7 + sp.id) * (1 + v * 4) + v * 9, 6 + v * 34, Math.cos(v * 5 + sp.id) * (1 + v * 3)); const z = 4 + v * 18; sp.scale.set(z, z, 1); sp.material.opacity = Math.sin(v * Math.PI) * 0.55; sp.material.rotation = v * 2 + sp.id; } };
  return gr;
}
function foret(n, rMin, rMax, zMin, zMax) {
  const geo = new THREE.ConeGeometry(1, 1, 7); geo.translate(0, 0.5, 0);
  const mat = new THREE.MeshBasicMaterial({ color: 0x07080b });
  const im = new THREE.InstancedMesh(geo, mat, n); const m = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc = V(1, 1, 1), p = V(0, 0, 0);
  for (let i = 0; i < n; i++) { const x = (Math.random() - 0.5) * 700, z = zMin + Math.random() * (zMax - zMin); const h = rMin + Math.random() * (rMax - rMin); p.set(x, hauteur(x, z) - 1, z); sc.set(h * 0.28, h, h * 0.28); m.compose(p, qq, sc); im.setMatrixAt(i, m); }
  return im;
}
let hauteur = () => 0;

/* build */
const BUCHER = V(3.2, 0, -10);
async function construit() {
  const pm = new THREE.PMREMGenerator(renderer);
  const hdr = await new RGBELoader(manager).loadAsync(PH + "HDRIs/hdr/1k/moonless_golf_1k.hdr");
  scene.environment = pm.fromEquirectangular(hdr).texture;

  await Promise.all(["dead_tree_trunk", "dead_quiver_trunk", "root_cluster_02", "bark_debris_01", "rock_moss_set_01", "dead_tree_trunk_02", "tree_stump_01", "dry_branches_medium_01"].map(modele));

  // ground
  const sg = new THREE.PlaneGeometry(1400, 1400, 280, 280); sg.rotateX(-Math.PI / 2);
  { const p = sg.attributes.position; const hh = (x, z) => Math.sin(x * 0.021) * 0.5 + Math.sin(x * 0.047 + 1.3) * 0.3 + Math.sin(x * 0.11 + z * 0.03) * 0.2;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const d = Math.hypot(x, z + 10); const k = THREE.MathUtils.smoothstep(d, 110, 240); p.setY(i, k * (16 + 14 * hh(x, z))); }
    hauteur = (x, z) => { const d = Math.hypot(x, z + 10); return THREE.MathUtils.smoothstep(d, 110, 240) * (16 + 14 * hh(x, z)); };
    sg.computeVertexNormals(); }
  const sol = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ ...pbr("forest_ground_04", 380), envMapIntensity: 0.3 }));
  sol.receiveShadow = true; scene.add(sol);

  // pyre
  const b = new THREE.Group(); b.position.copy(BUCHER); scene.add(b);
  const pieu = centre(copie("dead_quiver_trunk", "dead_quiver_trunk_LOD0")); pieu.scale.set(1.6, 2.4, 1.6); auSol(pieu); b.add(pieu);
  const NL = 46;
  for (let k = 0; k < NL; k++) {
    const a = k * 2.399, couche = k % 3, r = 2.3 - couche * 0.55 + Math.random() * 0.3;
    const pente = 0.25 + couche * 0.25 + Math.random() * 0.15;
    const L = 1.8 + Math.random() * 0.9;
    const dir = V(-Math.cos(a), pente, -Math.sin(a)).normalize();
    const bas = V(Math.cos(a) * r, 0.05 + couche * 0.35, Math.sin(a) * r);
    const log = centre(copie("dead_tree_trunk")); log.scale.set(L / 3.05, 0.6 + Math.random() * 0.4, 0.6 + Math.random() * 0.4);
    log.quaternion.setFromUnitVectors(V(1, 0, 0), dir); log.rotateX(Math.random() * 6);
    log.position.copy(bas).addScaledVector(dir, L / 2); b.add(log);
  }
  for (let k = 0; k < 7; k++) { const br = centre(copie("dry_branches_medium_01")); br.scale.setScalar(1.6 + Math.random()); br.rotation.set(Math.random() * 0.6, k * 0.9, Math.random() * 0.6); const a = k * 0.9, r = 1.2 + Math.random() * 0.8; br.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); auSol(br, Math.random() * 0.4); b.add(br); }
  const rac = centre(copie("root_cluster_02")); rac.scale.setScalar(0.7); auSol(rac); b.add(rac);
  const ec = centre(copie("bark_debris_01")); ec.scale.setScalar(1.4); ec.position.set(1.2, 0, 1.0); auSol(ec); b.add(ec);
  const fl = flammes(); fl.scale.set(1.6, 1.7, 1.6); fl.position.y = 0; b.add(fl);
  const fumee = fumees(); b.add(fumee); window.__fumee = fumee;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: 0xff7a30, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.18, fog: false })); halo.scale.set(26, 26, 1); halo.position.y = 5; b.add(halo);
  etincelles.position.set(0, 0.3, 0); b.add(etincelles);
  feu.position.copy(BUCHER).add(V(0, 3.2, 0));

  scene.add(foret(2600, 10, 26, -320, -140));
  // foreground clutter
  const roc = centre(copie("rock_moss_set_01", "rock_moss_set_01_rock01")); roc.scale.setScalar(1.2); roc.position.set(-4.2, 0, -3.5); auSol(roc); scene.add(roc);
  const tr = centre(copie("dead_tree_trunk_02")); tr.scale.setScalar(1.3); tr.rotation.y = 0.6; tr.position.set(-6, 0, -12); auSol(tr); scene.add(tr);
  const st = centre(copie("tree_stump_01")); st.position.set(7, 0, -9); auSol(st); scene.add(st);

  // castle
  const c = (await gltf.loadAsync(CASTLE)).scene;
  c.traverse((o) => { if (o.isMesh) { o.material.envMapIntensity = 0.5; o.receiveShadow = false; } });
  const S = +(q.get("s") || 3.0);
  c.scale.setScalar(S);
  const ch = new THREE.Group(); ch.add(c); scene.add(ch);
  const bb = new THREE.Box3().setFromObject(c), cc = bb.getCenter(V(0, 0, 0));
  c.position.x -= cc.x; c.position.z -= cc.z; c.position.y -= bb.min.y + (34.75 - 5) * S - (+(q.get("y") || 24));
  ch.position.set(+(q.get("cx") || -40), 0, +(q.get("cz") || -330)); ch.rotation.y = +(q.get("ry") || 0.4);
  // warm windows
  const fen = new THREE.PointLight(0xffb060, 2500, 220, 1.4); fen.position.set(ch.position.x, 110, ch.position.z + 60); scene.add(fen);

  document.getElementById("p").textContent = "";
}

camera.position.set(0, 1.7, 5);
const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.55, 0.5, 0.92); composer.addPass(bloom); composer.addPass(new OutputPass());
const vise = V(-4, 9, -60);
await construit();
let t0 = performance.now(), mx = 0, my = 0;
addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
addEventListener("resize", () => { renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });
renderer.setAnimationLoop((now) => {
  const dt = Math.min(0.05, (now - t0) / 1000); t0 = now; feuUniforms.t.value += dt;
  feu.intensity = 160 * (0.8 + 0.12 * Math.sin(now * 0.011) + 0.08 * Math.sin(now * 0.023 + 1.7));
  etincelles.userData.maj(dt); if (window.__fumee) window.__fumee.userData.maj(dt);
  camera.position.x += (mx * 0.8 - camera.position.x) * Math.min(1, dt * 2);
  camera.position.y += (1.7 - my * 0.4 - camera.position.y) * Math.min(1, dt * 2);
  camera.lookAt(vise);
  composer.render();
});
window.__x = { scene, camera, feu };
