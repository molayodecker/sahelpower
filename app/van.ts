import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Model coordinates: nose at -X, passenger side at +Z, road at Y=0.
export function mountVan(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-3.65, 3.65, 2.65, -2.65, 0.1, 50);
  camera.position.set(0, 4.8, 11);
  camera.lookAt(0, 0, 0);
  const van = new T.Group();
  scene.add(van);
  van.position.y = -1.3;
  const paint = (color: string, metalness = 0.1) =>
    new T.MeshStandardMaterial({ color, metalness, roughness: 0.39 });
  const shell = paint("#343a40"),
    dark = paint("#101317"),
    rubber = paint("#070809"),
    silver = paint("#adbbc2", 0.35),
    glass = paint("#192f42", 0.42);
  const lime = new T.MeshBasicMaterial({ color: "#c8ff00" }),
    light = new T.MeshBasicMaterial({ color: "#fffbe1" }),
    red = paint("#ff3623");
  function mesh(
    g: T.BufferGeometry,
    m: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const a = new T.Mesh(g, m);
    a.position.set(x, y, z);
    van.add(a);
    return a;
  }
  function box(
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.03,
  ) {
    return mesh(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      m,
      x,
      y,
      z,
    );
  }
  function disk(
    m: T.Material,
    x: number,
    y: number,
    z: number,
    r: number,
    d: number,
  ) {
    const a = mesh(new T.CylinderGeometry(r, r, d, 40), m, x, y, z);
    a.rotation.x = Math.PI / 2;
    return a;
  }
  box(dark, 0, 0.54, 0, 5.48, 0.43, 2.12, 0.14);
  box(shell, 0, 0.98, 0, 5.55, 0.99, 2.14, 0.23);
  box(shell, 0.81, 1.65, 0, 3.93, 1.99, 2.14, 0.2);
  box(glass, -1.49, 1.78, 0, 1.62, 1.16, 2.04, 0.16);
  box(shell, -1.41, 2.35, 0, 1.7, 0.18, 2.11, 0.09);
  box(glass, -2.31, 1.86, 0, 0.18, 1.02, 2, 0.08).rotation.z = -0.32;
  box(shell, -2.53, 1.39, 0, 0.52, 0.22, 2.09, 0.09);
  box(dark, -2.765, 0.97, 0, 0.09, 0.51, 1.86);
  for (let i = 0; i < 4; i++)
    box(shell, -2.82, 0.79 + i * 0.09, 0, 0.02, 0.022, 1.4, 0);
  box(lime, -2.81, 1.16, 0, 0.06, 0.048, 1.85);
  box(light, -2.81, 0.66, 0, 0.035, 0.14, 0.5);
  box(dark, 2.78, 1.62, 0, 0.02, 1.85, 0.022, 0);
  // Printed side panels, shared by both sides.
  const print = document.createElement("canvas");
  print.width = 1024;
  print.height = 384;
  const ctx = print.getContext("2d")!;
  ctx.fillStyle = "#c8ff00";
  ctx.save();
  ctx.translate(0, 30);
  ctx.scale(3.6, 3.6);
  ctx.fill(
    new Path2D(
      "M12 45Q34 2 75 14Q90 18 104 15L64 41Q83 41 98 49Q76 86 36 76Q20 72 5 77L52 52L40 67L80 46L57 47L72 27L33 46Z",
    ),
  );
  ctx.restore();
  ctx.fillStyle = "white";
  ctx.font = "900 172px Arial,sans-serif";
  ctx.fillText("SAHEL", 400, 210, 610);
  ctx.font = "bold 80px Arial,sans-serif";
  ctx.fillText("P  O  W  E  R", 410, 310, 600);
  const map = new T.CanvasTexture(print);
  map.colorSpace = T.SRGBColorSpace;
  const decal = new T.MeshBasicMaterial({ map, transparent: true });
  for (const s of [-1, 1]) {
    mesh(
      new T.PlaneGeometry(3.05, 1.15),
      decal,
      0.78,
      1.87,
      s * 1.078,
    ).rotation.y = s < 0 ? Math.PI : 0;
    box(shell, -2.29, 1.86, s * 0.99, 0.11, 1.1, 0.11).rotation.z = -0.32;
    box(dark, -1.09, 1.53, s * 1.071, 0.025, 1.84, 0.025, 0);
    box(silver, -1.34, 1.32, s * 1.079, 0.29, 0.052, 0.04);
    box(dark, -2.19, 1.57, s * 1.14, 0.14, 0.1, 0.38);
    box(shell, -2.18, 1.69, s * 1.31, 0.19, 0.36, 0.18, 0.065);
    box(light, -2.774, 1.19, s * 0.78, 0.11, 0.16, 0.4, 0.05);
    box(red, 2.757, 1.11, s * 0.94, 0.09, 0.72, 0.13);
    box(lime, 0.09, 0.85, s * 1.079, 5.03, 0.095, 0.03);
    box(dark, 0.14, 0.38, s * 1.05, 2.03, 0.12, 0.26);
    box(dark, 0.8, 2.67, s * 0.82, 3.25, 0.09, 0.075);
    for (const x of [-1.77, 1.8]) {
      disk(dark, x, 0.58, s * 1.07, 0.64, 0.09);
      disk(rubber, x, 0.565, s * 1.06, 0.56, 0.38);
      disk(silver, x, 0.565, s * 1.26, 0.355, 0.03);
      disk(dark, x, 0.565, s * 1.29, 0.307, 0.04);
      for (let i = 0; i < 8; i++)
        box(shell, x, 0.565, s * 1.32, 0.56, 0.058, 0.022, 0).rotation.z =
          (i * Math.PI) / 8;
      disk(lime, x, 0.565, s * 1.34, 0.115, 0.04);
    }
  }
  box(silver, 0.94, 2.705, 0, 1.71, 0.17, 1.18, 0.07);
  for (let i = 0; i < 11; i++)
    box(dark, 0.32 + 0.123 * i, 2.796, 0, 0.065, 0.012, 0.89, 0);
  const key = new T.DirectionalLight(0xfff7e5, 3.3);
  key.position.set(-4, 7, 2);
  const rim = new T.DirectionalLight(0xc6eaff, 5);
  rim.position.set(3, 3, -4);
  scene.add(key, rim, new T.HemisphereLight(0xffffff, 0xb0b8ce, 1.65));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let angle = 0.67,
    goal = 0.67,
    frame = 0,
    visible = false,
    drag: number | undefined,
    start = 0,
    paused = false;
  function render() {
    cancelAnimationFrame(frame);
    if (!visible) return;
    const idle = !paused && !motion.matches && drag === undefined;
    const target =
      goal + (idle ? 0.15 * Math.sin(performance.now() * 0.00085) : 0);
    angle += (target - angle) * (motion.matches ? 1 : 0.13);
    van.rotation.y = angle;
    renderer.render(scene, camera);
    if (idle || Math.abs(goal - angle) > 0.002)
      frame = requestAnimationFrame(render);
  }
  const resize = new ResizeObserver(() => {
    const width = Math.min(
      1500,
      canvas.clientWidth * Math.min(devicePixelRatio, 2),
    );
    renderer.setSize(width, (width * 5.3) / 7.3, false);
    if (!visible) {
      van.rotation.y = angle;
      renderer.render(scene, camera);
    }
    render();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    render();
  });
  resize.observe(canvas);
  observer.observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = e.clientX;
    start = goal = angle;
  };
  canvas.onpointermove = (e) => {
    if (drag !== undefined) {
      goal = start + ((e.clientX - drag) * 6) / canvas.clientWidth;
      render();
    }
  };
  canvas.onlostpointercapture = () => {
    drag = undefined;
    render();
  };
  motion.addEventListener("change", render);
  return {
    turn(delta: number) {
      goal += delta;
      render();
    },
    pause(value: boolean) {
      if (value) goal = angle;
      paused = value;
      render();
    },
    dispose() {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", render);
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onlostpointercapture =
          null;
      van.children.forEach((child) => {
        if (child instanceof T.Mesh) {
          child.geometry.dispose();
          child.material.dispose();
        }
      });
      map.dispose();
      renderer.dispose();
    },
  };
}
