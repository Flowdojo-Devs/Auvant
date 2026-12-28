"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const W = 640;
const H = 1354;
let S = 2; // texture pixels per drawing unit; set to fit the GPU in screenTextures
let dashImage = null; // the supplied dashboard.svg, once decoded

/** Common frame of every phone screen: background, app header and the input bar. Returns the 2d context. */
function frame(pill, input = true, header = true) {
  const cv = document.createElement("canvas");
  cv.width = W * S;
  cv.height = H * S;
  const c = cv.getContext("2d");
  c.scale(S, S);
  c.sans = getComputedStyle(document.body).fontFamily;
  c.fillStyle = "#f4f2ea";
  c.fillRect(0, 0, W, H);
  c.textBaseline = "middle";
  if (header) {
  c.fillStyle = "#203433"; c.beginPath(); c.arc(70, 168, 18, 0, 7); c.fill();
  c.fillStyle = "#17201d"; c.font = `600 32px ${c.sans}`; c.fillText("Auvant AI", 102, 169);
  c.fillStyle = "#e4f1dd"; rr(c, W - 196, 148, 152, 42, 21); c.fill();
  c.fillStyle = "#3f7a47"; c.font = `600 25px ${c.sans}`; c.textAlign = "center"; c.fillText(pill, W - 120, 170); c.textAlign = "left";
  }
  if (input) {
    c.fillStyle = "#fff"; rr(c, 36, H - 190, W - 72, 92, 46); c.fill();
    c.fillStyle = "#8d968f"; c.font = `500 29px ${c.sans}`; c.fillText("Ask Auvant anything…", 76, H - 144);
  }
  c.cv = cv;
  return c;
}
const bubble = (c, y, h, fill, color, lines, right = false) => {
  const x = right ? 120 : 36;
  c.fillStyle = fill; rr(c, x, y, W - 156 + (right ? 0 : 84), h, 34); c.fill();
  c.fillStyle = color; c.font = `600 29px ${c.sans}`;
  lines.forEach((l, i) => c.fillText(l, x + 30, y + h / 2 + (i - (lines.length - 1) / 2) * 40));
};
const chips = (c, y) => [["ERP", 44], ["TREASURY", 130], ["BANKS", 300]].forEach(([label, x]) => {
  c.font = `600 22px ${c.sans}`;
  const w = c.measureText(label).width + 36;
  c.fillStyle = "#e4f1dd"; rr(c, x, y, w, 42, 8); c.fill();
  c.fillStyle = "#3f7a47"; c.fillText(label, x + 18, y + 22);
});

// 1 hero: the question is being worked on
function drawAsk() {
  const c = frame("Live");
  bubble(c, 240, 130, "#203433", "#fff", ["Can we refinance the", "2027 notes?"], true);
  bubble(c, 400, 130, "#ffffff", "#4a554f", ["Running three scenarios on", "your live model…"]);
  [0, 1, 2].forEach((i) => { c.fillStyle = i === 2 ? "#65a358" : "#9bb895"; c.beginPath(); c.arc(70 + i * 30, 580, 9, 0, 7); c.fill(); });
  return c.cv;
}

// 2 ask section: the answer, in plain English
function drawAnswer() {
  const c = frame("Answer");
  bubble(c, 236, 78, "#111", "#fff", ["What if rates rise 100 bps?"], true);
  c.font = `500 29px ${c.sans}`;
  const seg = (parts, x, y) => parts.forEach(([text, color]) => { c.fillStyle = color; c.fillText(text, x, y); x += c.measureText(text).width; });
  seg([["Headroom falls to ", "#5a665f"], ["1.45x", "#f97316"], [", below the 1.5x", "#5a665f"]], 44, 372);
  seg([["floor. Refinancing the 2027 notes", "#5a665f"]], 44, 414);
  seg([["lifts it to ", "#5a665f"], ["2.05x", "#2f7a3f"], [".", "#5a665f"]], 44, 456);
  c.strokeStyle = "#e2e2dc"; c.lineWidth = 2; rr(c, 36, 506, W - 72, 232, 30); c.stroke();
  [["Base", "1.80x", 0.5, "#d3d3cc"], ["Rates +100", "1.45x", 0.36, "#f97316"], ["Refinance", "2.05x", 0.8, "#65a358"]].forEach(([n, v, w, col], i) => {
    const y = 566 + i * 66;
    c.fillStyle = "#17201d"; c.font = `500 27px ${c.sans}`; c.fillText(n, 66, y);
    c.fillStyle = "#ecece6"; rr(c, 260, y - 7, 230, 14, 7); c.fill();
    c.fillStyle = col; rr(c, 260, y - 7, 230 * w, 14, 7); c.fill();
    c.fillStyle = "#17201d"; c.textAlign = "right"; c.fillText(v, W - 66, y); c.textAlign = "left";
  });
  chips(c, 790);
  return c.cv;
}

// 3 features: why the answer can be trusted
function drawTrust() {
  const c = frame("Trusted");
  c.fillStyle = "#17201d"; c.font = `600 40px ${c.sans}`; c.fillText("Why you can sign it", 44, 276);
  [["Every figure sourced", "ERP · trial balance, today 06:00"], ["Partner-reviewed", "Checked by your senior partner"], ["Live on your data", "Treasury and banks, read-only"], ["Private by design", "Never used to train models"], ["Scenario-aware", "Base, stress and refinance"]].forEach(([title, sub], i) => {
    const y = 330 + i * 160;
    c.fillStyle = "#fff"; rr(c, 36, y, W - 72, 130, 30); c.fill();
    c.fillStyle = "#65a358"; c.beginPath(); c.arc(92, y + 65, 26, 0, 7); c.fill();
    c.strokeStyle = "#fff"; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.moveTo(80, y + 66); c.lineTo(90, y + 77); c.lineTo(106, y + 54); c.stroke();
    c.fillStyle = "#17201d"; c.font = `600 29px ${c.sans}`; c.fillText(title, 142, y + 50);
    c.fillStyle = "#6b766f"; c.font = `600 25px ${c.sans}`; c.fillText(sub, 142, y + 88);
  });
  return c.cv;
}

// 4 dashboard: the supplied dashboard.svg. The phone is turned landscape in the last scene, so the picture is drawn
// sideways into the portrait canvas (the phone's rotation turns it upright). The SVG is vector, so it stays sharp at any scale.
function drawDash() {
  const c = frame(null, false, false);
  if (!dashImage) return c.cv;
  c.save();
  c.translate(W, 0);
  c.rotate(Math.PI / 2);
  const L = H; // landscape width in drawing units
  const left = 128; // keep clear of the island side
  const right = 36;
  const maxW = L - left - right;
  const maxH = W - 72;
  const k = Math.min(maxW / dashImage.naturalWidth, maxH / dashImage.naturalHeight);
  const w = dashImage.naturalWidth * k;
  const h = dashImage.naturalHeight * k;
  c.drawImage(dashImage, left + (maxW - w) / 2, (W - h) / 2, w, h);
  c.restore();
  return c.cv;
}


/** Apple logo for the back: pale and glossy against the frosted glass, as on the real phone. Transparent square texture. */
function logoTexture() {
  const cv = document.createElement("canvas");
  cv.width = 512;
  cv.height = 512;
  const c = cv.getContext("2d");
  const g = c.createLinearGradient(96, 96, 416, 416);
  g.addColorStop(0, "#e6e9ec"); g.addColorStop(1, "#c3c8ce");
  c.fillStyle = g;
  c.translate(96, 96);
  c.scale(13.3, 13.3);
  c.fill(new Path2D("M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"));
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

/**
 * One texture per screen (each 2x, so at most 1280 x 2708: fine for every GPU). The phone's OLED material blends two of them with a
 * vertical offset, which is what makes a screen change read as a scroll.
 */
function screenTextures(renderer) {
  S = 2;
  const maps = [drawAsk(), drawAnswer(), drawTrust(), drawDash()].map((cv) => {
    const map = new THREE.CanvasTexture(cv);
    map.colorSpace = THREE.SRGBColorSpace;
    map.flipY = false; // the model's screen UVs follow the glTF convention
    map.anisotropy = renderer.capabilities.getMaxAnisotropy();
    map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
    return map;
  });
  return { maps };
}

/** The screen material: shows screen A scrolled up by `uScroll` with screen B coming in under it, sampled a little sharper than plain mipmapping. */
function screenMaterial(tex) {
  const uniforms = { uMapB: { value: tex.maps[1] }, uScroll: { value: 0 }, uBias: { value: -0.9 } };
  const m = new THREE.MeshBasicMaterial({ map: tex.maps[0], toneMapped: false, side: THREE.DoubleSide });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D uMapB;\nuniform float uScroll;\nuniform float uBias;")
      .replace(
        "#include <map_fragment>",
        `#ifdef USE_MAP
          vec2 uvA = vec2(1.0 - vMapUv.x, vMapUv.y + uScroll);
          vec2 uvB = vec2(1.0 - vMapUv.x, vMapUv.y + uScroll - 1.0);
          vec4 sA = texture2D(map, vec2(uvA.x, clamp(uvA.y, 0.0, 1.0)), uBias);
          vec4 sB = texture2D(uMapB, vec2(uvB.x, clamp(uvB.y, 0.0, 1.0)), uBias);
          diffuseColor *= (uvA.y <= 1.0 ? sA : sB);
        #endif`,
      );
  };
  m.userData.uniforms = uniforms;
  return m;
}

// the phone's pose in each scene: hero, ask, features (front again after a full flip on the way), dashboard
const POSES = [
  { ry: -20, rx: 6, rz: 5 },
  { ry: 16, rx: 3, rz: -3 },
  { ry: 360, rx: 0, rz: 0 },
  { ry: 360, rx: 0, rz: -90 },
];
const ease = (f) => f * f * (3 - 2 * f);
const smooth = (a, b, v) => ease(Math.min(1, Math.max(0, (v - a) / (b - a))));
const lerp = (a, b, t) => a + (b - a) * t;

/**
 * The real 3D phone, an iPhone 17 Pro (public/models/iphone-17-pro.glb) on one fixed canvas. It has no timeline: every frame it measures the
 * `[data-slot]` placeholders in the page and travels between them as they pass the middle of the screen, so the sections
 * keep their natural height. The last slot is landscape (`data-landscape`): the phone turns on its side there, with the dashboard on its screen, and stops.
 */
export default function PhoneCanvas({ rootRef }) {
  const canvasRef = useRef(null);
  const [wide, setWide] = useState(false); // 3D only from 75rem up; narrower screens get StaticPhone pictures

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 75rem)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!wide) return;
    const root = rootRef.current;
    const canvas = canvasRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.42; // soft fill only: the shape comes from the key light, so there are real shadows
    // key light from the top right; it follows the phone so the shadows always cover it
    const KEY_OFFSET = new THREE.Vector3(520, 640, 560);
    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -700; key.shadow.camera.right = 700; key.shadow.camera.top = 900; key.shadow.camera.bottom = -900;
    key.shadow.camera.near = 100; key.shadow.camera.far = 3000;
    key.shadow.bias = -0.0004; key.shadow.normalBias = 1;
    key.shadow.radius = 4;
    scene.add(key, key.target);
    const rear = new THREE.DirectionalLight(0xffffff, 0.9); // the same top-right light, seen from behind, for the back of the phone while it flips
    rear.position.set(400, 500, -600);
    scene.add(rear);

    const camera = new THREE.PerspectiveCamera(22, 1, 10, 6000);
    const pivot = new THREE.Group();
    scene.add(pivot);

    const slots = [...root.querySelectorAll("[data-slot]")];
    let model = null;
    let screen = null;
    let tex = null;
    let island = null;
    let size = null;
    let visible = false;
    let drawn = false;
    let raf = 0;
    let lastMask = "";
    let vw = 1;
    let vh = 1;

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      renderer.setSize(vw, vh, false);
      camera.aspect = vw / vh;
      camera.position.z = vh / 2 / Math.tan((camera.fov * Math.PI) / 360);
      camera.far = camera.position.z * 3;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const dashReady = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => { dashImage = img; resolve(); };
      img.onerror = () => resolve();
      img.src = "/images/ai/dashboard.svg";
    });
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    Promise.all([loader.loadAsync("/models/iphone-17-pro.glb"), dashReady]).then(([gltf]) => {
      model = gltf.scene;
      model.rotation.y = Math.PI; // this model's screen faces -z
      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      size = box.getSize(new THREE.Vector3());
      model.position.sub(box.getCenter(new THREE.Vector3()));
      pivot.add(model);
      pivot.updateMatrixWorld(true);
      tex = screenTextures(renderer);
      let oled = null;
      let frosted = null;
      let oledOff = null;
      model.traverse((o) => {
        if (!o.isMesh) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        o.castShadow = true;
        o.receiveShadow = true;
        mats.forEach((m) => {
          m.normalMap = null; m.bumpMap = null; m.clearcoatNormalMap = null; // the model's grain lives in these maps; smooth body instead
          if (m.name === "Anodized_aluminum" || m.name === "Frosted_glass") { m.roughnessMap = null; m.metalnessMap = null; m.roughness = 0.42; m.needsUpdate = true; }
          if (m.transmission) m.transmission = 0; // no extra render pass; the lens still reads as glass
          if (m.name === "OLED") oled = o;
          if (m.name === "Frosted_glass") frosted = o;
          if (m.name === "OLED_off") { oledOff = o; m.polygonOffset = true; m.polygonOffsetFactor = -4; m.polygonOffsetUnits = -4; } // the real Dynamic Island
          if (m.name === "Glass") { o.castShadow = false; o.receiveShadow = false; m.transparent = true; m.opacity = 1; m.blending = THREE.AdditiveBlending; m.depthWrite = false; m.envMapIntensity = 0.4; } // cover glass: adds reflections only, never darkens the screen
        });
      });
      screen = oled;
      oledOff.material = new THREE.MeshBasicMaterial({ color: 0x000000, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, side: THREE.DoubleSide }); // flat black island
      screen.material = screenMaterial(tex);
      // Apple logo on the frosted back panel (this model has none)
      const fb = new THREE.Box3().setFromObject(frosted);
      const lw = (fb.max.x - fb.min.x) * 0.3;
      const logo = new THREE.Mesh(
        new THREE.PlaneGeometry(lw, lw),
        new THREE.MeshStandardMaterial({ map: logoTexture(), transparent: true, roughness: 0.15, metalness: 0.1, depthWrite: false }),
      );
      logo.rotation.y = Math.PI;
      logo.position.set((fb.max.x + fb.min.x) / 2, (fb.max.y + fb.min.y) / 2 + (fb.max.y - fb.min.y) * 0.08, fb.min.z - size.z * 0.004);
      logo.renderOrder = 1;
      pivot.add(logo);
      // the model's own Dynamic Island, wrapped so it can widen around its centre
      const ib = new THREE.Box3().setFromObject(oledOff);
      const grp = new THREE.Group();
      grp.position.copy(ib.getCenter(new THREE.Vector3()));
      pivot.add(grp);
      grp.updateMatrixWorld(true);
      grp.attach(oledOff);
      island = grp;
    });

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "200px" });
    io.observe(root);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!model || !visible) return;
      const n = slots.length;
      const R = slots.map((el) => el.getBoundingClientRect());
      const cy = R.map((r) => r.top + r.height / 2);
      const d = cy.map((v) => v - vh / 2);
      let i = 0;
      for (let k = 0; k < n; k++) if (d[k] <= 0) i = k;
      const last = i >= n - 1;
      const j = last ? n - 1 : i + 1;
      const f = last ? 1 : Math.min(1, Math.max(0, -d[i] / (d[j] - d[i])));
      const e = smooth(0.14, 0.86, f); // dwell a little at each scene before moving on
      const A = R[i];
      const B = R[j];
      const x = lerp(A.left + A.width / 2, B.left + B.width / 2, e);
      const y = lerp(cy[i], cy[j], e);
      const len = (r, el) => (el.hasAttribute("data-landscape") ? r.width : r.height);
      const h = lerp(len(A, slots[i]), len(B, slots[j]), e);
      const pa = POSES[i];
      const pb = POSES[j];

      const alpha = 1;
      // while the phone rests in the hero its lower part fades into the page (a mask on the canvas, so the shadow fades too)
      const fade = !last && i === 0 ? 1 - e : 0;
      const mask = fade > 0.001
        ? `linear-gradient(#000 ${y}px, rgba(0,0,0,${(1 - fade).toFixed(3)}) ${y + h * 0.47}px)`
        : "none";
      if (mask !== lastMask) { canvas.style.maskImage = mask; canvas.style.webkitMaskImage = mask; lastMask = mask; }

      pivot.visible = alpha > 0.01;
      if (!pivot.visible) {
        if (drawn) { renderer.clear(); drawn = false; }
        return;
      }
      drawn = true;
      pivot.scale.setScalar(h / size.y);
      pivot.position.set(x - vw / 2, -(y - vh / 2), 0);
      key.target.position.copy(pivot.position);
      key.position.copy(pivot.position).add(KEY_OFFSET);
      const rad = Math.PI / 180;
      pivot.rotation.order = "ZXY";
      pivot.rotation.set(-lerp(pa.rx, pb.rx, e) * rad, lerp(pa.ry, pb.ry, e) * rad, -lerp(pa.rz, pb.rz, e) * rad);
      // each section has its own screen: changing screen scrolls the content up, like content scrolled on a real phone
      const s = last ? n - 1 : i + e;
      const u = screen.material.userData.uniforms;
      screen.material.map = tex.maps[i];
      u.uMapB.value = tex.maps[last ? i : j];
      u.uScroll.value = last ? 0 : e;
      // the island widens a little while the screen changes, like the real one reacting
      island.scale.x = 1 + 0.45 * Math.sin(Math.PI * (s - Math.floor(s)));
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      io.disconnect();
      pmrem.dispose();
      renderer.dispose();
      scene.traverse((o) => { o.geometry?.dispose?.(); });
    };
  }, [rootRef, wide]);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-30 hidden h-full w-full large:block [filter:drop-shadow(0_0.5rem_0.75rem_rgb(0_0_0/0.28))_drop-shadow(0_2.5rem_3rem_rgb(0_0_0/0.38))]" aria-hidden="true" />;
}
