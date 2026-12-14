// What things are made of: milk sponge, fried crust, syrup you can see through, and fired clay.
// The pores, crumbs and finger marks are in small pictures (img/skin): colour, direction and how shiny.
import * as THREE from '../vendor/three.min.js';
const { PI, min, max, sin } = Math;

// sweets keep their own colour in strong light instead of going grey
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(/Desaturation = 0\.15/, 'Desaturation = 0.03').replace(/StartCompression = 0\.8/, 'StartCompression = 0.86');

/** A small sweet shop to reflect: one tall window on the left, a lamp, warm walls, a dark floor. */
export function studio(r) {
  const s = new THREE.Scene(), box = (w, h, d, x, y, z, color, k = 1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  box(16, 10, 16, 0, 0, 0, '#b79a86', 0.5); box(16, 0.1, 16, 0, -4.9, 0, '#8a5a44', 0.42); box(16, 0.1, 16, 0, 4.9, 0, '#fff4e4', 0.95);
  for (const y of [0.1, 3.1]) for (const z of [3.1, 5.3]) box(0.1, 2.7, 1.95, -7.6, y, z, '#fff6e8', 9); box(3.4, 2.2, 0.1, -3.6, 3.2, 7.7, '#fff3dd', 5); box(0.1, 4, 5, 7.7, 1, 1, '#ffd9b0', 1.5); box(5, 1.2, 0.1, 2, 1.8, -7.7, '#ffe7c8', 2.4);
  const pm = new THREE.PMREMGenerator(r), env = pm.fromScene(s, 0.015).texture; pm.dispose(); s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.1; return env;
}

/** Pictures of a surface. They are used as soon as they are there; until then the thing has its plain colour. */
const shelf = new Map();
function get(name, kinds) {
  if (shelf.has(name)) return shelf.get(name); const P = { on: { value: 0 } }; P.done = Promise.all(kinds.map(async (k) => { const t = (P[k] = new THREE.Texture()); t.flipY = false; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; if (k === 'c') t.colorSpace = THREE.SRGBColorSpace; const b = await (await fetch(`img/skin/${name}-${k}.webp`)).blob(), o = { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }; t.image = await createImageBitmap(b, innerWidth < 860 && k !== 'r' ? { ...o, resizeWidth: k === 'n' || name === 'pot' ? 1024 : 768, resizeQuality: 'medium' } : o); t.needsUpdate = true; })).then(() => { P.on.value = 1; }, () => {}); shelf.set(name, P); return P;
}
export const crust = (kind) => get(kind, ['c', 'n', 'r']);

/** Light goes a little way into milk and comes out warm: the shadow line is soft and pink, thin edges glow. */
export function dress(m, { glow = '#ff9a5c', soft = 0.35, rim = 0.25, pic = null, key = '' } = {}) {
  const G = { value: new THREE.Color(glow) }, S = { value: new THREE.Vector2(soft, rim) };
  m.onBeforeCompile = (s) => {
    s.uniforms.uGlow = G; s.uniforms.uSoft = S; if (pic) s.uniforms.uOn = pic.on; let f = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uGlow; uniform vec2 uSoft; uniform float uOn;');
    if (pic) { f = f.replace('#include <map_fragment>', 'diffuseColor.rgb = mix( diffuseColor.rgb, texture2D( map, vMapUv ).rgb, uOn );').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize( mix( nonPerturbedNormal, normal, uOn ) );'); if (pic.r) f = f.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix( roughness, texture2D( roughnessMap, vRoughnessMapUv ).g, uOn );'); }
    s.fragmentShader = f.replace('#include <opaque_fragment>', `{ vec3 Ls = directionalLights[ 0 ].direction, Vs = normalize( vViewPosition ), Ns = normalize( nonPerturbedNormal ); float nl = dot( Ns, Ls ), line = exp( - pow( ( nl - 0.05 ) / 0.34, 2.0 ) ), thin = pow( 1.0 - saturate( dot( Ns, Vs ) ), 2.6 ) * ( 0.35 + 0.65 * smoothstep( 0.3, -0.7, nl ) ); outgoingLight += diffuseColor.rgb * uGlow * ( line * uSoft.x + thin * uSoft.y ); }\n#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => 'dress' + !!pic + key; return m;
}

/** Syrup: clear amber where it is thin, deep where it gathers, and lit from inside on the side away from the window. Needs a number called thick on every corner. */
export function syrup(env, { thin = '#ff9d14', deep = '#a83200', cover = 0.62 } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.07, envMap: env, envMapIntensity: 1.15, transparent: true }), A = { value: new THREE.Color(thin) }, B = { value: new THREE.Color(deep) };
  m.onBeforeCompile = (s) => {
    s.uniforms.uThin = A; s.uniforms.uDeep = B; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float thick; varying float vThick;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvThick = thick;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uThin, uDeep; varying float vThick;').replace('#include <color_fragment>', `float nvS = saturate( dot( normalize( vNormal ), normalize( vViewPosition ) ) ), way = clamp( vThick * ( 0.6 + 0.9 * ( 1.0 - nvS ) ), 0.0, 1.0 ); diffuseColor.rgb = mix( uThin, uDeep, smoothstep( 0.15, 1.0, way ) );`)
      .replace('#include <opaque_fragment>', `{ vec3 Ls = directionalLights[ 0 ].direction; float back = smoothstep( 0.35, -0.75, dot( normalize( vNormal ), Ls ) ), sp = max( reflectedLight.directSpecular.g, reflectedLight.indirectSpecular.g ); vec3 body = diffuseColor.rgb * ( 0.62 + 0.75 * back * vThick ) + ( reflectedLight.directDiffuse ) * 0.35, shine = reflectedLight.directSpecular + reflectedLight.indirectSpecular; float a = clamp( mix( ${cover.toFixed(2)}, 0.94, way ) + sp * 1.2, 0.0, 1.0 ); outgoingLight = body + shine; diffuseColor.a = a; }\n#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => 'syrup' + cover; return m;
}

/** Fired clay, turned on a wheel. */
export function clay(env, name, color = '#b5512a') { const pic = get(name, ['c', 'n']); return dress(new THREE.MeshStandardMaterial({ map: pic.c, normalMap: pic.n, color, roughness: 0.84, envMap: env, envMapIntensity: 0.55, side: THREE.DoubleSide }), { pic, glow: '#ff6a30', soft: 0.1, rim: 0.05, key: 'clay' }); }
/** Nothing made by hand is a perfect circle. */
export function wonky(g, k = 0.006) { const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), t = Math.atan2(z, x), m = 1 + k * (sin(t * 2 + y * 1.3) + 0.6 * sin(t * 3 - y * 2.1 + 1)); a.setX(i, x * m); a.setZ(i, z * m); } g.computeVertexNormals(); const n = g.attributes.normal, row = g.parameters?.points?.length; if (row) for (let j = 0; j < row; j++) { const b = g.parameters.segments * row + j, v = [0, 1, 2].map((q) => n.array[j * 3 + q] + n.array[b * 3 + q]), l = Math.hypot(...v) || 1; for (const q of [j, b]) n.setXYZ(q, v[0] / l, v[1] / l, v[2] / l); } return g; }
export const lumps = (x, y, z) => 1 + 0.011 * sin(3.1 * x + 1.7 * y + 0.4) * sin(2.3 * z - 1.1 * y + 1.2) + 0.006 * sin(5.2 * x - 2 * z) * sin(4.1 * y + 0.7);
export const round = (v, a, b) => { const t = min(1, max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); }; export const TAU = PI * 2;
