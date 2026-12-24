"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const W = 640;
const H = 1354;

/** Common frame of every phone screen: background, app header and the input bar. Returns the 2d context. */
function frame(pill, input = true, header = true) {
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const c = cv.getContext("2d");
  c.sans = getComputedStyle(document.body).fontFamily;
  c.fillStyle = "#f4f2ea";
  c.fillRect(0, 0, W, H);
  c.textBaseline = "middle";
  if (header) {
  c.fillStyle = "#203433"; c.beginPath(); c.arc(70, 168, 18, 0, 7); c.fill();
  c.fillStyle = "#17201d"; c.font = `600 32px ${c.sans}`; c.fillText("Auvant AI", 102, 169);
  c.fillStyle = "#e4f1dd"; rr(c, W - 196, 148, 152, 42, 21); c.fill();
  c.fillStyle = "#3f7a47"; c.font = `500 24px ${c.sans}`; c.textAlign = "center"; c.fillText(pill, W - 120, 170); c.textAlign = "left";
  }
  if (input) {
    c.fillStyle = "#fff"; rr(c, 36, H - 190, W - 72, 92, 46); c.fill();
    c.fillStyle = "#8d968f"; c.font = `400 29px ${c.sans}`; c.fillText("Ask Auvant anything…", 76, H - 144);
  }
  c.cv = cv;
  return c;
}
const bubble = (c, y, h, fill, color, lines, right = false) => {
  const x = right ? 120 : 36;
  c.fillStyle = fill; rr(c, x, y, W - 156 + (right ? 0 : 84), h, 34); c.fill();
  c.fillStyle = color; c.font = `500 28px ${c.sans}`;
  lines.forEach((l, i) => c.fillText(l, x + 30, y + h / 2 + (i - (lines.length - 1) / 2) * 40));
};
const chips = (c, y) => [["ERP", 44], ["TREASURY", 130], ["BANKS", 300]].forEach(([label, x]) => {
  c.font = `500 21px ${c.sans}`;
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
  c.font = `400 29px ${c.sans}`;
  const seg = (parts, x, y) => parts.forEach(([text, color]) => { c.fillStyle = color; c.fillText(text, x, y); x += c.measureText(text).width; });
  seg([["Headroom falls to ", "#5a665f"], ["1.45x", "#f97316"], [", below the 1.5x", "#5a665f"]], 44, 372);
  seg([["floor. Refinancing the 2027 notes", "#5a665f"]], 44, 414);
  seg([["lifts it to ", "#5a665f"], ["2.05x", "#2f7a3f"], [".", "#5a665f"]], 44, 456);
  c.strokeStyle = "#e2e2dc"; c.lineWidth = 2; rr(c, 36, 506, W - 72, 232, 30); c.stroke();
  [["Base", "1.80x", 0.5, "#d3d3cc"], ["Rates +100", "1.45x", 0.36, "#f97316"], ["Refinance", "2.05x", 0.8, "#65a358"]].forEach(([n, v, w, col], i) => {
    const y = 566 + i * 66;
    c.fillStyle = "#17201d"; c.font = `400 27px ${c.sans}`; c.fillText(n, 66, y);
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
    c.fillStyle = "#6b766f"; c.font = `400 24px ${c.sans}`; c.fillText(sub, 142, y + 88);
  });
  return c.cv;
}

// 4 dashboard: the same model as a live view. Drawn as a landscape screen (1354 x 640) and turned into the portrait canvas,
// because the phone itself is rotated to landscape in the last scene.
function drawDash() {
  const c = frame(null, false, false);
  c.save();
  c.translate(W, 0);
  c.rotate(Math.PI / 2);
  const L = H; // landscape width
  const x0 = 130;
  const x1 = L - 44;
  c.fillStyle = "#203433"; c.beginPath(); c.arc(x0 + 12, 58, 13, 0, 7); c.fill();
  c.fillStyle = "#17201d"; c.font = `600 27px ${c.sans}`; c.fillText("Capital dashboard", x0 + 38, 59);
  c.fillStyle = "#e4f1dd"; rr(c, x1 - 96, 38, 96, 40, 20); c.fill();
  c.fillStyle = "#3f7a47"; c.font = `500 20px ${c.sans}`; c.textAlign = "center"; c.fillText("Live", x1 - 48, 59); c.textAlign = "left";
  const tw = (x1 - x0 - 48) / 4;
  [["Total capital", "$240M", "+3.2%"], ["Net debt / EBITDA", "2.0x", "-0.1"], ["Liquidity", "$48M", "+6.5%"], ["Headroom", "2.05x", "+14%"]].forEach(([l, v, d], i) => {
    const x = x0 + i * (tw + 16);
    c.fillStyle = "#fff"; rr(c, x, 104, tw, 124, 22); c.fill();
    c.fillStyle = "#7a857e"; c.font = `500 17px ${c.sans}`; c.fillText(l.toUpperCase(), x + 22, 136);
    c.fillStyle = "#17201d"; c.font = `500 46px ${c.sans}`; c.fillText(v, x + 22, 184);
    c.font = `500 46px ${c.sans}`;
    const vw = c.measureText(v).width;
    c.font = `500 16px ${c.sans}`;
    const dw = c.measureText(d).width + 20;
    c.fillStyle = "#e4f1dd"; rr(c, x + 22 + vw + 12, 168, dw, 28, 8); c.fill();
    c.fillStyle = "#2f7a3f"; c.fillText(d, x + 22 + vw + 22, 183);
  });
  // chart
  const cw = 640;
  c.fillStyle = "#fff"; rr(c, x0, 248, cw, 230, 22); c.fill();
  c.fillStyle = "#7a857e"; c.font = `500 17px ${c.sans}`; c.fillText("HEADROOM, 12 MONTHS", x0 + 22, 280);
  const pts = [0.1, 0.16, 0.2, 0.3, 0.34, 0.45, 0.52, 0.62, 0.7, 0.8, 0.88, 0.96];
  const px = (i) => x0 + 26 + (i * (cw - 52)) / 11;
  const py = (v) => 450 - v * 140;
  c.beginPath(); pts.forEach((v, i) => (i ? c.lineTo(px(i), py(v)) : c.moveTo(px(i), py(v)))); c.lineTo(px(11), 458); c.lineTo(px(0), 458); c.closePath(); c.fillStyle = "#65a35826"; c.fill();
  c.beginPath(); pts.forEach((v, i) => (i ? c.lineTo(px(i), py(v)) : c.moveTo(px(i), py(v)))); c.strokeStyle = "#65a358"; c.lineWidth = 5; c.lineJoin = "round"; c.stroke();
  // entities
  c.fillStyle = "#fff"; rr(c, x0, 494, cw, 114, 22); c.fill();
  [["Americas", "$112M", "Healthy", "#2f7a3f"], ["EMEA", "$86M", "Watch", "#f97316"], ["APAC", "$42M", "Healthy", "#2f7a3f"]].forEach(([n, v, s, col], i) => {
    const y = 520 + i * 34;
    c.fillStyle = "#17201d"; c.font = `500 21px ${c.sans}`; c.fillText(n, x0 + 24, y);
    c.fillText(v, x0 + 330, y);
    c.fillStyle = col; c.textAlign = "right"; c.fillText(s, x0 + cw - 24, y); c.textAlign = "left";
  });
  // ask panel
  const ax = x0 + cw + 16;
  const aw = x1 - ax;
  c.fillStyle = "#fff"; rr(c, ax, 248, aw, 360, 22); c.fill();
  c.fillStyle = "#65a358"; c.beginPath(); c.arc(ax + 30, 282, 6, 0, 7); c.fill();
  c.fillStyle = "#7a857e"; c.font = `500 17px ${c.sans}`; c.fillText("ASK AUVANT", ax + 46, 283);
  c.fillStyle = "#111"; rr(c, ax + aw - 330, 314, 306, 52, 26); c.fill();
  c.fillStyle = "#fff"; c.font = `500 20px ${c.sans}`; c.fillText("What if rates rise 100 bps?", ax + aw - 306, 340);
  c.fillStyle = "#f1eee6"; rr(c, ax + 24, 386, aw - 48, 118, 22); c.fill();
  c.fillStyle = "#5a665f"; c.font = `400 20px ${c.sans}`;
  ["Headroom falls to 1.45x, below the", "1.5x floor. Refinancing the 2027", "notes lifts it to 2.05x."].forEach((l, i) => c.fillText(l, ax + 44, 416 + i * 32));
  [["ERP", 0], ["TREASURY", 70], ["BANKS", 190]].forEach(([label, dx]) => {
    c.font = `500 15px ${c.sans}`;
    const w = c.measureText(label).width + 28;
    c.fillStyle = "#e4f1dd"; rr(c, ax + 24 + dx, 548, w, 32, 8); c.fill();
    c.fillStyle = "#3f7a47"; c.fillText(label, ax + 38 + dx, 564);
  });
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
 * All the screens stacked in one tall texture, so changing screen is a scroll: the texture window slides down the strip.
 * The rounded screen corners come from a separate mask, so the content can run straight through them.
 */
function screenTextures(renderer) {
  const shots = [drawAsk(), drawAnswer(), drawTrust(), drawDash()];
  const strip = document.createElement("canvas");
  strip.width = W;
  strip.height = H * shots.length;
  const sc = strip.getContext("2d");
  shots.forEach((cv, i) => sc.drawImage(cv, 0, i * H));
  const mask = document.createElement("canvas");
  mask.width = W;
  mask.height = H;
  const mc = mask.getContext("2d");
  mc.fillStyle = "#000"; mc.fillRect(0, 0, W, H);
  mc.fillStyle = "#fff"; rr(mc, 0, 0, W, H, 92); mc.fill();
  const map = new THREE.CanvasTexture(strip);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  map.repeat.set(1, 1 / shots.length);
  const alphaMap = new THREE.CanvasTexture(mask);
  return { map, alphaMap, count: shots.length };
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
    let strip = null;
    let island = null;
    let size = null;
    let visible = false;
    let drawn = false;
    let raf = 0;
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

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load("/models/smartphone.glb", (gltf) => {
      model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      size = box.getSize(new THREE.Vector3());
      model.position.sub(box.getCenter(new THREE.Vector3()));
      pivot.add(model);
      const tex = screenTextures(renderer);
      strip = tex;
      screen = new THREE.Mesh(
        new THREE.PlaneGeometry(size.x * 0.895, size.y * 0.955),
        new THREE.MeshBasicMaterial({ map: tex.map, alphaMap: tex.alphaMap, transparent: true, toneMapped: false, depthWrite: false }),
      );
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
      // each section has its own screen: changing screen scrolls the strip up, like content scrolled on a real phone
      const s = last ? n - 1 : i + e;
      strip.map.offset.y = 1 - (s + 1) / strip.count;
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
