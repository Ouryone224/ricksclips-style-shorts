// Example hook shot (4 s, 1080x1920): everything the skill asks for, working together.
// - f0 is already mid-action (the gardener is chewing, the sword is already up).
// - ONE protagonist with a physical action; the others react a few frames later.
// - The camera never stands still: one smooth "bell" push from wide to close, a 1-frame accent on the impact,
//   then a second bell that pulls back to reveal the consequence.
// - Fast action = anticipation 5 f, action 2 f, overshoot and settle; the blade wobbles after it stops.
// - Faces swap in 1 frame and hold; the protagonist looks at the lens.
// The direction itself lives in direction.ts (a pure function of the frame, shared with the collision check).
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { cameraAt, direct, makeWorld, type ShotProps } from "./direction";

const Scene: React.FC<{ p: ShotProps }> = ({ p }) => {
  const f = useCurrentFrame();
  const { scene, camera, gl } = useThree();
  const W = useMemo(makeWorld, []);
  // renderer: filmic tone mapping, real soft shadows
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.0;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = W.hall.scene.background; scene.fog = W.hall.scene.fog;
  if (!scene.children.includes(W.hall.scene)) scene.add(W.hall.scene);
  const cam = camera as THREE.PerspectiveCamera;
  cameraAt(f, cam, p);
  direct(f, W, cam, p);
  return null;
};

export const Shot: React.FC<ShotProps> = (p) => (
  // Colour like the reference: high contrast, saturated, warm, shadows without blue
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <AbsoluteFill style={{ filter: "saturate(1.22) contrast(1.08) brightness(1.02)" }}>
      <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 42, near: 0.05, far: 100 }} gl={{ antialias: true, preserveDrawingBuffer: true }}>
        <Scene p={p} />
      </ThreeCanvas>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(20,8,16,0.38) 100%)" }} />
  </AbsoluteFill>
);
