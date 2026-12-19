// The DIRECTION of the shot as a pure function of the frame: camera + every character.
// The render (Shot.tsx) and the collision check (checks/collisions.ts) both call this,
// so what the check tests is exactly what you see.
import * as THREE from "three";
import { buildHall } from "./world";
import { Puppet, type Face } from "./puppet";
import { hit, idle, lerp, span, wobble } from "./anim";

export const DURATION = 120;

/** The props you can drag in Remotion Studio (schema in Root.tsx). The defaults give the shot exactly as designed. */
export type ShotProps = {
  bodyTurn: number;    // 0..1: turns the gardener's body like a door (the head keeps facing you, the robe pattern slides)
  lampX: number;       // X of the left lantern in metres: the face shadows follow it
  cameraAngle: number; // degrees: orbits the camera around what it looks at
};
export const DEFAULT_PROPS: ShotProps = { bodyTurn: 0, lampX: -1.5, cameraAngle: 0 };
const DROP = 27;           // first frame of the sword's anticipation
const IMPACT = DROP + 7;   // the blade stops at the neck

function makeSword() {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: "#dfe6ee", metalness: 0.85, roughness: 0.22 });
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.018), steel); blade.position.y = -0.6;
  const edge = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.95, 0.02), new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#ffffff", emissiveIntensity: 0.4 }));
  edge.position.set(0.055, -0.6, 0);
  const guard = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 16), new THREE.MeshStandardMaterial({ color: "#c8902c", metalness: 0.7, roughness: 0.3 }));
  guard.rotation.x = Math.PI / 2; guard.position.y = -0.1;
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.2, 10), new THREE.MeshStandardMaterial({ color: "#5a1a14" }));
  g.add(blade, edge, guard, grip);
  g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.castShadow = true; });
  blade.userData.moving = "sword";
  return g;
}

/** Build the set and the cast ONCE. */
export function makeWorld() {
  const hall = buildHall();
  const gardener = new Puppet({ robe: "#3a6fc4", trim: "#e8c25a", hair: "topknot", height: 1.5, seed: 2 });
  const exec = new Puppet({ robe: "#2a2a34", trim: "#b8262a", hair: "bald", height: 1.95, seed: 5, wide: 1.25 });
  const official = new Puppet({ robe: "#7b3fa8", trim: "#f0c040", hair: "cap", hairColor: "#1c1c24", height: 1.75, seed: 8 });
  gardener.group.position.set(0, 0, 0.6);
  exec.group.position.set(0.85, 0, 1.0);
  official.group.position.set(-1.7, 0, -0.4);
  gardener.group.userData.actor = "gardener"; exec.group.userData.actor = "executioner"; official.group.userData.actor = "official";
  const sword = makeSword(); exec.hand[1].add(sword);
  for (const p of [gardener, exec, official]) hall.scene.add(p.group);
  return { hall, gardener, exec, official, sword, actors: [gardener, exec, official] };
}
export type World = ReturnType<typeof makeWorld>;

/** CAMERA: bell 1 (push in, f0-48), 1-frame accent on the impact, bell 2 (pull back to reveal, f70-112). */
export function cameraAt(f: number, cam: THREE.PerspectiveCamera, p: ShotProps = DEFAULT_PROPS) {
  const a = span(f, -14, 66), b = span(f, 66, 116); // f0 is already mid-move // two bells back to back: the camera never rests
  const pos = new THREE.Vector3(lerp(0.9, 0.3, a), lerp(1.55, 1.15, a), lerp(6.6, 4.1, a));
  pos.lerp(new THREE.Vector3(-0.4, 1.7, 6.0), b);
  const look = new THREE.Vector3(lerp(0.45, 0.32, a), lerp(1.05, 0.92, a), 0.5).lerp(new THREE.Vector3(-0.3, 1.1, 0), b);
  pos.z -= 0.004 * f;                                    // slow drift: never a dead camera
  if (p.cameraAngle) pos.sub(look).applyAxisAngle(new THREE.Vector3(0, 1, 0), (p.cameraAngle * Math.PI) / 180).add(look);
  cam.position.copy(pos); cam.lookAt(look);
  cam.fov = 42 * (1 - (f === IMPACT ? 0.022 : 0));      // 1-frame accent (+2.2 % zoom) on the impact
  cam.updateProjectionMatrix();
}

/** Every character, every frame. Each line has a reason in the scene. */
export function direct(f: number, W: World, cam: THREE.Camera, p: ShotProps = DEFAULT_PROPS) {
  W.hall.setLampX(p.lampX);
  // EXECUTIONER: sword held high, anticipation, 2-frame drop, stops at the neck, the tip wobbles
  const h = hit(f, DROP, { antic: 5, act: 2, settle: 9, dip: 0.18, over: 0.06 });
  const up = 3.0 + 0.14 * Math.sin(f * 0.35);              // held overhead, swaying to threaten
  const down = 5.4;                                      // points left: the blade stops level in front of the gardener's chest, under his chin
  W.exec.setFace(f < DROP ? "smug" : f < DROP + 30 ? "angry" : "grin");
  const laugh = f > IMPACT + 12 ? Math.abs(Math.sin((f - IMPACT - 12) * 0.55)) : 0; // he laughs: shoulders bounce
  W.exec.update(cam, { armR: [up + (down - up) * h + 0.05 * wobble(f, IMPACT), 0.05 - 0.45 * h], armL: [0.3 + 0.25 * laugh, 0.9], lean: -0.04 * h - 0.05 * laugh, sy: 1 + 0.035 * laugh, yaw: -0.5 });
  W.sword.rotation.z = 0.05 * wobble(f, IMPACT, 0.8, 9);

  // GARDENER (protagonist): chewing from f0 (mid-action), freezes, pulls his head in like a turtle, looks at the lens
  const chew = f < IMPACT && Math.floor(f / 8) % 2 === 0;
  const face: Face = f < IMPACT ? (chew ? "chew" : "calm") : f < IMPACT + 40 ? "shock" : "smug";
  W.gardener.setFace(face);
  const turtle = f < IMPACT ? 0 : hit(f, IMPACT - 2, { antic: 2, act: 2, settle: 8, dip: 0, over: 0.3 });
  W.gardener.update(cam, {
    headDrop: 0.55 * turtle - (f > IMPACT + 22 ? 0.12 * span(f, IMPACT + 22, IMPACT + 30) : 0), sy: f < IMPACT ? 1 + 0.045 * Math.sin(f * 0.8) : 1 - 0.06 * turtle,
    armL: [-0.15 - 0.35 * turtle, 1.3 + 0.6 * turtle], armR: [0.15 + 0.35 * turtle, -1.3 - 0.6 * turtle], headTilt: f < IMPACT ? 0.09 * Math.sin(f * 0.4) : 0.04 * idle(f, 2), // chewing makes the head rock
    yaw: 1.4 * p.bodyTurn, // the bodyTurn prop: 0 = facing you (the designed shot)
  });

  // OFFICIAL: reacts 9 frames after the impact (chain reaction), leans in and points
  const r = f < IMPACT + 6 ? 0 : hit(f, IMPACT + 6, { antic: 3, act: 3, settle: 10, over: 0.2 });
  W.official.setFace(f < IMPACT + 6 ? "calm" : "shock");
  W.official.update(cam, { lean: 0.12 * r, armR: [0.3 + 1.2 * r, 0.6], armL: [-0.2, -0.2], yaw: 0.35 * r, headTilt: 0.03 * idle(f, 8) });

  W.hall.updateDust(f);
}
