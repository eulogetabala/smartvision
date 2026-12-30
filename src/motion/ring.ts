// La signature : un anneau 3D des réalisations. Une seule variable (progression du scroll)
// pilote la caméra, la rotation, le compteur de degrés et le métier affiché.
import { Renderer, Camera, Transform, Plane, Program, Mesh, Texture, Torus } from 'ogl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../engine';

const vertex = /* glsl */ `
  attribute vec3 position; attribute vec2 uv;
  uniform mat4 modelViewMatrix, projectionMatrix;
  uniform float uAngle, uRadius;
  varying vec2 vUv; varying float vDepth;
  void main() {
    vUv = uv;
    float a = uAngle + position.x / uRadius;
    vec4 mv = modelViewMatrix * vec4(sin(a) * uRadius, position.y, cos(a) * uRadius, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
const fragment = /* glsl */ `
  precision highp float;
  uniform sampler2D tMap; uniform float uReady, uNear, uFar, uDim; uniform vec2 uSize;
  varying vec2 vUv; varying float vDepth;
  void main() {
    vec2 uv = vUv;
    if (!gl_FrontFacing) uv.x = 1.0 - uv.x;          // vu de l'intérieur : jamais en miroir
    vec2 p = (vUv - 0.5) * uSize; float r = 0.09;    // coins arrondis
    vec2 q = abs(p) - (uSize * 0.5 - r);
    float d = length(max(q, 0.0)) - r;
    if (d > 0.0) discard;
    vec3 c = texture2D(tMap, uv).rgb;
    float fog = smoothstep(uNear, uFar, vDepth);
    c = mix(c, vec3(0.125, 0.125, 0.114), clamp(fog * 0.85 + uDim, 0.0, 0.93));
    gl_FragColor = vec4(c, uReady);
  }`;

export function mountRing() {
  const root = document.querySelector<HTMLElement>('[data-ring]');
  if (!root || prefersReducedMotion()) return;
  const canvasHost = root.querySelector<HTMLElement>('.tour__gl')!;
  let renderer: Renderer;
  const fallback = () => root.classList.remove('is-3d');
  try { renderer = new Renderer({ alpha: true, antialias: true, dpr: Math.min(devicePixelRatio, innerWidth < 800 ? 1.5 : 2) }); }
  catch { fallback(); return; }
  const gl = renderer.gl;
  if (!gl) { fallback(); return; }
  root.classList.add('is-3d');
  canvasHost.appendChild(gl.canvas);

  const camera = new Camera(gl, { fov: 40, near: 0.1, far: 100 });
  const scene = new Transform();
  const tilt = new Transform(); tilt.setParent(scene);
  const R = 4.2;
  const sources: string[] = JSON.parse(root.dataset.ring!);
  const n = sources.length;
  const W = (Math.PI * 2 * R) / n * 0.9, H = W / 1.5;
  const geometry = new Plane(gl, { width: W, height: H, widthSegments: 24 });
  const uDim = { value: 0 }, uNear = { value: 8.5 }, uFar = { value: 18 };
  const planes = sources.map((src, i) => {
    const texture = new Texture(gl, { generateMipmaps: false });
    const uReady = { value: 0 };
    const uAngle = { value: (i / n) * Math.PI * 2 };
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => { texture.image = img; gsap.to(uReady, { value: 1, duration: 0.6 }); };
    const load = () => { img.src = src; };
    // après le chargement de la page, pour ne pas retarder le premier affichage
    if (document.readyState === 'complete') load(); else addEventListener('load', load, { once: true });
    const program = new Program(gl, { vertex, fragment, transparent: true, cullFace: false, uniforms: { tMap: { value: texture }, uReady, uAngle, uRadius: { value: R }, uSize: { value: [W, H] }, uDim, uNear, uFar } });
    new Mesh(gl, { geometry, program }).setParent(tilt);
    return { uAngle, base: uAngle.value };
  });

  // les trois filets du logo
  const lineVertex = `attribute vec3 position; uniform mat4 modelViewMatrix, projectionMatrix; void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
  const lineFragment = `precision highp float; uniform vec3 uColor; void main(){ gl_FragColor = vec4(uColor,1.0); }`;
  const rings = ([[[0.008, 0.627, 0.286], 1.12, 0.62], [[1.0, 0.94, 0.012], 1.17, -0.62], [[0.9, 0.012, 0.07], 1.23, -0.7]] as const).map(([color, k, y]) => {
    const holder = new Transform(); holder.setParent(tilt); holder.position.y = y * H;
    const mesh = new Mesh(gl, { geometry: new Torus(gl, { radius: R * k, tube: 0.009, radialSegments: 4, tubularSegments: 200 }), program: new Program(gl, { vertex: lineVertex, fragment: lineFragment, cullFace: false, uniforms: { uColor: { value: color } } }) });
    mesh.setParent(holder); mesh.rotation.x = Math.PI / 2;
    return holder;
  });

  const state = { p: 0, intro: 0, mx: 0, my: 0, idle: 0 };
  let portrait = false;
  const resize = () => {
    const w = canvasHost.clientWidth, h = canvasHost.clientHeight;
    renderer.setSize(w, h);
    portrait = w < h;
    camera.perspective({ aspect: w / h, fov: portrait ? 52 : 40 });
  };
  const ro = new ResizeObserver(resize); ro.observe(canvasHost); resize();

  const panels = [...root.querySelectorAll<HTMLElement>('.tour__panel')];
  const hero = root.querySelector<HTMLElement>('.tour__hero')!;
  const hud = root.querySelector<HTMLElement>('.tour__hud')!;
  const deg = hud.querySelector<HTMLElement>('[data-deg]')!;
  const needle = hud.querySelector<SVGElement>('.tour__needle')!;
  const DIVE = 0.16; // part du défilement consacrée à la plongée dans l'anneau
  let active = -1;
  const show = (i: number) => {
    if (i === active) return;
    panels[active]?.classList.remove('is-on');
    panels[i]?.classList.add('is-on');
    if (panels[i]) gsap.fromTo(panels[i].children, { y: 46, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06, ease: 'expo.out', overwrite: true });
    active = i;
  };

  const st = ScrollTrigger.create({
    trigger: root, start: 'top top', end: () => `+=${innerHeight * 5.2}`, pin: true, invalidateOnRefresh: true, refreshPriority: 2,
    onUpdate: (s) => { gsap.to(state, { p: s.progress, duration: 0.5, ease: 'power3.out', overwrite: 'auto' }); },
  });
  // Au clavier, chaque métier reste atteignable.
  const onFocus = (e: FocusEvent) => {
    const i = panels.indexOf((e.target as HTMLElement).closest('.tour__panel') as HTMLElement);
    if (i >= 0) window.scrollTo(0, st.start + (DIVE + ((i + 0.5) / panels.length) * (1 - DIVE)) * (st.end - st.start));
  };
  root.addEventListener('focusin', onFocus);

  const move = (e: PointerEvent) => { gsap.to(state, { mx: e.clientX / innerWidth - 0.5, my: e.clientY / innerHeight - 0.5, duration: 1.2, ease: 'power3.out', overwrite: 'auto' }); };
  root.addEventListener('pointermove', move);
  gsap.to(state, { intro: 1, duration: 2.4, ease: 'expo.out', scrollTrigger: { trigger: root, start: 'top 75%' } });

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(root);

  const smooth = gsap.parseEase('power2.inOut');
  const tick = (_t: number, delta: number) => {
    if (!visible) return;
    const p = state.p;
    const dive = smooth(Math.min(1, p / DIVE));
    const tour = Math.max(0, (p - DIVE) / (1 - DIVE));
    state.idle += delta * 0.00006 * (1 - dive * 0.7);
    const spin = state.idle + tour * Math.PI * 2 + (1 - state.intro) * 2.4;
    planes.forEach((pl) => { pl.uAngle.value = pl.base - spin; });

    // dehors -> dedans
    const out = portrait ? 16.5 : 11.4;
    camera.position.z = out + (1 - state.intro) * 9 + ((portrait ? 1.6 : 0.6) - out) * dive;
    camera.position.x = state.mx * 0.6;
    camera.position.y = -state.my * 0.4;
    tilt.rotation.x = 0.17 * (1 - dive) + state.my * 0.04;
    tilt.rotation.z = -0.09 * (1 - dive);
    tilt.rotation.y = state.mx * 0.12;
    tilt.position.y = (portrait ? -2.3 : -1.4) * (1 - dive) + (portrait ? 0.9 : 0.45) * dive;
    uNear.value = 8.5 + (3 - 8.5) * dive; uFar.value = 18 + (10 - 18) * dive;
    uDim.value = 0.08 * dive;
    rings.forEach((r, i) => { r.rotation.z = Math.sin(spin * 1.4 + i * 2.1) * 0.05; r.rotation.x = Math.cos(spin + i * 1.7) * 0.035; });
    renderer.render({ scene, camera });

    gsap.set(hero, { autoAlpha: 1 - Math.min(1, p / (DIVE * 0.55)), y: -90 * dive });
    const inside = p > DIVE * 0.8;
    hud.classList.toggle('is-on', inside);
    root.classList.toggle('is-inside', inside);
    deg.textContent = `${Math.round(tour * 360)}°`;
    needle.style.transform = `rotate(${tour * 360}deg)`;
    show(inside ? Math.min(panels.length - 1, Math.floor(tour * panels.length)) : -1);
  };
  gsap.ticker.add(tick);

  return () => {
    gsap.ticker.remove(tick);
    ro.disconnect(); io.disconnect();
    root.removeEventListener('pointermove', move); root.removeEventListener('focusin', onFocus);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    gl.canvas.remove();
  };
}
