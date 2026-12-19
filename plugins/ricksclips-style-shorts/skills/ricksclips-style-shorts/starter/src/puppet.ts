// Card puppet in a 3D world: the reference-style character.
// - The head is a flat card that ALWAYS faces the camera. Faces swap in 1 frame and hold (never in-betweened).
// - The card is lit by the real scene lights through a bent normal, so its shadow side follows the lamps
//   as it walks past them, it receives world shadows and casts a card-shaped shadow.
// - The body is a flattened cylinder (a thick card): the clothes are painted on it and turn WITH it.
//   yaw really rotates everything below the head (torso, clothes, arms, hips, legs, feet) like a door
//   on its vertical axis, so in profile it narrows with perspective and the lamp-lit side changes. The head keeps facing you.
// - A fixed glossy highlight ("the shine") is painted on the head, hair and clothes, like the reference.
import * as THREE from "three";
import { makeCanvas } from "./anim";

export type Face = "calm" | "shock" | "grin" | "angry" | "chew" | "smug";
export type Pose = {
  yaw?: number;        // body turn in radians (0 = facing camera). Needs a reason in the scene.
  lean?: number;       // radians, forward/back lean of the whole card
  sx?: number; sy?: number; // squash and stretch (1 = rest)
  armL?: [number, number]; armR?: [number, number]; // shoulder, elbow in radians (0 = hanging)
  headTilt?: number;   // radians
  headDrop?: number;   // 0..1 pulls the head into the body (turtle)
};
export type PuppetOpts = {
  robe: string; trim: string; skin?: string; height?: number; seed?: number;
  hair?: "topknot" | "bald" | "cap"; hairColor?: string; wide?: number;
};

const INK = "#2b1b24"; // plum ink, never pure black

const canvas = makeCanvas;
// irregular ink stroke: the reference outline is hand-like, never a perfect vector line
function inkPath(g: CanvasRenderingContext2D, pts: [number, number][], w: number, seed: number) {
  g.strokeStyle = INK; g.lineJoin = "round"; g.lineCap = "round";
  for (let i = 0; i < pts.length - 1; i++) {
    const k = 0.8 + 0.4 * Math.abs(Math.sin(i * 1.7 + seed));
    g.lineWidth = w * k;
    g.beginPath(); g.moveTo(pts[i][0], pts[i][1]); g.lineTo(pts[i + 1][0], pts[i + 1][1]); g.stroke();
  }
}
function ellipsePts(cx: number, cy: number, rx: number, ry: number, n = 64, bean = 0): [number, number][] {
  const p: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 1 + bean * Math.sin(a) * 0.08; // bean head: a little wider at the jaw
    p.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry]);
  }
  return p;
}

function drawHead(face: Face, o: PuppetOpts): HTMLCanvasElement {
  const [c, g] = canvas(512, 512);
  const skin = o.skin ?? "#fbf7f2", s = o.seed ?? 1;
  const cx = 256, cy = 280, rx = 180, ry = 200;
  const p = ellipsePts(cx, cy, rx, ry, 72, 1);
  g.fillStyle = skin; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill();
  // soft painted tone on the lower face (3 skin tones at most)
  const gr = g.createLinearGradient(0, cy - ry, 0, cy + ry);
  gr.addColorStop(0.55, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(214,170,150,0.35)");
  g.fillStyle = gr; g.fill();
  // cheeks
  g.fillStyle = "rgba(240,150,150,0.35)";
  for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(cx + sx * 105, cy + 70, 34, 20, 0, 0, 7); g.fill(); }
  // hair
  if (o.hair !== "bald") {
    g.fillStyle = o.hairColor ?? "#2a2230";
    g.beginPath(); g.ellipse(cx, cy - ry + 50, rx * 0.95, 80, 0, Math.PI, 0); g.fill();
    if (o.hair === "topknot") { g.beginPath(); g.arc(cx, cy - ry - 18, 42, 0, 7); g.fill(); }
    if (o.hair === "cap") { g.fillRect(cx - rx * 0.9, cy - ry + 30, rx * 1.8, 34); }
  }
  inkPath(g, p, 9, s);
  // eyes
  const ey = cy - 10, ex = 70;
  const big = face === "shock" ? 1.35 : 1;
  for (const sx of [-1, 1]) {
    g.fillStyle = "#fff"; g.beginPath(); g.ellipse(cx + sx * ex, ey, 40 * big, 48 * big, 0, 0, 7); g.fill();
    inkPath(g, ellipsePts(cx + sx * ex, ey, 40 * big, 48 * big, 40), 6, s + sx);
    const px = face === "smug" ? sx * 6 + 10 : 0;
    g.fillStyle = INK; g.beginPath(); g.arc(cx + sx * ex + px, ey + 6, (face === "shock" ? 11 : 17), 0, 7); g.fill();
    if (face === "smug" || face === "chew") { g.fillStyle = skin; g.fillRect(cx + sx * ex - 46, ey - 56, 92, 46); inkPath(g, [[cx + sx * ex - 40, ey - 10], [cx + sx * ex + 40, ey - 10]], 7, s); }
    // brows
    const tilt = face === "angry" ? sx * 0.45 : face === "shock" ? -sx * 0.15 : 0;
    const by = ey - 72 * big;
    inkPath(g, [[cx + sx * ex - 34, by + tilt * 34 * sx], [cx + sx * ex + 34, by - tilt * 34 * sx]].map(([x, y]) => [x, y]) as [number, number][], 12, s);
  }
  // mouth
  const my = cy + 110;
  g.fillStyle = INK;
  if (face === "shock") { g.beginPath(); g.ellipse(cx, my, 30, 40, 0, 0, 7); g.fill(); }
  else if (face === "grin") { g.beginPath(); g.ellipse(cx, my - 10, 80, 46, 0, 0, Math.PI); g.fill(); g.fillStyle = "#fff"; g.fillRect(cx - 70, my - 10, 140, 18); }
  else if (face === "chew") { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(cx + 20, my, 46, 22, 0.2, 0, 7); g.fill(); inkPath(g, ellipsePts(cx + 20, my, 46, 22, 30), 6, s); g.fillStyle = "rgba(240,150,150,0.5)"; g.beginPath(); g.arc(cx + 120, my - 10, 38, 0, 7); g.fill(); }
  else if (face === "angry") inkPath(g, [[cx - 50, my + 10], [cx, my - 6], [cx + 50, my + 10]], 10, s);
  else inkPath(g, [[cx - 40, my], [cx, my + 12], [cx + 40, my]], 9, s);
  // sweat drop on shock
  if (face === "shock") { g.fillStyle = "#9fd8ff"; g.beginPath(); g.moveTo(cx + 170, cy - 120); g.quadraticCurveTo(cx + 200, cy - 60, cx + 170, cy - 50); g.quadraticCurveTo(cx + 140, cy - 60, cx + 170, cy - 120); g.fill(); }
  // THE SHINE: fixed glossy highlight, same place in every frame
  g.fillStyle = "rgba(255,255,255,0.85)";
  g.beginPath(); g.ellipse(cx - 95, cy - 120, 34, 16, -0.6, 0, 7); g.fill();
  g.beginPath(); g.ellipse(cx - 130, cy - 95, 8, 6, -0.6, 0, 7); g.fill();
  return c;
}

function drawRobe(o: PuppetOpts): HTMLCanvasElement {
  // drawn as the UNWRAPPED cylinder: x = angle around the body (0..2PI), front is the middle
  const [c, g] = canvas(1024, 512);
  g.fillStyle = o.robe; g.fillRect(0, 0, 1024, 512);
  // painted variation (3-5 tones), never a flat colour
  for (let i = 0; i < 60; i++) {
    g.fillStyle = `rgba(${i % 2 ? "255,255,255" : "0,0,0"},0.035)`;
    g.fillRect((i * 97) % 1024, (i * 53) % 512, 120, 60);
  }
  // front opening and sash: they slide around when the body turns
  g.fillStyle = o.trim; g.fillRect(492, 0, 40, 512); g.fillRect(0, 250, 1024, 46);
  // a repeated motif makes the turn readable
  g.fillStyle = "rgba(255,230,160,0.55)";
  for (let x = 40; x < 1024; x += 128) for (let y = 360; y < 512; y += 90) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); }
  // folds
  g.strokeStyle = "rgba(0,0,0,0.18)"; g.lineWidth = 6;
  for (let x = 64; x < 1024; x += 128) { g.beginPath(); g.moveTo(x, 300); g.lineTo(x + 10, 512); g.stroke(); }
  // shine stripe on the cloth
  g.fillStyle = "rgba(255,255,255,0.22)"; g.fillRect(380, 20, 26, 220);
  // ink rim top and bottom
  g.fillStyle = INK; g.fillRect(0, 0, 1024, 8); g.fillRect(0, 504, 1024, 8);
  return c;
}

function cardMaterial(tex: THREE.Texture, bend: number) {
  // emissiveMap keeps faces white and luminous like the reference; the lit part adds the moving shadow side
  const m = new THREE.MeshLambertMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.42, alphaTest: 0.5, side: THREE.DoubleSide });
  // Bend the flat card's normal into a dome, so real lights shade it like a ball:
  // the shadow side follows the lamp and moves as the character walks past it.
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
      { vec2 q = (vMapUv - 0.5) * 2.0; normal = normalize(normal + vec3(q.x * ${bend.toFixed(2)}, q.y * ${(bend * 0.8).toFixed(2)}, 0.0)); }`,
    );
  };
  return m;
}
function shadowMats(tex: THREE.Texture) {
  // card-shaped shadows (not a rectangle) for both spot/directional and point lights
  return {
    depth: new THREE.MeshDepthMaterial({ map: tex, alphaTest: 0.5, depthPacking: THREE.RGBADepthPacking }),
    dist: new THREE.MeshDistanceMaterial({ map: tex, alphaTest: 0.5 }),
  };
}

export class Puppet {
  group = new THREE.Group();     // placed on the floor, yaw toward camera every frame
  private card = new THREE.Group();
  private torso = new THREE.Group(); // everything below the head: turns with yaw
  private head: THREE.Mesh;
  private body: THREE.Mesh;
  private arms: { up: THREE.Mesh; lo: THREE.Mesh; hand: THREE.Mesh; pivot: THREE.Group; elbow: THREE.Group }[] = [];
  private faces: Record<string, THREE.Texture> = {};
  private robeTex: THREE.CanvasTexture;
  readonly H: number;
  hand: THREE.Group[] = [];       // attach props here (hand[1] = right hand)

  constructor(public o: PuppetOpts) {
    const H = (this.H = o.height ?? 1.7), W = o.wide ?? 1;
    for (const f of ["calm", "shock", "grin", "angry", "chew", "smug"] as Face[]) {
      const t = new THREE.CanvasTexture(drawHead(f, o)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      this.faces[f] = t;
    }
    const headS = H * 0.42;
    const hm = cardMaterial(this.faces.calm, 0.9);
    this.head = new THREE.Mesh(new THREE.PlaneGeometry(headS, headS), hm);
    const hs = shadowMats(this.faces.calm);
    this.head.customDepthMaterial = hs.depth; this.head.customDistanceMaterial = hs.dist;
    this.head.position.y = H * 0.74; this.head.castShadow = true; this.head.receiveShadow = true;

    this.robeTex = new THREE.CanvasTexture(drawRobe(o));
    this.robeTex.colorSpace = THREE.SRGBColorSpace; this.robeTex.wrapS = THREE.RepeatWrapping;
    // full cylinder, flattened front-to-back: the whole wrapped robe (front opening in the middle of the texture faces +z)
    const bodyH = H * 0.46, r = H * 0.17 * W;
    const geo = new THREE.CylinderGeometry(r * 0.78, r * 1.28, bodyH, 48, 1, false, -Math.PI, Math.PI * 2); // robe flares to the hem
    this.body = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: this.robeTex, emissiveMap: this.robeTex, emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.12, side: THREE.DoubleSide }));
    this.body.position.y = H * 0.33; this.body.castShadow = true; this.body.receiveShadow = true;
    this.body.scale.z = 0.38; // flattened: still a card, so in profile it reads as a thin side, not a doll

    // legs: thin ink sticks with small feet, planted on the floor
    const legM = new THREE.MeshLambertMaterial({ color: INK });
    for (const sx of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(H * 0.016, H * 0.016, H * 0.12, 8), legM);
      leg.position.set(sx * r * 0.4, H * 0.06, 0); leg.castShadow = true; this.torso.add(leg);
      const foot = new THREE.Mesh(new THREE.SphereGeometry(H * 0.035, 12, 8), legM);
      foot.scale.set(1, 0.6, 1.7); foot.position.set(sx * r * 0.4, H * 0.012, H * 0.03); foot.castShadow = true; this.torso.add(foot); // toes point where the body faces: sideways in profile
    }
    // arms: sleeve (robe colour) + dot hand
    const sleeve = new THREE.MeshLambertMaterial({ color: o.robe });
    const skinM = new THREE.MeshLambertMaterial({ color: o.skin ?? "#fbf7f2" });
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group(); pivot.position.set(sx * r * 0.95, H * 0.52, 0.03);
      const up = new THREE.Mesh(new THREE.CapsuleGeometry(H * 0.034, H * 0.13, 4, 10), sleeve); up.position.y = -H * 0.08;
      const elbow = new THREE.Group(); elbow.position.y = -H * 0.16;
      const lo = new THREE.Mesh(new THREE.CapsuleGeometry(H * 0.04, H * 0.11, 4, 10), sleeve); lo.position.y = -H * 0.07; // sleeve widens to the cuff
      const hand = new THREE.Mesh(new THREE.SphereGeometry(H * 0.052, 16, 12), skinM); hand.position.y = -H * 0.15; // round dot hand
      const hg = new THREE.Group(); hg.position.copy(hand.position);
      for (const m of [up, lo, hand]) m.castShadow = true;
      elbow.add(lo, hand, hg); pivot.add(up, elbow); this.torso.add(pivot); // near arm swings in front, far arm goes behind
      this.arms.push({ up, lo, hand, pivot, elbow }); this.hand.push(hg);
    }
    this.torso.add(this.body);
    this.card.add(this.torso, this.head);
    // INK OUTLINE on body and sleeves (inverted hull): the hand-drawn contour of the reference style
    const ink = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
    const hull = (m: THREE.Mesh, k: number) => { const o = new THREE.Mesh(m.geometry, ink); o.scale.setScalar(k); m.add(o); };
    hull(this.body, 1.05);
    for (const a of this.arms) { hull(a.up, 1.18); hull(a.lo, 1.18); hull(a.hand, 1.14); }
    this.group.add(this.card);
  }

  /** Hands and the actor's size, for the collision check. */
  get handMeshes() { return this.arms.map((a) => a.hand); }
  get halfWidth() { return this.H * 0.17 * (this.o.wide ?? 1); }

  setFace(f: Face) {
    const m = this.head.material as THREE.MeshLambertMaterial;
    if (m.map !== this.faces[f]) {
      m.map = this.faces[f]; m.emissiveMap = this.faces[f];
      (this.head.customDepthMaterial as THREE.MeshDepthMaterial).map = this.faces[f];
      (this.head.customDistanceMaterial as THREE.MeshDistanceMaterial).map = this.faces[f];
    }
  }

  /** Call every frame after posing: keeps the card facing the camera and applies the pose. */
  update(camera: THREE.Camera, p: Pose = {}) {
    const wp = this.group.getWorldPosition(new THREE.Vector3());
    const cp = camera.getWorldPosition(new THREE.Vector3());
    this.group.rotation.y = Math.atan2(cp.x - wp.x, cp.z - wp.z); // card faces camera (Z only, like a turntable)
    const yaw = p.yaw ?? 0;
    this.torso.rotation.y = yaw; // a real turn: body, clothes, arms, hips, legs and feet rotate together; the head stays
    this.card.rotation.x = p.lean ?? 0;
    this.card.scale.set(p.sx ?? 1, p.sy ?? 1, 1);
    this.head.rotation.z = p.headTilt ?? 0;
    this.head.position.y = this.H * (0.74 - 0.12 * (p.headDrop ?? 0));
    const A = [p.armL ?? [-0.15, -0.1], p.armR ?? [0.15, 0.1]]; // left: negative = outward; right: positive = outward, ~2.8 = overhead
    this.arms.forEach((a, i) => { a.pivot.rotation.z = A[i][0]; a.elbow.rotation.z = A[i][1]; });
  }
}
