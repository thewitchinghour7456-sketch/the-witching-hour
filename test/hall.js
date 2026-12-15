import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
const HALL = "https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@30f809eb34eb33b3221181e1149c66561d55593b/models/kings_hall.glb";
const q = new URLSearchParams(location.search);
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = +(q.get("e") || 1);
document.body.prepend(r.domElement);
const s = new THREE.Scene(); s.background = new THREE.Color(0x050405);
const cam = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.05, 100);
const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder);
const g = (await l.loadAsync(HALL)).scene;
const dark = +(q.get("d") || 0.32);
const tint = new THREE.Color(1.0, 0.78, 0.6);
g.traverse((o) => { if (o.isMesh) { const m = o.material; o.material = new THREE.ShaderMaterial({
  uniforms: { map: { value: m.map }, k: { value: dark }, tint: { value: tint }, cand: { value: [] } },
  vertexShader: "varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vW = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vW,1.0); }",
  fragmentShader: `uniform sampler2D map; uniform float k; uniform vec3 tint; varying vec2 vU; varying vec3 vW;
    void main(){ vec3 c = texture2D(map, vU).rgb; c = pow(c, vec3(2.2));
      float lum = dot(c, vec3(0.3,0.59,0.11));
      vec3 night = mix(vec3(lum)*vec3(0.55,0.6,0.85), c, 0.35) * k;
      // candle pools
      float d1 = length(vW - vec3(0.0, 0.2, 8.5));
      night += c * tint * 1.6 * exp(-d1*0.45);
      gl_FragColor = vec4(night, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }); } });
s.add(g);
const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3());
window.info = { min: b.min.toArray(), max: b.max.toArray() };
cam.position.set(c.x, b.min.y + 1.6, b.max.z - 1.2); cam.lookAt(c.x, b.min.y + 1.5, b.min.z);
r.setAnimationLoop(() => r.render(s, cam));
