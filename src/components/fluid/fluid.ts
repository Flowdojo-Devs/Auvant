import * as THREE from "three";
import { fluidConfig as config } from "./fluidConfig";
import * as glsl from "./shaders";

const STEP = 1 / 120;
const DT = 0.013125;
const MAX_STEPS = 8;
const REST_AFTER = 5; // seconds: by then the fluid has faded completely

/** Runs the effect inside `host` and returns a function that removes everything. */
export function startFluid(host: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, depth: false, stencil: false });
  if (!renderer.extensions.has("EXT_color_buffer_float") && !renderer.extensions.has("EXT_color_buffer_half_float")) {
    renderer.dispose();
    return () => {};
  }
  renderer.autoClear = false;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // colours pass through untouched
  renderer.domElement.style.display = "block";
  host.appendChild(renderer.domElement);
  document.documentElement.classList.add("has-fluid");

  const camera = new THREE.Camera();
  const quad = new THREE.PlaneGeometry(2, 2);

  const target = (type: THREE.TextureDataType = THREE.HalfFloatType) =>
    new THREE.WebGLRenderTarget(1, 1, {
      type,
      depthBuffer: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
    });

  let velocity = target();
  let velocityNext = target();
  const divergence = target();
  let pressure = target();
  let pressureNext = target();
  const scene = target(THREE.UnsignedByteType);
  const targets = () => [velocity, velocityNext, divergence, pressure, pressureNext];

  const materials: THREE.ShaderMaterial[] = [];
  const material = (fragmentShader: string, uniforms: Record<string, unknown>, extra: THREE.ShaderMaterialParameters = {}) => {
    const made = new THREE.ShaderMaterial({
      vertexShader: glsl.quadVertex,
      fragmentShader,
      uniforms: Object.fromEntries(Object.entries(uniforms).map(([name, value]) => [name, { value }])),
      depthTest: false,
      depthWrite: false,
      ...extra,
    });
    materials.push(made);
    return made;
  };
  const fullscreen = (pass: THREE.ShaderMaterial, geometry: THREE.BufferGeometry = quad) => {
    const mesh = new THREE.Mesh(geometry, pass);
    mesh.frustumCulled = false;
    return new THREE.Scene().add(mesh);
  };

  const texel = new THREE.Vector2();
  const ratio = new THREE.Vector2();
  const view = new THREE.Vector2();
  const hex = parseInt(config.background.slice(1), 16);
  const colour = new THREE.Vector3((hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);

  const advect = material(glsl.advectFragment, { velocity: null, ratio, texel, dt: DT, decay: Math.pow(config.dissipation, 0.875) });
  const brush = material(
    glsl.brushFragment,
    { centre: new THREE.Vector2(), size: new THREE.Vector2(), force: new THREE.Vector2() },
    { vertexShader: glsl.brushVertex, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor },
  );
  const diverge = material(glsl.divergenceFragment, { velocity: null, texel, dt: DT });
  const press = material(glsl.pressureFragment, { pressure: null, divergence: divergence.texture, texel, retention: config.pressureRetention });
  const gradient = material(glsl.gradientFragment, { velocity: null, pressure: null, texel, dt: DT });
  const background = material(glsl.backgroundFragment, { colour, grain: config.grain });
  const output = material(glsl.outputFragment, {
    scene: scene.texture,
    velocity: null,
    view,
    distortion: config.distortion,
    blur: config.blur,
    lighten: config.lighten,
    lightenMix: config.lightenMix,
  });

  const passes = {
    advect: fullscreen(advect),
    brush: fullscreen(brush),
    diverge: fullscreen(diverge),
    press: fullscreen(press),
    gradient: fullscreen(gradient),
    background: fullscreen(background),
    output: fullscreen(output),
  };

  const draw = (pass: THREE.Scene, to: THREE.WebGLRenderTarget | null) => {
    renderer.setRenderTarget(to);
    renderer.render(pass, camera);
  };

  // --- size ---------------------------------------------------------------
  let dirty = true;
  const resize = () => {
    view.set(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(view.x, view.y);
    const width = Math.max(2, Math.round(view.x * config.resolution));
    const height = Math.max(2, Math.round(view.y * config.resolution));
    targets().forEach((t) => {
      t.setSize(width, height);
      renderer.setRenderTarget(t);
      renderer.clear();
    });
    scene.setSize(view.x * renderer.getPixelRatio(), view.y * renderer.getPixelRatio());
    texel.set(1 / width, 1 / height);
    ratio.set(Math.max(width, height) / width, Math.max(width, height) / height);
    dirty = true;
  };

  // --- input --------------------------------------------------------------
  const mouse = new THREE.Vector2();
  const previous = new THREE.Vector2();
  let started = false;
  let movedAt = -Infinity;

  const onMove = (event: PointerEvent) => {
    mouse.set((event.clientX / view.x) * 2 - 1, 1 - (event.clientY / view.y) * 2);
    if (!started) previous.copy(mouse); // no jump from the corner
    started = true;
    movedAt = performance.now() / 1000;
  };

  // --- loop ---------------------------------------------------------------
  const step = (force: THREE.Vector2) => {
    advect.uniforms.velocity.value = velocity.texture;
    draw(passes.advect, velocityNext);

    if (force.x || force.y) {
      // the brush shrinks near an edge so that it stays inside the screen
      const x = ((mouse.x + 1) / 2) * view.x;
      const y = ((mouse.y + 1) / 2) * view.y;
      const radius = Math.max(0, Math.min(config.brushRadius * view.x, x, view.x - x, y, view.y - y));
      brush.uniforms.centre.value.copy(mouse);
      brush.uniforms.size.value.set((radius / view.x) * 2, (radius / view.y) * 2);
      brush.uniforms.force.value.copy(force);
      draw(passes.brush, velocityNext);
    }
    [velocity, velocityNext] = [velocityNext, velocity];

    diverge.uniforms.velocity.value = velocity.texture;
    draw(passes.diverge, divergence);

    press.uniforms.pressure.value = pressure.texture;
    draw(passes.press, pressureNext);
    [pressure, pressureNext] = [pressureNext, pressure];

    gradient.uniforms.velocity.value = velocity.texture;
    gradient.uniforms.pressure.value = pressure.texture;
    draw(passes.gradient, velocityNext);
    [velocity, velocityNext] = [velocityNext, velocity];
  };

  const force = new THREE.Vector2();
  let frame = 0;
  let last = 0;
  let pending = 0;

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const seconds = now / 1000;
    const delta = Math.min(last ? seconds - last : STEP, 1 / 15);
    last = seconds;

    const resting = seconds - movedAt > REST_AFTER;
    // the fluid is still: the last frame stays on screen
    if (resting && !dirty) return;

    pending += delta;
    const steps = Math.min(MAX_STEPS, Math.floor(pending / STEP));
    if (steps) {
      pending = Math.max(0, pending - steps * STEP);
      force.subVectors(mouse, previous).multiplyScalar(config.mouseForce / steps);
      previous.copy(mouse); // only once used, so fast screens lose no movement
      for (let i = 0; i < steps; i += 1) step(force);
    }

    draw(passes.background, scene);
    output.uniforms.velocity.value = velocity.texture;
    draw(passes.output, null);
    dirty = false;
  };

  const play = () => {
    cancelAnimationFrame(frame);
    last = 0;
    dirty = true;
    if (!document.hidden) frame = requestAnimationFrame(tick);
  };

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("visibilitychange", play);
  play();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("visibilitychange", play);
    [...targets(), scene].forEach((t) => t.dispose());
    materials.forEach((m) => m.dispose());
    quad.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
    document.documentElement.classList.remove("has-fluid");
  };
}
