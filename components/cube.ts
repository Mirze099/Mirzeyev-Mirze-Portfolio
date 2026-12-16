import {
  Group,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const vertexShader = `
  varying vec3 positionLocal, surfaceNormal, toEye;
  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.);
    positionLocal = position;
    surfaceNormal = normalMatrix * normal;
    toEye = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const fragmentShader = `
  varying vec3 positionLocal, surfaceNormal, toEye;
  uniform vec3 cell;
  uniform float heat;

  float segment(vec2 p, vec2 a, vec2 b) {
    vec2 axis = b - a;
    return length(p - a - axis * clamp(dot(p-a, axis)/dot(axis, axis),0.,1.));
  }

  void main() {
    vec3 p = positionLocal;
    vec3 n = normalize(surfaceNormal);
    vec3 eye = normalize(toEye);
    vec3 r = reflect(-eye,n);
    vec3 pos = cell+p;
    vec3 a = abs(pos);
    float edge = max(a.x,max(a.y,a.z));
    float inside = 1. - smoothstep(1.435,1.50,edge);
    float rim = pow(1. - max(dot(eye,n),0.),3.);
    float noise = fract(sin(dot(floor(pos.xy*500.+pos.z*61.),vec2(12.9898,78.233))) * 43758.545);
    vec3 metal = vec3(.065,.067,.080) + .024 * noise;
    // Reflections of softboxes, a thin overhead strip and warm backlight.
    float softbox = smoothstep(.32,1.,dot(r,normalize(vec3(-.7,.84,-.45))));
    float band = 1. - smoothstep(.018,.14,abs(r.y-.56));
    float highlight = pow(max(0.,dot(r,normalize(vec3(.44,.85,.4)))),12.);
    metal += vec3(.85,.90,1.)*(softbox*.56 + band*.40 + highlight*.68 + rim*.6);
    metal += .12 * max(n.y,0.) + .025 * pos.y;
    metal += vec3(.76,.16,.05) * pow(max(dot(r,normalize(vec3(.9,-.45,.04))),0.),6.);
    vec3 inner = vec3(1.,.18,.022) * (1.1 + heat);
    inner += vec3(.42,.38,.14) * smoothstep(.13,.44,1.5-edge);
    float depth = 1.5 - edge;
    float groove = smoothstep(.072,.085,depth)*(1.-smoothstep(.10,.12,depth));
    vec3 color = mix(metal, inner*(1.-.72*groove), inside);
    vec3 gap = abs(abs(pos)-.5);
    float seam = min(gap.x,min(gap.y,gap.z));
    color += vec3(1.,.19,.025) * exp(-16.*seam) * (.4+heat);
    // Recessed trim on the outer plates.
    vec3 b = abs(p);
    float side = b.x+b.y+b.z-max(b.x,max(b.y,b.z))-min(b.x,min(b.y,b.z));
    color *= 1. - .49 * (1.-smoothstep(.001,.008,abs(side-.397))) * (1.-inside);
    if (cell.z == 1. && cell.x == 0. && cell.y == 0. && p.z > .49) {
      vec2 uv = vec2(abs(p.x), p.y);
      float bracket = segment(vec2(uv.x,abs(uv.y)),vec2(.269,.0),vec2(.156,.11));
      float slash = segment(p.xy,vec2(-.047,-.173),vec2(.047,.173));
      float glyph = min(bracket,slash);
      color += vec3(.82,.14,.014)*exp(-glyph*19.);
      color = mix(vec3(1.,.91,.78),color,smoothstep(.022,.034,glyph));
    }
    gl_FragColor = vec4(color,1.);
  }
`;

export function mountCube(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const camera = new PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.z = 10.6;
  const scene = new Scene();
  const group = new Group();
  scene.add(group);
  const geometry = new RoundedBoxGeometry(1, 1, 1, 5, 0.093);
  const heat = { value: 0.15 };
  const blocks: Mesh<typeof geometry, ShaderMaterial>[] = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        const cell = new Vector3(x, y, z);
        const material = new ShaderMaterial({
          vertexShader,
          fragmentShader,
          uniforms: { cell: { value: cell }, heat },
        });
        const block = new Mesh(geometry, material);
        group.add(block);
        blocks.push(block);
      }
    }
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const paused = () => reduced.matches || document.documentElement.classList.contains("paused");
  let active = true;
  let frame = 0;
  let last = 0;
  let time = 0;
  let yaw = 0;
  let pitch = 0;
  let drag = 0;
  let start = 0;
  let hovered = false;
  let spread = 0;

  function render(now: number) {
    if (!active || context?.isContextLost()) return;
    const still = paused();
    if (now - last >= 30 || still) {
      if (!still) time += Math.min(now - last, 70) / 1000;
      last = now;
      const ease = still ? 1 : 0.09;
      spread += ((hovered ? 1 : 0) - spread) * ease;
      group.rotation.order = "YXZ";
      group.rotation.y +=
        (-0.64 + drag + yaw + 0.14 * Math.sin(time * 0.52) - group.rotation.y) * ease;
      group.rotation.x += (0.46 + pitch + 0.09 * Math.sin(time * 0.74) - group.rotation.x) * ease;
      group.rotation.z = -0.16 + 0.08 * Math.sin(time * 0.45);
      group.position.y = 0.09 * Math.sin(time * 1.3);
      heat.value = 0.22 + 0.13 * Math.sin(time * 2) + 0.32 * spread;
      const spacing = 1.084 + 0.025 * Math.sin(time * 1.6) + spread * 0.135;
      for (const block of blocks) {
        const cell = block.material.uniforms.cell.value;
        block.position.copy(cell).multiplyScalar(spacing);
        block.rotation.y = cell.y * (0.035 + 0.045 * Math.sin(time * 0.85) + spread * 0.105);
        block.position.applyAxisAngle(vertical, block.rotation.y);
      }
      renderer.render(scene, camera);
      if (!canvas.dataset.ready) canvas.dataset.ready = "true";
    }
    if (!still) frame = requestAnimationFrame(render);
  }

  const vertical = new Vector3(0, 1, 0);
  group.rotation.set(0.46, -0.64, -0.16);
  function refresh() {
    cancelAnimationFrame(frame);
    last = -40;
    frame = requestAnimationFrame(render);
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(1280, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    if (!size) return;
    renderer.setSize(size, size, false);
    refresh();
  });
  const observer = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    refresh();
  });
  function down(event: PointerEvent) {
    canvas.setPointerCapture(event.pointerId);
    start = event.clientX - drag * 125;
    hovered = true;
  }
  function move(event: PointerEvent) {
    if (canvas.hasPointerCapture(event.pointerId)) {
      drag = (event.clientX - start) / 125;
      if (paused()) refresh();
    } else if (!paused() && event.pointerType === "mouse") {
      hovered = true;
      yaw = (event.offsetX / canvas.clientWidth - 0.5) * 0.85;
      pitch = (event.offsetY / canvas.clientHeight - 0.5) * 0.58;
    }
  }
  function leave() {
    hovered = false;
    yaw = pitch = 0;
    if (paused()) refresh();
  }
  function lost() {
    delete canvas.dataset.ready;
  }
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("lostpointercapture", leave);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", refresh);
  reduced.addEventListener("change", refresh);
  const playback = new MutationObserver(refresh);
  playback.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  resize.observe(canvas);
  observer.observe(canvas);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    playback.disconnect();
    reduced.removeEventListener("change", refresh);
    canvas.removeEventListener("pointerdown", down);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("lostpointercapture", leave);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", refresh);
    geometry.dispose();
    for (const block of blocks) block.material.dispose();
    renderer.dispose();
  };
}
