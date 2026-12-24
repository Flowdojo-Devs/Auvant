"use client";

import { useEffect, useRef } from "react";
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

/** The Dynamic Island: a black pill with the front camera, drawn once and kept fixed while the screens scroll under it. */
function islandTexture() {
  const cv = document.createElement("canvas");
  cv.width = 320;
  cv.height = 96;
  const c = cv.getContext("2d");
  c.fillStyle = "#050607"; rr(c, 0, 0, 320, 96, 48); c.fill();
  c.fillStyle = "#12161c"; c.beginPath(); c.arc(256, 48, 26, 0, 7); c.fill();
  c.fillStyle = "#0a0d12"; c.beginPath(); c.arc(256, 48, 17, 0, 7); c.fill();
  c.fillStyle = "#2b3a66"; c.beginPath(); c.arc(251, 43, 5, 0, 7); c.fill();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * One texture per screen (each 2x, so at most 1280 x 2708: fine for every GPU). The phone material blends two of them with a
 * vertical offset, which is what makes a screen change read as a scroll. The rounded corners come from a separate mask.
 */
function screenTextures(renderer) {
  S = 2;
  const maps = [drawAsk(), drawAnswer(), drawTrust(), drawDash()].map((cv) => {
    const map = new THREE.CanvasTexture(cv);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = renderer.capabilities.getMaxAnisotropy();
    map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
    return map;
  });
  const mask = document.createElement("canvas");
  mask.width = W * S;
  mask.height = H * S;
  const mc = mask.getContext("2d");
  mc.scale(S, S);
  mc.fillStyle = "#000"; mc.fillRect(0, 0, W, H);
  mc.fillStyle = "#fff"; rr(mc, 0, 0, W, H, 92); mc.fill();
  return { maps, alphaMap: new THREE.CanvasTexture(mask) };
}

/** The screen material: shows screen A scrolled up by `uScroll` with screen B coming in under it, sampled a little sharper than plain mipmapping. */
function screenMaterial(tex) {
  const uniforms = { uMapB: { value: tex.maps[1] }, uScroll: { value: 0 }, uBias: { value: -0.9 } };
  const m = new THREE.MeshBasicMaterial({ map: tex.maps[0], alphaMap: tex.alphaMap, transparent: true, toneMapped: false, depthWrite: false });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D uMapB;\nuniform float uScroll;\nuniform float uBias;")
      .replace(
        "#include <map_fragment>",
        `#ifdef USE_MAP
          vec2 uvA = vec2(vMapUv.x, vMapUv.y - uScroll);
          vec2 uvB = vec2(vMapUv.x, vMapUv.y - uScroll + 1.0);
          vec4 sA = texture2D(map, vec2(uvA.x, clamp(uvA.y, 0.0, 1.0)), uBias);
          vec4 sB = texture2D(uMapB, vec2(uvB.x, clamp(uvB.y, 0.0, 1.0)), uBias);
          diffuseColor *= (uvA.y >= 0.0 ? sA : sB);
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
 * The real 3D phone (public/models/smartphone.glb) on one fixed canvas. It has no timeline: every frame it measures the
 * `[data-slot]` placeholders in the page and travels between them as they pass the middle of the screen, so the sections
 * keep their natural height. The last slot is landscape (`data-landscape`): the phone turns on its side there, with the dashboard on its screen, and stops.
 */
export default function PhoneCanvas({ rootRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(-300, 400, 600);
    scene.add(key);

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
    Promise.all([loader.loadAsync("/models/smartphone.glb"), dashReady]).then(([gltf]) => {
      model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      size = box.getSize(new THREE.Vector3());
      model.position.sub(box.getCenter(new THREE.Vector3()));
      pivot.add(model);
      tex = screenTextures(renderer);
      screen = new THREE.Mesh(new THREE.PlaneGeometry(size.x * 0.895, size.y * 0.955), screenMaterial(tex));
      screen.position.set(0, 0, size.z / 2 + size.z * 0.02);
      screen.renderOrder = 1;
      pivot.add(screen);
      // Dynamic Island, centred near the top of the screen
      const sw = size.x * 0.895;
      const sh = size.y * 0.955;
      const iw = sw * 0.3;
      island = new THREE.Mesh(
        new THREE.PlaneGeometry(iw, iw * 0.3),
        new THREE.MeshBasicMaterial({ map: islandTexture(), transparent: true, toneMapped: false, depthWrite: false }),
      );
      island.userData.baseY = sh / 2 - sh * 0.028 - (iw * 0.3) / 2;
      island.position.set(0, island.userData.baseY, size.z / 2 + size.z * 0.025);
      island.renderOrder = 2;
      pivot.add(island);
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
      const rad = Math.PI / 180;
      pivot.rotation.order = "ZXY";
      pivot.rotation.set(-lerp(pa.rx, pb.rx, e) * rad, lerp(pa.ry, pb.ry, e) * rad, -lerp(pa.rz, pb.rz, e) * rad);
      model.traverse((o) => { if (o.material) { o.material.transparent = alpha < 0.99; o.material.opacity = alpha; } });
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
  }, [rootRef]);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-30 h-full w-full [filter:drop-shadow(0_0.5rem_0.75rem_rgb(0_0_0/0.28))_drop-shadow(0_2.5rem_3rem_rgb(0_0_0/0.38))]" aria-hidden="true" />;
}
