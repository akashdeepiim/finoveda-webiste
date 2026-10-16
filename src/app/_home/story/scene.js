// @ts-nocheck
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { AMBER_DESIGNS, CW, DESIGNS, JROW0, JROWH, JROWS, MARK, drawAtlas, drawBS, drawBlank, drawCover, drawEdges, drawEndpaper, drawFoil, drawJournal, drawJournalInk, drawLabels, drawMIS, drawSignature, drawSignatureOld, drawStamps } from "./paper.js";

/* the scroll story: chaos to order. Started by HomeEffects once the page is up. */
export function startStory() {
/* ---------- the story scene: chaos to order ---------- */
const story = document.getElementById("top"), pin = document.getElementById("story"), glwrap = document.getElementById("gl");
const ocrSvg = document.getElementById("ocr"), xpanel = document.getElementById("xpanel");
const STATIC = story.classList.contains("static");
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eout = t => 1 - Math.pow(1 - t, 3);
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (a, b, x) => Math.sin(Math.PI * clamp((x - a) / (b - a)));
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

if (!(STATIC && story.classList.contains("nogl"))) main().catch(e => { console.error(e); if (window.FV_storyFail) window.FV_storyFail(); });

async function main() {
  const fonts = ["64px 'Mrs Saint Delafield'", "400 20px 'Host Grotesk'", "500 20px 'Host Grotesk'", "600 20px 'Host Grotesk'", "700 20px 'Host Grotesk'", "800 20px 'Host Grotesk'", "400 20px 'Fragment Mono'"].map(f => document.fonts.load(f).catch(() => null));
  await Promise.race([Promise.all(fonts), new Promise(r => setTimeout(r, 2500))]);

  const COL = { navy: "#12284A", ink: "#0B1A33", paper: "#F7F5EF", mint: "#46D6A0", navy3: "#2C4B78" };

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  const small = () => innerWidth < 760;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small() ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  glwrap.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(renderer), .04).texture; pm.dispose();
  const CAMZ = 12;
  const cam = new THREE.PerspectiveCamera(35, 1, .1, 90); cam.position.set(0, 0, CAMZ);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xD9D3C4, .28));
  const sun = new THREE.DirectionalLight(0xffffff, .95); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0006; sun.shadow.radius = 6;
  scene.add(sun); scene.add(sun.target);
  const key = new THREE.DirectionalLight(0xffffff, .8); key.position.set(-3, 6, 9); scene.add(key);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const ctex = (canvas, srgb = true) => { const t = new THREE.CanvasTexture(canvas); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = maxAniso; return t; };
  const atlasTex = ctex(drawAtlas()), stampTex = ctex(drawStamps()), sigTex = ctex(drawSignature(), false);

  /* ---------- vouchers: a month's worth, and one bill we follow closely ---------- */
  const N = small() ? 30 : 48, COLS = small() ? 6 : 8, ROWS = N / COLS, NI = N + 1, FI = N;
  const amberCells = small() ? [7, 16, 26] : [9, 20, 29, 38];
  const R = rng(20261015);
  const V = [];
  for (let i = 0; i < NI; i++) {
    const feat = i === FI, c = feat ? 0 : i % COLS, r = feat ? 0 : Math.floor(i / COLS);
    const aj = feat ? -1 : amberCells.indexOf(i), amber = aj >= 0;
    let design = amber ? AMBER_DESIGNS[aj % AMBER_DESIGNS.length] : feat ? 0 : Math.floor(R() * DESIGNS.length);
    if (!feat && !amber && design === 0) design = 5;
    V.push({ i, c, r, feat, amber, aj, design, seed: R(),
      stampA: amber ? 3 + (aj % 2) : feat ? 0 : Math.floor(R() * 3), stampB: amber ? 6 : 5,
      a1: .10 + (c / (COLS - 1)) * .035 + R() * .025,
      a2: .312 + (r / (ROWS - 1)) * .05 + (c / (COLS - 1)) * .025 + R() * .015,
      a4: feat ? .603 : .607 + R() * .055, d0: R() * .45,
      spin: (R() - .5) * .5, axis: new THREE.Vector3(R() - .5, R() - .5, R() - .5).normalize(),
      ph: [R() * 6.28, R() * 6.28, R() * 6.28], ss: .52 + R() * .3,
      sx: (R() - .5) * .1, sz: (R() - .5) * .12, rz: (R() - .5) * .06,
      qs: new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - .5) * 2.6, (R() - .5) * 2.6, (R() - .5) * 3)),
      qw: new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - .5) * .06, (R() - .5) * .08, (R() - .5) * .05)),
      storm: new THREE.Vector3(), enter: new THREE.Vector3(), wall: new THREE.Vector3(), back: new THREE.Vector3(), hold: new THREE.Vector3(), stamped: false });
  }
  const order = V.map((v, i) => i).sort((a, b) => V[a].a4 - V[b].a4); order.forEach((vi, k) => { V[vi].rank = k; });
  const FV = V[FI];
  /* the vouchers a person checks, one at a time at the desk */
  const REV = V.filter(v => v.amber).sort((a, b) => a.aj - b.aj);
  const S0 = .462, SP = small() ? .038 : .032;
  REV.forEach((v, j) => { v.s0 = S0 + j * SP; v.sg = v.s0 + .006; v.tc = v.s0 + .016; v.pl = v.tc + .016; });
  const TC0 = REV[0].tc, TCL = REV[REV.length - 1].tc;

  const geo = new THREE.PlaneGeometry(1, 1.375, 12, 14);
  const info = new Float32Array(NI * 4), state = new Float32Array(NI * 4), fx = new Float32Array(NI * 4), bendA = new Float32Array(NI);
  V.forEach((v, i) => { info.set([v.design, v.stampA, v.stampB, v.seed + (v.feat ? 5 : 0)], i * 4); });
  geo.setAttribute("aInfo", new THREE.InstancedBufferAttribute(info, 4));
  const dyn = (arr, n) => { const a = new THREE.InstancedBufferAttribute(arr, n); a.setUsage(THREE.DynamicDrawUsage); return a; };
  const aState = dyn(state, 4), aFx = dyn(fx, 4), aBend = dyn(bendA, 1);
  geo.setAttribute("aState", aState); geo.setAttribute("aFx", aFx); geo.setAttribute("aBend", aBend);
  const vMat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { uAtlas: { value: atlasTex }, uStamps: { value: stampTex }, uSig: { value: sigTex }, uInk: { value: new THREE.Color("#1D3B8C") }, uBg: { value: new THREE.Color(COL.ink) },
      uFog: { value: new THREE.Vector3(11, 27, .9) }, uTime: { value: 0 }, uScan: { value: new THREE.Vector2(-99, 0) }, uMint: { value: new THREE.Color(COL.mint) }, uGreen: { value: new THREE.Color("#0E8A5F") } },
    vertexShader: `
      attribute vec4 aInfo; attribute vec4 aState; attribute vec4 aFx; attribute float aBend;
      uniform float uTime;
      varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying vec4 vInfo; varying vec4 vState; varying vec4 vFx;
      void main(){
        vUv = uv; vInfo = aInfo; vState = aState; vFx = aFx;
        vec3 p = position;
        float b = aBend * (0.6 + 0.4 * sin(uTime * 1.4 + aInfo.w * 31.0));
        float px = p.x, py = p.y / 1.375;
        p.z += b * (px * px * 1.7 + py * py * 0.5 - 0.24) + aBend * 0.05 * sin(uTime * 2.1 + px * 4.0 + aInfo.w * 17.0);
        vec3 n = normalize(vec3(-b * 3.4 * px, -b * 1.0 * py / 1.375, 1.0));
        mat4 m = modelMatrix * instanceMatrix;
        vec4 w = m * vec4(p, 1.0);
        vW = w.xyz; vN = normalize(mat3(m) * n);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform sampler2D uAtlas; uniform sampler2D uStamps; uniform sampler2D uSig;
      uniform vec3 uInk; uniform vec3 uBg; uniform vec3 uMint; uniform vec3 uGreen; uniform vec3 uFog; uniform vec2 uScan;
      varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying vec4 vInfo; varying vec4 vState; varying vec4 vFx;
      vec4 stamp(float cell, vec2 uv, vec2 c, float size, float rot){
        vec2 d = uv - c; d.y *= 1.375;
        float cs = cos(rot), sn = sin(rot);
        d = vec2(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
        vec2 s = d / size + 0.5;
        if (s.x < 0.0 || s.y < 0.0 || s.x > 1.0 || s.y > 1.0) return vec4(0.0);
        float cx = mod(cell, 4.0), cy = floor(cell / 4.0);
        return texture2D(uStamps, vec2((cx + s.x) / 4.0, 1.0 - (cy + 1.0 - s.y) / 2.0));
      }
      vec2 frame(vec2 uv, vec4 r){
        vec2 lo = step(r.xy, uv), hi = step(uv, r.zw);
        float o = lo.x * lo.y * hi.x * hi.y;
        vec2 lo2 = step(r.xy + vec2(0.02, 0.014), uv), hi2 = step(uv, r.zw - vec2(0.02, 0.014));
        float inn = lo2.x * lo2.y * hi2.x * hi2.y;
        return vec2(o - inn, inn);
      }
      void main(){
        if (vState.w < 0.999) { float h = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); if (h > vState.w) discard; }
        vec2 uv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
        float cx = mod(vInfo.x, 4.0), cy = floor(vInfo.x / 4.0);
        vec4 tex = texture2D(uAtlas, vec2((cx + uv.x) / 4.0, 1.0 - (cy + 1.0 - uv.y) / 4.0));
        float rec = step(6.5, vInfo.x) * step(vInfo.x, 7.5);
        if (rec > 0.5) { float u = (uv.x - 0.207) / 0.586; float zig = abs(fract(u * 7.5) - 0.5) * 2.0;
          if (u < 0.0 || u > 1.0 || uv.y > 0.969 || uv.y < 0.03 + 0.016 * zig) discard; }
        vec3 col = tex.rgb;
        if (gl_FrontFacing) {
          float feat = step(4.5, vInfo.w), sd = vInfo.w - 5.0 * feat;
          /* fields found on the wall's vouchers as the reading light passes */
          if (vFx.y > 0.01) {
            vec2 f = frame(vUv, vec4(0.06, 0.855, 0.60, 0.945)) + frame(vUv, vec4(0.64, 0.86, 0.94, 0.925)) + frame(vUv, vec4(0.56, 0.35, 0.94, 0.43));
            col = mix(col, uMint, clamp(f.y, 0.0, 1.0) * 0.22 * vFx.y);
            col = mix(col, uGreen, clamp(f.x, 0.0, 1.0) * vFx.y);
          }
          float sa = 1.0 + 0.55 * (1.0 - vState.x);
          vec4 a = feat > 0.5
            ? stamp(vInfo.y, vUv, vec2(0.71, 0.265), 0.35 * sa, -0.2)
            : stamp(vInfo.y, vUv, vec2(0.71 + 0.04 * sin(sd * 7.0), 0.79), 0.40 * sa, -0.28 + 0.42 * fract(sd * 3.1));
          col = mix(col, a.rgb, a.a * vState.x * 0.9);
          float sb = (1.0 + 0.55 * (1.0 - vState.y)) * vFx.x;
          vec4 b = vInfo.z > 5.5
            ? stamp(vInfo.z, vUv, vec2(0.5, 0.47), mix(0.74, 0.55, rec) * sb, -0.14)
            : feat > 0.5
              ? stamp(vInfo.z, vUv, vec2(0.31, 0.27), 0.46 * sb, -0.12)
              : stamp(vInfo.z, vUv, vec2(0.33, 0.45 + 0.04 * sin(sd * 5.0)), 0.48 * sb, -0.22 + 0.36 * fract(sd * 5.7));
          col = mix(col, b.rgb, b.a * vState.y * 0.94);
          if (vState.z > 0.0) {
            vec2 q = vUv - vec2(0.56, 0.17); q.y *= 1.375;
            vec2 s = vec2(q.x / 0.62 + 0.5, q.y / 0.194 + 0.5);
            if (s.x > 0.0 && s.y > 0.0 && s.x < 1.0 && s.y < 1.0) { vec4 g = texture2D(uSig, s); col = mix(col, uInk, g.r * step(g.g, vState.z) * 0.92); }
          }
          /* the followed bill: the OCR beam reads it top to bottom */
          if (vFx.z > -0.5) {
            float d = vUv.y - vFx.z;
            float above = step(0.0, d);
            float wash = above * exp(-d * 7.0) * 0.18 + above * step(0.55, fract(vUv.y * 240.0)) * exp(-d * 12.0) * 0.1;
            col = mix(col, uMint, clamp(wash, 0.0, 1.0));
            col += uMint * (exp(-d * d / 0.00003) * 0.95 + exp(-d * d / 0.0007) * 0.28);
          }
        } else {
          col = mix(vec3(0.90, 0.89, 0.86), col, 0.12);
        }
        vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
        float dif = max(dot(n, normalize(vec3(-0.35, 0.55, 0.78))), 0.0);
        col *= 0.66 + 0.38 * dif;
        col += uMint * exp(-pow((vW.x - uScan.x) / 0.2, 2.0)) * uScan.y * 0.5;
        col *= vFx.w;
        float f = smoothstep(uFog.x, uFog.y, length(vW - cameraPosition)) * uFog.z;
        gl_FragColor = vec4(mix(col, uBg, f), 1.0);
        #include <colorspace_fragment>
      }`
  });
  const papers = new THREE.InstancedMesh(geo, vMat, NI); papers.instanceMatrix.setUsage(THREE.DynamicDrawUsage); papers.frustumCulled = false; scene.add(papers);

  /* ---------- the veil of rules ---------- */
  const RULES = ["GST rate matches the HSN", "Supplier GSTIN is active", "Not a duplicate bill", "TDS section and rate", "MSME 45-day clock", "Input credit in GSTR-2B", "Within the approval limit", "Period is still open", "Bank line matched", "Payroll heads balance", "Realised within the FEMA period", "Exchange rate on the right date", "Reverse charge applies", "E-invoice IRN is valid"];
  const VEILZ = -3, K = 46, M = 150;
  const veilMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { uImp: { value: Array.from({ length: 24 }, () => new THREE.Vector4()) }, uTime: { value: 0 }, uOn: { value: 0 }, uBase: { value: new THREE.Color(COL.navy3) }, uMint: { value: new THREE.Color(COL.mint) } },
    vertexShader: `
      attribute float aU; uniform vec4 uImp[24]; uniform float uTime;
      varying float vGlow; varying float vU;
      void main(){
        vec3 p = position; float disp = 0.0, glow = 0.0;
        for (int i = 0; i < 24; i++) { vec4 im = uImp[i]; if (im.z > 0.001) { float d = distance(p.xy, im.xy);
          disp += im.z * exp(-d * d * 1.3) * sin(d * 7.0 - im.w * 5.0 - uTime * 3.0) * 0.34; glow += im.z * exp(-d * d * 2.4); } }
        p.z += disp; vGlow = clamp(glow, 0.0, 1.0); vU = aU;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float uOn; uniform vec3 uBase; uniform vec3 uMint; varying float vGlow; varying float vU;
      void main(){ float e = smoothstep(0.0, 0.07, vU) * smoothstep(1.0, 0.93, vU);
        gl_FragColor = vec4(mix(uBase * 1.6, uMint, vGlow), (0.22 + 0.78 * vGlow) * uOn * e);
        #include <colorspace_fragment>
      }` });
  const veil = new THREE.LineSegments(new THREE.BufferGeometry(), veilMat); veil.frustumCulled = false; scene.add(veil);
  const labelMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0 });
  const labels = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), labelMat); scene.add(labels);

  /* the reading light that sweeps the wall */
  const scanCanvas = document.createElement("canvas"); scanCanvas.width = 64; scanCanvas.height = 8;
  { const g = scanCanvas.getContext("2d"), gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, "rgba(70,214,160,0)"); gr.addColorStop(.5, "rgba(170,255,222,1)"); gr.addColorStop(1, "rgba(70,214,160,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 8); }
  const scanMat = new THREE.MeshBasicMaterial({ map: ctex(scanCanvas), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const scanBar = new THREE.Mesh(new THREE.PlaneGeometry(.34, 1), scanMat); scene.add(scanBar);

  /* ---------- the reviewer's rubber stamp ---------- */
  const tool = new THREE.Group(); tool.visible = false; scene.add(tool);
  const tm = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: .5, metalness: 0, envMapIntensity: .7 }, o));
  const knobM = tm({ color: "#EFE8D6", roughness: .34 });
  [[new THREE.BoxGeometry(1, .05, .56), tm({ color: "#0B6E4C", roughness: .8 }), .025],
   [new RoundedBoxGeometry(1.08, .2, .64, 3, .045), tm({ color: COL.navy, roughness: .4, metalness: .1 }), .15],
   [new THREE.CylinderGeometry(.07, .11, .34, 28), knobM, .42],
   [new THREE.TorusGeometry(.105, .022, 10, 36).rotateX(Math.PI / 2), tm({ color: COL.mint, roughness: .4, emissive: new THREE.Color(COL.mint), emissiveIntensity: .3 }), .27],
   [new THREE.SphereGeometry(.2, 32, 20), knobM, .66]].forEach(([g, m, y], k) => { const mesh = new THREE.Mesh(g, m); mesh.position.y = y; if (k === 4) mesh.scale.set(1, .84, 1); tool.add(mesh); });
  const blobC = document.createElement("canvas"); blobC.width = blobC.height = 128;
  { const g = blobC.getContext("2d"), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(0,0,0,.6)"); gr.addColorStop(.5, "rgba(0,0,0,.25)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const blobM = new THREE.MeshBasicMaterial({ map: ctex(blobC), transparent: true, depthWrite: false, opacity: 0 });
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), blobM); blob.visible = false; scene.add(blob);
  const ringM = new THREE.MeshBasicMaterial({ color: COL.mint, transparent: true, depthWrite: false, opacity: 0, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(.47, .5, 72), ringM); ring.visible = false; scene.add(ring);

  /* ---------- the ledger book ---------- */
  const BW = 2.3, BD = 3.1, BT = .34, BB = .05, OV = .05;
  const book = new THREE.Group(); scene.add(book);
  const fade = [];
  const std = o => { const m = new THREE.MeshStandardMaterial(Object.assign({ roughness: .85, metalness: 0, transparent: true, envMapIntensity: .42 }, o)); fade.push(m); return m; };
  const coverTex = ctex(drawCover()), endTex = ctex(drawEndpaper()), edgeTex = ctex(drawEdges()), journalTex = ctex(drawJournal()), blankTex = ctex(drawBlank());
  const cloth = std({ map: coverTex, roughness: .82 }), clothEdge = std({ color: COL.navy, roughness: .9 }), endM = std({ map: endTex, roughness: .9 }), edgeM = std({ map: edgeTex, roughness: .95 }), paperM = std({ map: blankTex, roughness: .92 });
  const backBoard = new THREE.Mesh(new THREE.BoxGeometry(BW + OV, BB, BD + 2 * OV), [clothEdge, clothEdge, endM, cloth, clothEdge, clothEdge]); backBoard.position.set(OV / 2, -BB / 2, 0); book.add(backBoard);
  const block = new THREE.Mesh(new THREE.BoxGeometry(BW, 1, BD), [edgeM, clothEdge, paperM, paperM, edgeM, edgeM]); book.add(block);
  const spine = new THREE.Mesh(new THREE.BoxGeometry(.07, 1, BD + 2 * OV), clothEdge); book.add(spine);
  const coverPivot = new THREE.Group(); book.add(coverPivot);
  const coverBoard = new THREE.Mesh(new THREE.BoxGeometry(BW + OV, BB, BD + 2 * OV), [clothEdge, clothEdge, cloth, endM, clothEdge, clothEdge]); coverBoard.position.set((BW + OV) / 2, BB / 2, 0); coverPivot.add(coverBoard);
  const foilM = new THREE.MeshStandardMaterial({ color: "#EAE4D2", metalness: .55, roughness: .3, alphaMap: ctex(drawFoil(), false), transparent: true, emissive: new THREE.Color(COL.mint), emissiveIntensity: 0, depthWrite: false }); fade.push(foilM);
  const foil = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0).rotateX(-Math.PI / 2), foilM); foil.position.set(0, BB / 2 + .002, -BD * .14); coverBoard.add(foil);
  const pagePivot = new THREE.Group(); book.add(pagePivot);
  const pageFront = new THREE.Mesh(new THREE.PlaneGeometry(BW - .02, BD - .04).rotateX(-Math.PI / 2), std({ map: journalTex, roughness: .92 })); pageFront.position.set(BW / 2, 0, 0); pagePivot.add(pageFront);
  /* the journal's lines, written one by one as the vouchers land; the margin tick means it is matched */
  const jInkMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    uniforms: { map: { value: ctex(drawJournalInk()) }, uWrite: { value: 0 }, uOpacity: { value: 1 }, uMint: { value: new THREE.Color(COL.mint) } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform sampler2D map; uniform float uWrite; uniform float uOpacity; uniform vec3 uMint; varying vec2 vUv;
      void main(){
        float cy = (1.0 - vUv.y) * 1380.0, cx = vUv.x * 1024.0;
        float i = floor((cy - ${JROW0 - 32}.0) / ${JROWH}.0);
        float loc = uWrite - i;
        float a = (cx > 146.0 && cx < 190.0) ? smoothstep(1.12, 1.32, loc) : smoothstep(vUv.x - 0.02, vUv.x, loc * 1.06 - 0.04);
        vec4 t = texture2D(map, vUv);
        float band = step(0.0, i) * step(i, ${JROWS - 1}.0) * step(40.0, cx) * step(cx, 984.0);
        float ha = band * smoothstep(0.0, 0.12, loc) * (1.0 - smoothstep(0.95, 1.7, loc)) * 0.26;
        float ta = t.a * a, oa = ta + ha * (1.0 - ta);
        vec3 c = (t.rgb * ta + uMint * ha * (1.0 - ta)) / max(oa, 1e-4);
        gl_FragColor = vec4(c, oa * uOpacity);
        #include <colorspace_fragment>
      }` });
  const jInk = new THREE.Mesh(new THREE.PlaneGeometry(BW - .02, BD - .04).rotateX(-Math.PI / 2), jInkMat); jInk.position.set(BW / 2, .0008, 0); pagePivot.add(jInk);
  const backGeo = new THREE.PlaneGeometry(BW - .02, BD - .04); backGeo.rotateX(Math.PI / 2); backGeo.rotateY(Math.PI);
  const pageBack = new THREE.Mesh(backGeo, paperM); pageBack.position.set(BW / 2, -.0012, 0); pagePivot.add(pageBack);
  const inkMat = tex => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: tex }, uReveal: { value: 0 }, uOpacity: { value: 1 } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform sampler2D map; uniform float uReveal; uniform float uOpacity; varying vec2 vUv; void main(){ vec4 t = texture2D(map, vUv); float r = smoothstep(1.0 - vUv.y - 0.03, 1.0 - vUv.y, uReveal * 1.06); gl_FragColor = vec4(t.rgb, t.a * r * uOpacity);\n#include <colorspace_fragment>\n}" });
  const misMat = inkMat(ctex(drawMIS())), bsMat = inkMat(ctex(drawBS()));
  const misGeo = new THREE.PlaneGeometry(BW - .06, BD - .08); misGeo.rotateX(Math.PI / 2); misGeo.rotateY(Math.PI);
  const misInk = new THREE.Mesh(misGeo, misMat); misInk.position.set(BW / 2, -.0026, 0); pagePivot.add(misInk);
  const bsInk = new THREE.Mesh(new THREE.PlaneGeometry(BW - .06, BD - .08).rotateX(-Math.PI / 2), bsMat); book.add(bsInk);
  const groundM = new THREE.ShadowMaterial({ opacity: 0 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(18, 18).rotateX(-Math.PI / 2), groundM); ground.position.y = -BB - .002; ground.receiveShadow = true; book.add(ground);
  [backBoard, block, spine, coverBoard, pageFront, pageBack].forEach(m => { m.castShadow = true; m.receiveShadow = true; });
  sun.target = book;

  /* ---------- the OCR overlay and reading panel ---------- */
  /* field boxes on the Sharma Packaging bill, in px of its 512 x 704 face, in the order the beam meets them */
  const FIELDS = [[92, 40, 306, 72], [374, 71, 484, 88], [92, 89, 262, 106], [400, 89, 484, 106], [310, 255, 352, 274], [370, 255, 474, 274], [380, 313, 474, 356], [350, 370, 474, 393]];
  const RULE_FIELDS = [[2], [4, 6], [1], [0, 3], [3], [7]];
  const B0 = .176, B1 = .244;
  const beamUV = p => { const k = clamp((p - B0) / (B1 - B0)); return 1 - (k < .75 ? k / .75 * .58 : .58 + (k - .75) / .25 * .42); };
  const beamAt = py => { const d = py / 704, k = d <= .58 ? d / .58 * .75 : .75 + (d - .58) / .42 * .25; return B0 + k * (B1 - B0); };
  const FT = FIELDS.map(f => ({ top: beamAt(f[1]), bot: beamAt(f[3]) }));
  const RT = RULE_FIELDS.map((_, i) => .314 + i * .0135);
  const NS = "http://www.w3.org/2000/svg", mk = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const fb = FIELDS.map(() => { const g = mk("g", { class: "fb" }), fill = mk("polygon", { class: "fill" }), br = mk("path", { class: "br" }); g.append(fill, br); ocrSvg.append(g); return { g, fill, br, op: -1, cls: "" }; });
  const lead = mk("path", { class: "ld", pathLength: "1", "stroke-dasharray": "1 1" }), tip = mk("circle", { class: "tip", r: "3.5" }); ocrSvg.append(lead, tip);
  const readRows = [...xpanel.querySelectorAll('.xp[data-mode="read"] li')].map(li => ({ li, em: li.querySelector("em"), v: li.querySelector("em").dataset.v, n: -1, cls: "" }));
  const checkRows = [...xpanel.querySelectorAll('.xp[data-mode="check"] li')].map(li => ({ li, cls: "" }));
  const readHead = xpanel.querySelector('.xp[data-mode="read"] .xp-h'), counter = xpanel.querySelector(".xp-h .n");
  const chaps = [...story.querySelectorAll(".chap")];

  /* ---------- layout, recomputed on resize ---------- */
  const L = { mobile: false, W0: null, ww: 1, bookScale: 1, w: 1, h: 1, pan: { x: 0, y: 0, w: 340, h: 300 }, rowY: [[], []] };
  const frustum = (z, camZ = CAMZ) => { const hh = (camZ - z) * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)); return { hh, hw: hh * cam.aspect }; };
  const rectAt = (z, Rg) => { const { hh, hw } = frustum(z); return { x0: -hw + Rg.x0 * 2 * hw, x1: -hw + Rg.x1 * 2 * hw, y0: hh - Rg.y1 * 2 * hh, y1: hh - Rg.y0 * 2 * hh }; };
  const toWorld = (sx, sy, z, out) => { const f = frustum(z); return out.set((sx / L.w * 2 - 1) * f.hw, (1 - sy / L.h * 2) * f.hh, z); };
  const worldH = (px, z) => px / L.h * 2 * frustum(z).hh;
  L.fPos = new THREE.Vector3(); L.fBack = new THREE.Vector3(); L.qF = new THREE.Quaternion();
  L.desk = new THREE.Vector3(); L.qDesk = new THREE.Quaternion(); L.nDesk = new THREE.Vector3(); L.contact = new THREE.Vector3(); L.qTool = new THREE.Quaternion(); L.qMark = new THREE.Quaternion(); L.out = new THREE.Vector3();
  function layout() {
    const w = glwrap.clientWidth, h = glwrap.clientHeight; if (!w || !h) return false;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    L.w = w; L.h = h; L.mobile = cam.aspect < 1.05;
    const REG = L.mobile ? { x0: .06, x1: .94, y0: .14, y1: .56 } : { x0: .42, x1: .84, y0: .17, y1: .85 };
    const TXT = L.mobile ? { x0: -1, x1: 2, y0: .55, y1: 2 } : { x0: -1, x1: .38, y0: .3, y1: .78 };
    const rs = rng(7);
    V.forEach(v => { for (let tries = 0; tries < 40; tries++) {
      const z = lerp(-15, 3, Math.pow(rs(), .85)), fx = -.12 + rs() * 1.24, fy = -.1 + rs() * 1.2, f = frustum(z);
      v.storm.set(-f.hw + fx * 2 * f.hw, f.hh - fy * 2 * f.hh, z);
      if (z > -7 && fx > TXT.x0 && fx < TXT.x1 && fy > TXT.y0 && fy < TXT.y1) continue;
      if (z > -7 && fy < .12) continue;
      if (!L.mobile && z > -8 && fx > .86 && fy > .26 && fy < .74) continue;
      if (z > 1.5 && fx > .2 && fx < .8 && fy > .2 && fy < .8) continue;
      break; }
      const k = 1.3 + rs() * .6; v.enter.set(v.storm.x * k, v.storm.y * k, -38 - rs() * 14); });
    const W0 = L.W0 = rectAt(0, REG);
    const px = (W0.x1 - W0.x0) / COLS, py = (W0.y1 - W0.y0) / ROWS;
    L.ww = Math.min(px * .8, py * .8 / 1.375);
    V.forEach(v => { if (v.feat) return; v.wall.set(W0.x0 + (v.c + .5) * px, W0.y1 - (v.r + .5) * py, 0); v.back.set(v.wall.x * .96, v.wall.y * .96, -6.5); v.hold.set(v.wall.x, v.wall.y, VEILZ + .28); });
    L.fBack.set((W0.x0 + W0.x1) / 2, (W0.y0 + W0.y1) / 2, -6.2);

    /* the followed bill, the reading panel beside it */
    const ZF = 4.2, pan = L.pan, sr = glwrap.getBoundingClientRect();
    xpanel.style.width = ""; let fw, fh, cx, cy;
    if (!L.mobile) {
      const capR = chaps[1].getBoundingClientRect().right - sr.left, limR = w - 84, gap = 40;
      fh = Math.min(h * .56, h - 190); fw = fh / 1.375; pan.w = Math.min(350, Math.max(250, w * .25));
      const space = limR - capR - 44;
      if (fw + gap + pan.w > space) { pan.w = Math.max(250, space - gap - fw); }
      if (fw + gap + pan.w > space) { fw = Math.max(h * .3 / 1.375, space - gap - pan.w); fh = fw * 1.375; }
      const left = capR + 44 + Math.max(0, (space - fw - gap - pan.w) * .4);
      cx = left + fw / 2; cy = (96 + h - 24) / 2;
      xpanel.style.width = pan.w + "px"; pan.h = xpanel.offsetHeight;
      pan.x = left + fw + gap; pan.y = clamp(cy - pan.h / 2, 92, h - pan.h - 24);
    } else {
      fh = Math.min(h * .37, w * .6 * 1.375); fw = fh / 1.375; cx = w / 2; cy = 84 + fh / 2;
      pan.w = Math.min(w - 32, 360); xpanel.style.width = pan.w + "px"; pan.h = xpanel.offsetHeight;
      pan.x = (w - pan.w) / 2; pan.y = cy + fh / 2 + 16;
    }
    xpanel.style.left = pan.x.toFixed(1) + "px"; xpanel.style.top = pan.y.toFixed(1) + "px";
    L.rowY = [readRows.map(r => r.li.offsetTop + r.li.offsetHeight / 2), checkRows.map(r => r.li.offsetTop + r.li.offsetHeight / 2)];
    toWorld(cx, cy, ZF, L.fPos); L.fs = worldH(fh, ZF) / 1.375;
    L.qF.setFromEuler(new THREE.Euler(.03, L.mobile ? 0 : .13, .012));

    /* the reviewer's desk: one voucher at a time, large, tilted back so the stamp reads in 3D */
    const ZD = 5, dh = L.mobile ? Math.min(h * .36, w * .62 * 1.375) : Math.min(h * .6, w * .32 * 1.375);
    const dx = L.mobile ? w / 2 : w * .6, dy = L.mobile ? 84 + dh * .55 : h * .53;
    toWorld(dx, dy, ZD, L.desk); L.dS = worldH(dh, ZD) / 1.375;
    L.qDesk.setFromEuler(new THREE.Euler(-.56, L.mobile ? -.1 : -.18, .05));
    L.nDesk.set(0, 0, 1).applyQuaternion(L.qDesk);
    L.contact.set(0, -.041 * L.dS, 0).applyQuaternion(L.qDesk).add(L.desk);
    L.qMark.copy(L.qDesk).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), .14));
    L.qTool.copy(L.qMark).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2));
    L.ts = .656 * L.dS; L.hov = 1.15 * L.ts;
    L.cxD = new THREE.Vector3(1, 0, 0).applyQuaternion(L.qDesk); L.cyD = new THREE.Vector3(0, 1, 0).applyQuaternion(L.qDesk);
    L.hover = L.contact.clone().addScaledVector(L.nDesk, L.hov);
    L.rest = L.mobile
      ? L.contact.clone().addScaledVector(L.cxD, .5 * L.dS + .2 * L.ts).addScaledVector(L.cyD, .62 * L.dS * 1.375).addScaledVector(L.nDesk, .7 * L.ts)
      : L.contact.clone().addScaledVector(L.cxD, .5 * L.dS + .36 * L.ts).addScaledVector(L.cyD, -.06 * L.dS * 1.375).addScaledVector(L.nDesk, .3 * L.ts);
    { const f = frustum(ZD + 1); L.out.set(f.hw * 1.25, f.hh * 1.3, ZD + 1.5); }

    const VR = rectAt(VEILZ, REG), vx0 = VR.x0 - .6, vx1 = VR.x1 + .6, vy0 = VR.y0 - .45, vy1 = VR.y1 + .45;
    const pos = new Float32Array(K * (M - 1) * 6), us = new Float32Array(K * (M - 1) * 2); let o = 0, u = 0;
    for (let k = 0; k < K; k++) { const y = lerp(vy0, vy1, k / (K - 1)); for (let m = 0; m < M - 1; m++) { const ta = m / (M - 1), tb = (m + 1) / (M - 1);
      pos.set([lerp(vx0, vx1, ta), y, VEILZ, lerp(vx0, vx1, tb), y, VEILZ], o); o += 6; us[u++] = ta; us[u++] = tb; } }
    veil.geometry.dispose(); const vg = new THREE.BufferGeometry(); vg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); vg.setAttribute("aU", new THREE.BufferAttribute(us, 1)); veil.geometry = vg;
    const lw = 2048, lh = Math.round(2048 * (vy1 - vy0) / (vx1 - vx0));
    if (labelMat.map) labelMat.map.dispose(); labelMat.map = ctex(drawLabels(lw, lh, K, RULES)); labelMat.needsUpdate = true;
    labels.position.set((vx0 + vx1) / 2, (vy0 + vy1) / 2, VEILZ + .02); labels.scale.set(vx1 - vx0, vy1 - vy0, 1);
    scanBar.scale.y = (W0.y1 - W0.y0) * 1.12; scanBar.position.set(0, (W0.y0 + W0.y1) / 2, .06);
    const BRz = -.6, B = rectAt(BRz, REG), spreadW = 2 * BW + 2 * OV + .1;
    L.bookScale = Math.min((B.x1 - B.x0) * (L.mobile ? .9 : .82) / spreadW, (B.y1 - B.y0) * .8 / (BD * .88));
    L.bookAt = new THREE.Vector3((B.x0 + B.x1) / 2 + (BW / 2 + OV / 2) * L.bookScale, (B.y0 + B.y1) / 2 - .05, BRz);
    /* how close the camera comes to read the journal, and where the page sits on screen */
    const pageHW = BD * L.bookScale * .93, frac = L.mobile ? .4 : .54;
    L.zoomD = pageHW / frac / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)));
    L.pageSX = L.mobile ? 0 : .3; L.pageSY = L.mobile ? -.3 : .05;
    const sc = sun.shadow.camera, e = 4 * L.bookScale; sc.left = -e; sc.right = e; sc.top = e; sc.bottom = -e; sc.near = 1; sc.far = 30; sc.updateProjectionMatrix();
    return true;
  }

  /* ---------- one frame of the story at progress p ---------- */
  const pP = new THREE.Vector3(), q = new THREE.Quaternion(), qT = new THREE.Quaternion(), sc3 = new THREE.Vector3(), m4 = new THREE.Matrix4(), tv = new THREE.Vector3(), qSpin = new THREE.Quaternion();
  const qFlat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), qTmp = new THREE.Quaternion(), qStack = new THREE.Quaternion(), fM = new THREE.Matrix4(), eul = new THREE.Euler();
  const qSway = new THREE.Quaternion(), xAxis = new THREE.Vector3(1, 0, 0), pageC = new THREE.Vector3(), look = new THREE.Vector3();
  const imps = [];
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let shakeT = -9, ringT = -9, toolOn = false;
  /* the stamp over voucher j: h is its height over the paper (1 up, 0 pressed), k how far it has swung from rest to over the paper */
  const tP = { h: 1, k: 0 };
  const toolAt = (p, v) => { const u = p - v.tc; tP.h = 1; tP.k = 0;
    if (u < -.0075 || u > .0085) return tP;
    if (u < -.0035) { tP.k = ease((u + .0075) / .004); return tP; }
    tP.k = 1;
    if (u < 0) { const d = (u + .0035) / .0035; tP.h = 1 - d * d; return tP; }
    if (u < .0015) { tP.h = 0; return tP; }
    if (u < .0045) { const e = (u - .0015) / .003; tP.h = 1 - (1 - e) * (1 - e); return tP; }
    tP.k = 1 - ease((u - .0045) / .004); return tP; };
  function update(p, A, ck, t) {
    /* book: the vouchers land on it */
    const appear = sm(.585, .615, p);
    book.visible = appear > .002;
    let land = 0; V.forEach(v => { v.k4 = ease(sm(v.a4, v.a4 + .04, p)); land += v.k4; }); land /= NI;
    const Tc = .03 + (BT - .03) * land;
    book.scale.setScalar(L.bookScale * (.93 + .07 * appear));
    book.position.copy(L.bookAt); book.position.y += (1 - appear) * -.4;
    const hold = bump(.752, .80, p);
    const zb = sm(.598, .642, p) * (1 - sm(.70, .74, p));
    book.rotation.set(1.02 + .12 * zb - .1 * hold + pointer.y * .03, -.14 + .06 * zb + pointer.x * .06, 0);
    fade.forEach(m => { m.opacity = appear; m.transparent = m === foilM || appear < .999; });
    groundM.opacity = .16 * appear * sm(.6, .7, p);
    block.scale.y = Tc; block.position.y = Tc / 2;
    spine.scale.y = Tc + BB * 2; spine.position.set(-BW / 2 - .035, Tc / 2, 0);
    const coverAng = Math.PI * (1 - ease(sm(.71, .752, p)) + ease(sm(.79, .835, p)));
    coverPivot.rotation.z = coverAng; coverPivot.position.set(-BW / 2, (Tc + .007) * (1 + Math.cos(coverAng)) / 2, 0);
    const pageAng = Math.PI * ease(sm(.815, .88, p));
    pagePivot.rotation.z = pageAng; pagePivot.position.set(-BW / 2, .002 + (Tc + .001) * (1 + Math.cos(pageAng)) / 2, 0);
    bsInk.position.set(0, Tc + .0016, 0);
    foilM.emissiveIntensity = bump(.752, .79, p) * .85;
    jInkMat.uniforms.uWrite.value = land * 14.6; jInkMat.uniforms.uOpacity.value = appear;
    misMat.uniforms.uReveal.value = sm(.865, .94, p); bsMat.uniforms.uReveal.value = sm(.88, .96, p);
    misMat.uniforms.uOpacity.value = bsMat.uniforms.uOpacity.value = appear;
    misInk.visible = pageAng > .5; bsInk.visible = p > .81;
    book.updateMatrixWorld(true);
    sun.position.copy(book.position).add(tv.set(2.5, 6, 8));

    /* camera: steady while the bill is read, in close while the journal is written, a little shake when a stamp lands */
    const hudOn = sm(.166, .176, p) * (1 - sm(.40, .41, p));
    pointer.x += (pointer.tx - pointer.x) * .05; pointer.y += (pointer.ty - pointer.y) * .05;
    const pk = 1 - .8 * hudOn, push = .55 * bump(.45, .60, p) + 1.1 * sm(.60, .78, p);
    let shx = 0, shy = 0; const sa = t - shakeT; if (sa >= 0 && sa < 1) { const e = Math.exp(-sa * 7.5); shx = Math.sin(sa * 71) * .045 * e; shy = Math.cos(sa * 57) * .035 * e; }
    const zk = ease(sm(.598, .642, p)) * (1 - ease(sm(.688, .724, p)));
    pageC.set(0, Tc, 0).applyMatrix4(book.matrixWorld);
    const cz = lerp(CAMZ - push, pageC.z + L.zoomD, zk), fz = frustum(pageC.z, cz);
    look.set(lerp(0, pageC.x - L.pageSX * fz.hw, zk), lerp(0, pageC.y + L.pageSY * fz.hh, zk), lerp(0, pageC.z, zk));
    const pz = pk * (1 - .6 * zk);
    cam.position.set(look.x + pointer.x * .45 * pz + shx, look.y - pointer.y * .3 * pz + shy, cz); cam.lookAt(look.x + shx * .4, look.y + shy * .4, look.z); cam.updateMatrixWorld();

    /* the reading light on the wall, once the followed bill is read */
    const W0 = L.W0, scanT = sm(.252, .296, p), scanX = lerp(W0.x0 - .9, W0.x1 + .9, scanT), scanOn = sm(.252, .262, p) * (1 - sm(.288, .298, p));
    scanBar.position.x = scanX; scanMat.opacity = scanOn * .9; scanBar.visible = scanOn > .01;
    vMat.uniforms.uScan.value.set(scanX, scanOn);
    const wallDim = 1 - .55 * sm(.13, .17, p) * (1 - sm(.246, .262, p)) - .28 * sm(.30, .316, p) * (1 - sm(.40, .43, p));

    /* the veil */
    const veilOn = sm(.29, .32, p) * (1 - sm(.585, .615, p));
    veilMat.uniforms.uOn.value = veilOn; labelMat.opacity = veilOn * .6; veil.visible = labels.visible = veilOn > .005;
    imps.length = 0;

    const pageW = (BW - .1) * L.bookScale;
    qStack.copy(book.quaternion);
    let anyVisible = false, deskJ = -1, deskH = 1, deskK = 0;
    V.forEach((v, i) => {
      /* arriving out of the dark, then drifting */
      const f = v.ph;
      pP.set(v.storm.x + Math.sin(ck * .21 + f[0]) * .32, v.storm.y + Math.sin(ck * .17 + f[1]) * .42, v.storm.z + Math.sin(ck * .13 + f[2]) * .3);
      const kA = eout(clamp((A - v.d0) / .55));
      pP.lerp(v.enter, 1 - kA);
      qSpin.setFromAxisAngle(v.axis, ck * v.spin + (1 - kA) * 2.2); q.copy(v.qs).multiply(qSpin);
      let s = v.ss, bend = 1, ampA = 0, ampB = 0, sig = 0, slam = 1, flash = 0, beam = -1, dim = 1;
      if (v.feat) {
        /* the followed bill comes forward to be read, then checked */
        const eF = ease(sm(.122, .166, p)), eB = ease(sm(.405, .445, p));
        pP.lerp(L.fPos, eF); pP.z += Math.sin(Math.PI * eF) * .8; q.slerp(L.qF, eF); s = lerp(s, L.fs, eF); bend = lerp(bend, 0, eF);
        if (eF > .999 && eB < .001) pP.y += Math.sin(t * 1.1) * .01 * L.fs;
        pP.lerp(L.fBack, eB); q.slerp(v.qw, eB); s = lerp(s, L.ww, eB); bend = lerp(bend, .2, eB);
        imps.push([L.fBack.x, L.fBack.y, .9 * Math.exp(-Math.pow((p - .428) / .012, 2)), (p - .428) / .02]);
        ampA = sm(.247, .255, p); ampB = sm(.391, .397, p);
        if (p > B0 - .002 && p < B1 + .004) beam = beamUV(p);
      } else {
        /* gather into the wall */
        const e1 = ease(sm(v.a1, v.a1 + .06, p));
        pP.lerp(v.wall, e1); pP.z += Math.sin(Math.PI * e1) * 1.5; q.slerp(v.qw, e1); s = lerp(s, L.ww, e1); bend = 1 - .78 * e1;
        if (e1 > .999) pP.y += Math.sin(t * 1.3 + f[0]) * .012;
        dim = lerp(1, wallDim, e1);
        ampA = clamp((scanX - v.wall.x) / .45) * (p > .25 ? 1 : 0);
        if (e1 > .9) flash = Math.exp(-Math.pow((scanX - v.wall.x) / .32, 2)) * scanOn;
        /* through the veil */
        const e2 = ease(sm(v.a2, v.a2 + .045, p));
        if (!v.amber) {
          pP.lerp(v.back, e2);
          const pc = v.a2 + .0225; imps.push([v.wall.x, v.wall.y, Math.exp(-Math.pow((p - pc) / .013, 2)), (p - pc) / .02]);
          ampB = sm(pc, pc + .02, p);
        } else {
          /* held at the veil until a person picks it up */
          pP.lerp(v.hold, e2);
          if (e2 > .98 && p < v.s0) pP.x += Math.sin(t * 26 + i) * .006;
          const pcH = v.a2 + .04; imps.push([v.wall.x, v.wall.y, .6 * Math.exp(-Math.pow((p - pcH) / .012, 2)), (p - pcH) / .02]);
          const ePick = ease(sm(v.s0, v.s0 + .008, p)), ePlace = ease(sm(v.pl, v.pl + .008, p));
          if (ePick > 0) {
            pP.lerp(L.desk, ePick); pP.addScaledVector(L.nDesk, Math.sin(Math.PI * ePick) * .9); q.slerp(L.qDesk, ePick); s = lerp(s, L.dS, ePick); bend = lerp(bend, 0, ePick); dim = lerp(dim, 1, ePick);
            const tp = toolAt(p, v); if (tp.k > 0) { deskJ = v.aj; deskH = tp.h; deskK = tp.k; }
            if (ePick > .99 && ePlace < .01 && tp.h < .3) pP.addScaledVector(L.nDesk, -.085 * L.dS * (1 - tp.h / .3));
          }
          sig = clamp((p - v.sg) / .0065);
          ampB = sm(v.tc, v.tc + .0006, p);
          const now = p >= v.tc; if (now && !v.stamped && ePlace < .01) { shakeT = t; ringT = t; } v.stamped = now;
          if (ePlace > 0) {
            pP.lerp(v.back, ePlace); q.slerp(v.qw, ePlace); s = lerp(s, L.ww, ePlace); bend = lerp(bend, .22, ePlace);
            const pcR = v.pl + .005; imps.push([v.wall.x, v.wall.y, .8 * Math.exp(-Math.pow((p - pcR) / .012, 2)), (p - pcR) / .02]);
          }
        }
      }
      /* into the book */
      const e4 = v.k4;
      if (e4 > 0) {
        tv.set(v.sx, .03 + (BT - .03) * (v.rank + 1) / NI + .006, v.sz).applyMatrix4(book.matrixWorld);
        qTmp.copy(qStack).multiply(qFlat).multiply(qT.setFromEuler(eul.set(0, 0, v.rz)));
        pP.lerp(tv, e4); pP.z += Math.sin(Math.PI * e4) * 1.1; pP.y += Math.sin(Math.PI * e4) * .5;
        q.slerp(qTmp, e4); s = lerp(s, pageW, e4); bend *= 1 - e4; dim = lerp(dim, 1, e4);
      }
      const alpha = 1 - sm(.9, 1, e4);
      if (alpha > 0) anyVisible = true;
      state[i * 4] = ampA; state[i * 4 + 1] = ampB; state[i * 4 + 2] = sig; state[i * 4 + 3] = alpha;
      fx[i * 4] = slam; fx[i * 4 + 1] = flash; fx[i * 4 + 2] = beam; fx[i * 4 + 3] = dim;
      bendA[i] = bend;
      sc3.set(s, s, s); m4.compose(pP, q, sc3); papers.setMatrixAt(i, m4);
      if (v.feat) fM.copy(m4);
    });
    papers.visible = anyVisible;
    papers.instanceMatrix.needsUpdate = true; aState.needsUpdate = true; aFx.needsUpdate = true; aBend.needsUpdate = true;
    imps.sort((a, b) => b[2] - a[2]);
    veilMat.uniforms.uImp.value.forEach((vec, k) => { const im = imps[k]; if (im && im[2] > .01) vec.set(im[0], im[1], im[2], im[3]); else vec.set(0, 0, 0, 0); });
    veilMat.uniforms.uTime.value = t; vMat.uniforms.uTime.value = t;

    /* the rubber stamp: in from the corner, down on each voucher in turn, out again */
    const tIn = eout(clamp((p - (S0 - .004)) / .014)), tOut = clamp((p - (TCL + .0095)) / .016), tVis = tIn > 0 && tOut < 1;
    tool.visible = key.visible = tVis; blob.visible = tVis && deskJ >= 0 && deskK > .99 && deskH < 1;
    toolOn = tVis;
    if (tVis) {
      const h = deskJ >= 0 ? deskH : 1, kk = deskJ >= 0 ? deskK : 0;
      const dipNow = h < .3 ? .085 * L.dS * (1 - h / .3) : 0, idle = 1 - kk;
      tv.copy(L.rest).lerp(L.hover, kk).addScaledVector(L.nDesk, kk * (-dipNow - (1 - h) * L.hov) + idle * Math.sin(t * 2.1) * .05 * L.ts);
      const outK = tOut * tOut; tool.position.copy(tv).lerp(L.out, 1 - tIn).lerp(L.out, outK);
      qSway.setFromAxisAngle(xAxis, -(.16 * h * kk + idle * (.22 + Math.sin(t * 1.7) * .05)));
      tool.quaternion.copy(L.qTool).multiply(qSway);
      tool.scale.setScalar(L.ts);
      if (blob.visible) { blob.position.copy(L.contact).addScaledVector(L.nDesk, .006 - dipNow); blob.quaternion.copy(L.qMark); const bs = L.ts * (1.25 + 1.1 * h); blob.scale.set(bs, bs * .62, 1); blobM.opacity = .55 * (1 - h); }
    }
    const ra = t - ringT; ring.visible = ra >= 0 && ra < .6 && p > TC0 - .01 && p < TCL + .02;
    if (ring.visible) { ring.position.copy(L.contact).addScaledVector(L.nDesk, .01); ring.quaternion.copy(L.qMark); ring.scale.setScalar(L.ts * (1.0 + ra * 2.6)); ringM.opacity = .9 * Math.pow(1 - ra / .6, 2); }

    /* the dark turns to paper as the books are kept */
    const paper = ease(sm(.71, .758, p));
    tv.copy(book.position).project(cam); L.burst = [(tv.x + 1) / 2, (1 - tv.y) / 2];
    hud(p, hudOn);
    return paper;
  }

  /* ---------- the OCR boxes and the reading panel, kept on the 3D bill ---------- */
  const pr = new THREE.Vector3(), cs = [[0, 0], [0, 0], [0, 0], [0, 0]];
  const proj = (x, y, out) => { pr.set(x, y, 0).applyMatrix4(fM).project(cam); out[0] = (pr.x + 1) / 2 * L.w; out[1] = (1 - pr.y) / 2 * L.h; };
  const corners = f => { const x0 = f[0] / 512 - .5, x1 = f[2] / 512 - .5, y0 = (.5 - f[1] / 704) * 1.375, y1 = (.5 - f[3] / 704) * 1.375;
    proj(x0, y0, cs[0]); proj(x1, y0, cs[1]); proj(x1, y1, cs[2]); proj(x0, y1, cs[3]); return cs; };
  const n1 = x => x.toFixed(1);
  let hudShown = false, lastMode = "", lastCount = -1, lastHead = null;
  function hud(p, on) {
    const show = on > .002;
    if (!show) { if (hudShown) { xpanel.style.opacity = "0"; xpanel.style.visibility = "hidden"; ocrSvg.style.visibility = "hidden"; hudShown = false; } story.classList.toggle("xpon", toolOn && !L.mobile); return; }
    if (!hudShown) { xpanel.style.visibility = "visible"; ocrSvg.style.visibility = "visible"; hudShown = true; }
    xpanel.style.opacity = on.toFixed(3); xpanel.style.transform = `translate3d(${n1((1 - on) * 18)}px,0,0)`;
    const mode = p < .30 ? "read" : "check";
    if (mode !== lastMode) { xpanel.dataset.mode = mode; lastMode = mode; }
    let curField = -1, leadK = 0, leadRow = -1, hits = null;
    if (mode === "read") {
      readRows.forEach((r, k) => {
        const T = FT[k], next = k < FT.length - 1 ? FT[k + 1].top : .262;
        const typed = Math.round(r.v.length * clamp((p - T.bot) / .0065));
        if (typed !== r.n) { r.em.textContent = r.v.slice(0, typed); r.n = typed; }
        const cls = (p >= T.top ? "on" : "") + (p >= T.top && p < next ? " cur" : "") + (typed >= r.v.length ? " ok" : "");
        if (cls !== r.cls) { r.li.className = cls; r.cls = cls; }
        if (p >= T.top && p < next) { curField = k; leadRow = k; leadK = clamp((p - T.bot + .001) / .005); }
      });
      const head = p >= .25; if (head !== lastHead) { readHead.classList.toggle("on", head); lastHead = head; }
    } else {
      let n = 0;
      checkRows.forEach((r, i) => {
        const t0 = RT[i] - .006, next = i < RT.length - 1 ? RT[i + 1] - .006 : .40;
        if (p >= RT[i]) n++;
        const cls = (p >= t0 ? "on" : "") + (p >= t0 && p < next ? " cur" : "") + (p >= RT[i] ? " ok" : "");
        if (cls !== r.cls) { r.li.className = cls; r.cls = cls; }
        if (p >= t0 && p < next) { hits = RULE_FIELDS[i]; leadRow = i; leadK = clamp((p - t0) / .004); }
      });
      if (n !== lastCount) { counter.textContent = `${n} of 6`; lastCount = n; }
    }
    /* boxes over the fields the reader has found */
    let lx = 0, ly = 0;
    FIELDS.forEach((f, k) => {
      const b = fb[k], T = FT[k];
      const found = clamp((p - T.top) / (T.bot - T.top + .002));
      const isHit = !!(hits && hits.includes(k)), isCur = k === curField;
      const op = mode === "read" ? found : (isHit ? 1 : .4);
      if (Math.abs(op - b.op) > .004) { b.g.style.opacity = op.toFixed(3); b.op = op; }
      const cls = "fb" + (isCur ? " cur" : "") + (isHit ? " hit" : "");
      if (cls !== b.cls) { b.g.setAttribute("class", cls); b.cls = cls; }
      if (op <= 0) return;
      const c = corners(f);
      b.fill.setAttribute("points", c.map(pt => n1(pt[0]) + "," + n1(pt[1])).join(" "));
      let d = "";
      for (let j = 0; j < 4; j++) { const a = c[j], pv = c[(j + 3) % 4], nx = c[(j + 1) % 4];
        const lp = Math.min(10, Math.hypot(pv[0] - a[0], pv[1] - a[1]) * .3) / Math.max(1, Math.hypot(pv[0] - a[0], pv[1] - a[1]));
        const ln = Math.min(10, Math.hypot(nx[0] - a[0], nx[1] - a[1]) * .3) / Math.max(1, Math.hypot(nx[0] - a[0], nx[1] - a[1]));
        d += `M${n1(a[0] + (pv[0] - a[0]) * lp)} ${n1(a[1] + (pv[1] - a[1]) * lp)}L${n1(a[0])} ${n1(a[1])}L${n1(a[0] + (nx[0] - a[0]) * ln)} ${n1(a[1] + (nx[1] - a[1]) * ln)}`; }
      b.br.setAttribute("d", d);
      const lk = mode === "read" ? (k === curField) : (hits && hits[0] === k);
      if (lk) { lx = Math.max(c[1][0], c[2][0]); ly = (c[1][1] + c[2][1]) / 2; }
    });
    /* a leader from the field to its line in the panel (not on phones: the panel sits below the bill) */
    if (!L.mobile && leadRow >= 0 && leadK > 0) {
      const ry = L.pan.y + L.rowY[mode === "read" ? 0 : 1][leadRow], rx = L.pan.x - 3, dx = Math.max(24, (rx - lx) * .5);
      lead.setAttribute("d", `M${n1(lx + 2)} ${n1(ly)}C${n1(lx + dx)} ${n1(ly)},${n1(rx - dx)} ${n1(ry)},${n1(rx)} ${n1(ry)}`);
      lead.style.strokeDashoffset = (1 - leadK).toFixed(3); lead.style.opacity = ".9";
      tip.setAttribute("cx", n1(lx + 2)); tip.setAttribute("cy", n1(ly)); tip.style.opacity = "1";
    } else { lead.style.opacity = "0"; tip.style.opacity = "0"; }
    story.classList.toggle("xpon", !L.mobile && on > .05);
  }

  /* ---------- page furniture driven by the story ---------- */
  const railBtns = [...story.querySelectorAll(".rail [data-go]")], pbar = story.querySelector(".pbar");
  const paperfx = story.querySelector(".paperfx"), scrim = story.querySelector(".scrim");
  const STARTS = [0, .10, .30, .45, .60, .775], JUMP = [.04, .228, .392, .49, .668, .97];
  let curChap = -2, lastPaper = -1;
  function ui(p, pe, paper) {
    let c = 0; STARTS.forEach((s, i) => { if (p >= s) c = i; });
    if (pe < .55) c = -1;
    if (c !== curChap) { curChap = c; chaps.forEach((el, i) => el.classList.toggle("on", i === c)); railBtns.forEach((b, i) => { if (i === c) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); }); }
    if (pbar) pbar.style.setProperty("--p", p.toFixed(4));
    story.dataset.c = String(Math.max(0, c));
    story.classList.toggle("swap", p > .708 && p < .752);
    if (Math.abs(paper - lastPaper) > .001) { lastPaper = paper;
      const w = glwrap.clientWidth, h = glwrap.clientHeight, bx = (L.burst ? L.burst[0] : .7) * w, by = (L.burst ? L.burst[1] : .5) * h;
      const rMax = Math.hypot(Math.max(bx, w - bx), Math.max(by, h - by)) * 1.02;
      if (paperfx) { paperfx.style.clipPath = `circle(${(paper * rMax).toFixed(1)}px at ${bx.toFixed(1)}px ${by.toFixed(1)}px)`; paperfx.style.visibility = paper > .001 ? "visible" : "hidden"; }
      if (scrim) scrim.style.opacity = String(1 - paper);
      const lit = paper > .8;
      story.style.setProperty("--sfg", lit ? COL.navy : COL.paper); story.style.setProperty("--sacc", lit ? "#11805C" : COL.mint);
      if (window.FV_paper !== lit) { window.FV_paper = lit; if (window.FV_hdr) window.FV_hdr(); } }
  }
  const pinTop = () => pin.getBoundingClientRect().top + scrollY, span = () => Math.max(1, pin.offsetHeight - innerHeight);
  const go = y => { if (window.FV_scrollTo) window.FV_scrollTo(y); else scrollTo({ top: y, behavior: "smooth" }); };
  railBtns.forEach((b, i) => b.addEventListener("click", () => go(pinTop() + JUMP[i] * span() + 2)));
  const skip = story.querySelector("[data-skip]"); if (skip) skip.addEventListener("click", () => go(pinTop() + pin.offsetHeight + 1));

  /* ---------- running ---------- */
  layout();
  if (STATIC) {
    const draw = () => { if (!layout()) return; update(1, 1, 0, 0); renderer.render(scene, cam); };
    draw(); new ResizeObserver(draw).observe(glwrap); window.FV_storyReady = true; return;
  }
  let P = 0, PE = 0, ck = 0, T = 0, last = performance.now(), raf = 0, running = false;
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; pointer.tx = e.clientX / innerWidth - .5; pointer.ty = e.clientY / innerHeight - .5; }, { passive: true });
  function frame(now) {
    if (!glwrap.isConnected) { running = false; cancelAnimationFrame(raf); try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) {} return; }
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    const top = pin.getBoundingClientRect().top;
    const target = clamp(-top / span()), tE = clamp(1 - top / innerHeight);
    const k = 1 - Math.exp(-dt * 7);
    if (window.FV_snap) { P = target; PE = tE; } else { P += (target - P) * k; PE += (tE - PE) * k; if (Math.abs(target - P) < 1e-4) P = target; if (Math.abs(tE - PE) < 1e-4) PE = tE; }
    const A = .65 * sm(.1, 1, PE) + .35 * clamp(P / .05);
    ck += dt * (1 + 2.5 * A); T += dt;
    const paper = update(P, A, ck, T);
    renderer.render(scene, cam); ui(P, PE, paper);
    if (running) raf = requestAnimationFrame(frame);
  }
  new IntersectionObserver(es => { const vis = es[0].isIntersecting;
    if (vis && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); } else if (!vis && running) { running = false; cancelAnimationFrame(raf); } }, { threshold: 0, rootMargin: "0px 0px 15% 0px" }).observe(pin);
  new ResizeObserver(() => { layout(); if (!running) { const A = .65 * sm(.1, 1, PE) + .35 * clamp(P / .05); const paper = update(P, A, ck, T); renderer.render(scene, cam); } }).observe(glwrap);
  frame(performance.now());
  window.FV_storyReady = true;
}

}
