import * as THREE from "three";

import { Bin, RoundedBoxGeometry, roundRect } from "./three-kit";
import { isOpenerDone } from "@/components/site/home-events";

/**
 * The hero's 3D laptop, built procedurally (no model files).
 *
 * The screen only ever shows real Edgecipline screenshots. Each one is placed
 * top-aligned on the app's own background colour so a wide capture fits a
 * 16:10 laptop panel without being stretched or redrawn. After the lid opens,
 * the screen moves through the supplied screens with a scan-line wipe.
 *
 * A phone is added only when a real mobile screenshot is supplied.
 */

export type DeviceScreen = { src: string; width: number; height: number };

type Options = {
  canvas: HTMLCanvasElement;
  stage: HTMLElement;
  screens: DeviceScreen[];
  mobileScreen?: DeviceScreen | null;
  interactive: boolean;
  /** Start with the lid already open (returning to the page this session). */
  skipIntro?: boolean;
  /** 0..1 across: textures loaded → reflections built → shaders compiled. */
  onProgress?: (value: number) => void;
  /** Fired only after every heavy step is done and two frames are on screen. */
  onReady: () => void;
};

const GREEN = 0x16c784;
const APP_BG = "#f3f1ec";
const SCREEN_W = 1600;
const SCREEN_H = 1000; // 16:10

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const deg = THREE.MathUtils.degToRad;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Decode off the main thread where supported (createImageBitmap). */
async function decode(src: string): Promise<{ img: CanvasImageSource; width: number; height: number }> {
  try {
    if ("createImageBitmap" in window) {
      const blob = await (await fetch(src)).blob();
      const bmp = await createImageBitmap(blob);
      return { img: bmp, width: bmp.width, height: bmp.height };
    }
  } catch {
    /* fall through to <img> */
  }
  const el = await loadImage(src);
  return { img: el, width: el.naturalWidth, height: el.naturalHeight };
}

/**
 * A matcap: studio lighting baked into a small sphere image, so the laptop
 * looks lit and metallic with no environment filtering and tiny shaders —
 * the scene compiles in a fraction of the time of a PBR set-up.
 */
function matcapTexture(bin: Bin, base: [string, string, string], rim: string, spec: number) {
  const S = 256;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const g = c.getContext("2d")!;
  // Body: light upper-left → dark lower-right.
  const body = g.createRadialGradient(S * 0.38, S * 0.32, S * 0.04, S * 0.5, S * 0.5, S * 0.52);
  body.addColorStop(0, base[0]);
  body.addColorStop(0.55, base[1]);
  body.addColorStop(1, base[2]);
  g.fillStyle = body;
  g.fillRect(0, 0, S, S);
  // Brand-green rim from below-right.
  const r = g.createRadialGradient(S * 0.72, S * 0.86, S * 0.05, S * 0.72, S * 0.86, S * 0.42);
  r.addColorStop(0, rim);
  r.addColorStop(1, "rgba(47,138,69,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, S, S);
  // Specular key highlight.
  const k = g.createRadialGradient(S * 0.34, S * 0.26, 0, S * 0.34, S * 0.26, S * 0.2);
  k.addColorStop(0, `rgba(255,255,255,${spec})`);
  k.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = k;
  g.fillRect(0, 0, S, S);
  const tex = bin.add(new THREE.CanvasTexture(c));
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Real screenshot → 16:10 panel texture (top-aligned, soft lower fade). */
async function screenTexture(bin: Bin, src: string, w = SCREEN_W, h = SCREEN_H) {
  const { img, width: iw, height: ih } = await decode(src);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = APP_BG;
    ctx.fillRect(0, 0, w, h);
    // Fill ~76% of the panel height; the captures have wide empty side
    // margins, so centre-cropping them keeps all of the real UI content.
    const scale = Math.max(w / iw, Math.min((h * 0.76) / ih, (w * 1.3) / iw));
    const dw = iw * scale;
    const dh = Math.min(h, ih * scale);
    ctx.drawImage(img, (w - dw) / 2, 0, dw, dh);
    if (dh < h) {
      const fade = ctx.createLinearGradient(0, dh - 90, 0, dh);
      fade.addColorStop(0, "rgba(243,241,236,0)");
      fade.addColorStop(1, APP_BG);
      ctx.fillStyle = fade;
      ctx.fillRect(0, dh - 90, w, 90);
    }
  }
  if ("close" in img && typeof img.close === "function") img.close();
  const texture = bin.add(new THREE.CanvasTexture(canvas));
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}

function radialTexture(bin: Bin, inner: string, outer: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const t = bin.add(new THREE.CanvasTexture(c));
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function deckTexture(bin: Bin) {
  const c = document.createElement("canvas");
  c.width = 1600;
  c.height = 1050;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#2b3238";
    ctx.fillRect(0, 0, c.width, c.height);
    // Keyboard well
    ctx.fillStyle = "#11151a";
    roundRect(ctx, 150, 70, 1300, 520, 26);
    ctx.fill();
    const cols = 14;
    const rows = 6;
    const gap = 10;
    const kw = (1260 - gap * (cols - 1)) / cols;
    const kh = (480 - gap * (rows - 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < cols; k++) {
        if (r === 5 && k > 3 && k < 10) continue;
        const x = 170 + k * (kw + gap);
        const y = 90 + r * (kh + gap);
        ctx.fillStyle = "#07090b";
        roundRect(ctx, x, y, kw, kh, 9);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.04)";
        roundRect(ctx, x + 2, y + 2, kw - 4, kh * 0.45, 7);
        ctx.fill();
      }
    }
    // Space bar
    ctx.fillStyle = "#07090b";
    roundRect(ctx, 170 + 4 * (kw + gap), 90 + 5 * (kh + gap), 6 * kw + 5 * gap, kh, 9);
    ctx.fill();
    // Trackpad
    ctx.fillStyle = "#1f252b";
    roundRect(ctx, 560, 640, 480, 330, 26);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 3;
    ctx.stroke();
    // Speaker grilles
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    for (const sx of [50, 1480]) {
      for (let y = 90; y < 560; y += 16) for (let x = 0; x < 70; x += 16) {
        ctx.beginPath();
        ctx.arc(sx + x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const t = bin.add(new THREE.CanvasTexture(c));
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const SCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SCREEN_FRAG = /* glsl */ `
  uniform sampler2D uA;
  uniform sampler2D uB;
  uniform float uMix;
  uniform float uBright;
  varying vec2 vUv;
  void main() {
    vec3 a = texture2D(uA, vUv).rgb;
    vec3 b = texture2D(uB, vUv).rgb;
    // Top-to-bottom scan wipe with a thin green scan line.
    float edge = uMix * 1.2 - 0.1;
    float d = (1.0 - vUv.y) - edge;
    float m = 1.0 - smoothstep(-0.02, 0.02, d);
    vec3 col = mix(a, b, m);
    float line = (1.0 - smoothstep(0.0, 0.012, abs(d))) * step(0.001, uMix) * step(uMix, 0.999);
    col = mix(col, vec3(0.086, 0.78, 0.52), line * 0.85);
    gl_FragColor = vec4(col * uBright, 1.0);
    #include <colorspace_fragment>
  }
`;

export async function createDeviceScene(opts: Options) {
  const { canvas, stage, interactive } = opts;
  const bin = new Bin();

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  const maxRatio = Math.min(window.devicePixelRatio, interactive ? 1.5 : 1.25);
  let pixelRatio = maxRatio;
  renderer.setPixelRatio(pixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(28, 16 / 9, 0.1, 100);


  /* ── Laptop ─────────────────────────────────────────────────────────── */
  const W = 3.3;
  const D = 2.2;
  const BASE_H = 0.1;
  const LID_H = W * (10 / 16) + 0.16; // screen + bezels
  const LID_T = 0.06;

  const device = new THREE.Group();
  scene.add(device);

  const aluMatcap = matcapTexture(bin, ["#8d989f", "#3a434a", "#0c1014"], "rgba(47,138,69,0.55)", 0.85);
  const aluminium = bin.add(new THREE.MeshMatcapMaterial({ matcap: aluMatcap }));
  const bezelMat = bin.add(
    new THREE.MeshMatcapMaterial({ matcap: matcapTexture(bin, ["#2a3036", "#0b0e11", "#030405"], "rgba(47,138,69,0.25)", 0.6) }),
  );

  const base = new THREE.Mesh(bin.add(new RoundedBoxGeometry(W, BASE_H, D, 4, 0.05)), aluminium);
  base.position.y = BASE_H / 2;
  device.add(base);

  const deck = new THREE.Mesh(
    bin.add(new THREE.PlaneGeometry(W * 0.96, D * 0.94)),
    bin.add(
      new THREE.MeshMatcapMaterial({
        matcap: matcapTexture(bin, ["#ffffff", "#c9d1d6", "#7d878e"], "rgba(47,138,69,0.35)", 0.4),
        map: deckTexture(bin),
      }),
    ),
  );
  deck.rotation.x = -Math.PI / 2;
  deck.position.set(0, BASE_H + 0.002, 0.02);
  device.add(deck);

  // Lid pivots at the back edge of the base.
  const lid = new THREE.Group();
  lid.position.set(0, BASE_H, -D / 2 + 0.03);
  device.add(lid);

  const lidShell = new THREE.Mesh(bin.add(new RoundedBoxGeometry(W, LID_H, LID_T, 4, 0.03)), aluminium);
  lidShell.position.set(0, LID_H / 2, 0);
  lid.add(lidShell);
  const bezel = new THREE.Mesh(bin.add(new THREE.PlaneGeometry(W - 0.04, LID_H - 0.04)), bezelMat);
  bezel.position.set(0, LID_H / 2, LID_T / 2 + 0.001);
  lid.add(bezel);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  // Every real screen is decoded up front, in parallel, while the loader is
  // still up — so nothing has to load or upload once the page is visible.
  let loaded = 0;
  const report = (v: number) => opts.onProgress?.(Math.min(1, v));
  const markPromise = loadImage("/brand/mark.webp").catch(() => null);
  const pending = Promise.all(
    opts.screens.map(async (sc, i) => {
      try {
        const tex = await screenTexture(bin, sc.src);
        tex.anisotropy = maxAniso;
        return tex;
      } catch {
        if (i === 0) throw new Error("hero screen failed");
        return null; // skip a secondary screen that fails to load
      } finally {
        loaded++;
        report((loaded / opts.screens.length) * 0.6);
      }
    }),
  );
  const results = await pending;
  const textures = results.filter((x): x is THREE.CanvasTexture => !!x);
  const first = textures[0];

  const screenMat = bin.add(
    new THREE.ShaderMaterial({
      uniforms: {
        uA: { value: textures[0] },
        uB: { value: textures[1] ?? first },
        uMix: { value: 0 },
        uBright: { value: 0.15 },
      },
      vertexShader: SCREEN_VERT,
      fragmentShader: SCREEN_FRAG,
      toneMapped: false,
    }),
  );
  const SW = W - 0.16;
  const SH = SW * (10 / 16);
  const screenMesh = new THREE.Mesh(bin.add(new THREE.PlaneGeometry(SW, SH)), screenMat);
  screenMesh.position.set(0, 0.1 + SH / 2, LID_T / 2 + 0.003);
  lid.add(screenMesh);

  // Glass sheen over the panel.
  const sheen = new THREE.Mesh(
    bin.add(new THREE.PlaneGeometry(SW, SH)),
    bin.add(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.05 })),
  );
  sheen.position.copy(screenMesh.position).add(new THREE.Vector3(0, 0, 0.002));
  lid.add(sheen);

  // Official mark on the lid's back (the real brand asset).
  const markImg = await markPromise;
  if (markImg) {
    const markTex = bin.add(new THREE.Texture(markImg));
    markTex.colorSpace = THREE.SRGBColorSpace;
    markTex.needsUpdate = true;
    const mh = 0.5;
    const mark = new THREE.Mesh(
      bin.add(new THREE.PlaneGeometry(mh * (markImg.naturalWidth / markImg.naturalHeight), mh)),
      bin.add(new THREE.MeshBasicMaterial({ map: markTex, transparent: true, opacity: 0.9, toneMapped: false })),
    );
    mark.position.set(0, LID_H / 2, -LID_T / 2 - 0.002);
    mark.rotation.y = Math.PI;
    lid.add(mark);
  }

  /* ── Optional phone (only with a real mobile screenshot) ────────────── */
  let phone: THREE.Group | null = null;
  if (opts.mobileScreen) {
    phone = new THREE.Group();
    const PW = 0.78;
    const PH = PW * (opts.mobileScreen.height / opts.mobileScreen.width) + 0.08;
    const body = new THREE.Mesh(bin.add(new RoundedBoxGeometry(PW, PH, 0.07, 4, 0.08)), bezelMat);
    const tex = await screenTexture(bin, opts.mobileScreen.src, 600, Math.round(600 * ((PH - 0.08) / (PW - 0.06))));
    const face = new THREE.Mesh(
      bin.add(new THREE.PlaneGeometry(PW - 0.06, PH - 0.08)),
      bin.add(new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })),
    );
    face.position.z = 0.036;
    phone.add(body, face);
    phone.position.set(W / 2 + 0.2, PH / 2 + 0.02, 0.7);
    phone.rotation.set(0, deg(-24), 0);
    device.add(phone);
  }

  /* ── Ground: contact shadow + green floor glow ──────────────────────── */
  const shadow = new THREE.Mesh(
    bin.add(new THREE.PlaneGeometry(W * 1.6, D * 1.9)),
    bin.add(new THREE.MeshBasicMaterial({ map: radialTexture(bin, "rgba(10,61,46,0.35)", "rgba(10,61,46,0)"), transparent: true, depthWrite: false })),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.001;
  device.add(shadow);
  const floorGlow = new THREE.Mesh(
    bin.add(new THREE.PlaneGeometry(W * 1.9, W * 1.3)),
    bin.add(
      new THREE.MeshBasicMaterial({
        map: radialTexture(bin, "rgba(143,209,79,0.38)", "rgba(47,138,69,0)"),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    ),
  );
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.set(0, -0.002, -0.4);
  device.add(floorGlow);

  /* ── Depth particles ────────────────────────────────────────────────── */
  const COUNT = interactive ? 320 : 160;
  const pos = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 14;
    pos[i * 3 + 1] = Math.random() * 6 - 1;
    pos[i * 3 + 2] = -2 - Math.random() * 6;
  }
  const pGeo = bin.add(new THREE.BufferGeometry());
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(
    pGeo,
    bin.add(new THREE.PointsMaterial({ color: GREEN, size: 0.035, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })),
  );
  scene.add(particles);

  /* ── Sizing ─────────────────────────────────────────────────────────── */
  let aspect = 16 / 9;
  let stageTop = 0;
  let stageW = 0;
  let stageH = 0;
  const measure = () => {
    stageTop = stage.getBoundingClientRect().top + window.scrollY;
  };
  const resize = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    stageW = w;
    stageH = h;
    aspect = w / h;
    renderer.setSize(w, h, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    measure();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  window.addEventListener("resize", measure, { passive: true });
  window.addEventListener("load", measure, { once: true });

  /* ── Input + visibility ─────────────────────────────────────────────── */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (interactive) window.addEventListener("pointermove", onPointer, { passive: true });

  let visible = true;
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { rootMargin: "120px" });
  io.observe(stage);

  /* ── Warm-up (all under the loader) ─────────────────────────────────── */
  for (const tex of textures) renderer.initTexture(tex);
  report(0.75);
  try {
    await renderer.compileAsync(scene, camera);
  } catch {
    renderer.compile(scene, camera);
  }
  report(1);

  /* ── Loop ───────────────────────────────────────────────────────────── */
  const timer = new THREE.Timer();
  timer.connect(document);
  // The lid starts opening only once the loading opener has lifted away.
  let born = opts.skipIntro ? 0 : -1;
  let progress = opts.skipIntro ? 1 : 0;
  let openSince = -1;
  let current = 0;
  let wipeStart = -1;
  let raf = 0;
  let warmFrames = 0;
  const look = new THREE.Vector3();
  // Adaptive resolution: drop pixel ratio if frames stay slow.
  let slowFrames = 0;
  let sampled = 0;
  let cooldown = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    timer.update(now);
    if (!visible || document.hidden) return;
    const t = timer.getElapsed();
    const dt = Math.min(0.1, timer.getDelta());
    const damp = (k: number) => 1 - Math.exp(-k * dt);

    // The lid opens once the opener is gone …
    if (born < 0 && isOpenerDone()) born = performance.now();
    const target = opts.skipIntro ? 1 : born < 0 ? 0 : clamp01((performance.now() - born - 150) / 2400);
    progress = lerp(progress, target, damp(7.5));
    const e = ease(progress);
    // … and the laptop turns away a little as the hero scrolls off.
    const away = clamp01(-(stageTop - window.scrollY) / (window.innerHeight * 0.9));

    if (!interactive) {
      pointer.tx = Math.sin(t * 0.45) * 0.7;
      pointer.ty = Math.cos(t * 0.35) * 0.35;
    }
    pointer.x = lerp(pointer.x, pointer.tx, damp(3.8));
    pointer.y = lerp(pointer.y, pointer.ty, damp(3.8));

    // Lid: nearly closed → open and leaning back slightly.
    lid.rotation.x = deg(lerp(72, -14, e));
    // Device: three-quarter view → almost front-on, plus cursor orbit.
    device.rotation.y = lerp(deg(-38), deg(-14), e) + away * deg(22) + pointer.x * deg(9);
    device.rotation.x = lerp(deg(12), deg(4), e) + away * deg(8) + pointer.y * deg(4);
    device.position.y = Math.sin(t * 0.8) * 0.03;

    // Camera distance that fits the laptop in whatever shape the stage is.
    const vHalf = Math.tan(deg(camera.fov / 2));
    const fitDist = Math.max((W * 0.55) / (vHalf * aspect), (LID_H * 0.92) / vHalf);
    camera.position.set(0, lerp(3.0, 2.0, e), fitDist * lerp(1.3, 1, e));
    look.set(0, lerp(0.6, 1.05, e), 0);
    camera.lookAt(look);

    // Screen powers on as the lid opens.
    const bright = 0.12 + 0.88 * clamp01((e - 0.35) / 0.5);
    screenMat.uniforms.uBright.value = bright;

    particles.rotation.y = t * 0.02;
    particles.position.y = Math.sin(t * 0.3) * 0.1;

    // Cycle through the real screens once the lid is fully open.
    if (textures.length > 1) {
      if (e > 0.96) { if (openSince < 0) openSince = t; } else { openSince = -1; }
      if (openSince >= 0 && wipeStart < 0 && t - openSince > 3.2) wipeStart = t;
      if (wipeStart >= 0) {
        const m = clamp01((t - wipeStart) / 1.1);
        screenMat.uniforms.uMix.value = m;
        if (m >= 1) {
          current = (current + 1) % textures.length;
          screenMat.uniforms.uA.value = textures[current];
          screenMat.uniforms.uB.value = textures[(current + 1) % textures.length];
          screenMat.uniforms.uMix.value = 0;
          wipeStart = -1;
          openSince = t;
        }
      }
    }

    renderer.render(scene, camera);
    // Two real frames on screen before "ready", so the first frame the
    // visitor sees is never the one paying for setup.
    if (warmFrames < 2 && ++warmFrames === 2) opts.onReady();

    if (cooldown > 0) cooldown--;
    else if (pixelRatio > 1) {
      sampled++;
      if (dt > 0.02) slowFrames++;
      if (sampled >= 40) {
        if (slowFrames > 28) {
          pixelRatio = Math.max(1, pixelRatio - 0.25);
          renderer.setPixelRatio(pixelRatio);
          if (stageW && stageH) renderer.setSize(stageW, stageH, false);
          cooldown = 90;
        }
        sampled = 0;
        slowFrames = 0;
      }
    }
  };
  raf = requestAnimationFrame(frame);

  return {
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      timer.dispose();
      bin.dispose();
      renderer.dispose();
    },
  };
}
