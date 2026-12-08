/* 3D text inside the scene (team, 2026-12-05: «نص 3D بالمشهد»). Real extruded Archivo Black letters float in the room,
 * lit by the laptop (cool) and the lamp (warm), pop up one by one on the house spring while the camera orbits,
 * then the camera flies through them. Three.js via @remotion/three; the font is public/ArchivoBlack.typeface.json
 * (made once by scripts/ttf2json.mjs). */
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {Font, FontLoader} from 'three/examples/jsm/loaders/FontLoader.js';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';

import {Cam, IN, ip, OUT} from './lib';

const useFont = () => {
  const [font, setFont] = useState<Font | null>(null);
  const [handle] = useState(() => delayRender('3D font'));
  useEffect(() => {
    fetch(staticFile('ArchivoBlack.typeface.json'))
      .then((r) => r.json())
      .then((j) => {
        setFont(new FontLoader().parse(j));
        continueRender(handle);
      })
      .catch((e) => cancelRender(e));
  }, [handle]);
  return font;
};

export type Line3D = {text: string; at: number; accent?: boolean; y: number};

const Letters: React.FC<{font: Font; line: Line3D; size: number; depth: number}> = ({font, line, size, depth}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const data = font.data as unknown as {glyphs: Record<string, {ha: number}>; resolution: number};
  const glyphs = useMemo(() => {
    let x = 0;
    const out = line.text.split('').map((ch) => {
      const g = data.glyphs[ch];
      const adv = ((g?.ha ?? 300) * size) / data.resolution;
      const geo = ch === ' ' ? null : new TextGeometry(ch, {font, size, depth, curveSegments: 8, bevelEnabled: true, bevelThickness: size * 0.03, bevelSize: size * 0.022, bevelSegments: 3});
      geo?.translate(0, 0, -depth / 2);
      const item = {ch, x, adv, geo};
      x += adv + size * 0.05;
      return item;
    });
    return {items: out, width: x};
  }, [font, line.text, size, depth, data]);
  // [faces, sides]: darker sides so the extrusion reads as depth, not a doubled letter
  const mat = useMemo(
    () =>
      line.accent
        ? [
            new THREE.MeshStandardMaterial({color: '#a777ff', metalness: 0.35, roughness: 0.25, emissive: '#5a22d6', emissiveIntensity: 0.6}),
            new THREE.MeshStandardMaterial({color: '#2a0f6e', metalness: 0.6, roughness: 0.35}),
          ]
        : [
            new THREE.MeshStandardMaterial({color: '#ffffff', metalness: 0.05, roughness: 0.3, emissive: '#cfc8ff', emissiveIntensity: 0.18}),
            new THREE.MeshStandardMaterial({color: '#4a4766', metalness: 0.3, roughness: 0.4}),
          ],
    [line.accent],
  );
  return (
    <group position={[-glyphs.width / 2, line.y, 0]}>
      {glyphs.items.map((g, i) => {
        if (!g.geo) return null;
        const sp = spring({frame: f - line.at - i * 1.2, fps, config: {mass: 0.6, stiffness: 140, damping: 12}});
        // each letter stands up from lying face-down, pivoting on its baseline, and rises a little
        return (
          <group key={i} position={[g.x, -0.25 * (1 - sp), 0]} rotation={[(-Math.PI / 2) * (1 - sp), 0, 0]} scale={Math.max(0.001, sp)}>
            <mesh geometry={g.geo} material={mat} />
          </group>
        );
      })}
    </group>
  );
};

/** Drives the virtual camera: an orbit from the right with a dolly in, then a fly-through from `flyAt`. */
const Rig: React.FC<{dur: number; flyAt: number}> = ({dur, flyAt}) => {
  const f = useCurrentFrame();
  const {camera} = useThree();
  const t = ip(f, [0, flyAt], [0, 1], OUT);
  const fly = ip(f, [flyAt, dur], [0, 1], IN);
  const x = 1.5 - 2.1 * t;
  const z = 6.6 - 1.4 * t - 7.5 * fly;
  const y = 0.55 - 0.25 * t - 0.2 * fly;
  camera.position.set(x, y, z);
  camera.lookAt(0.15 * t, 0.15, 0 - 3 * fly);
  camera.updateProjectionMatrix();
  return null;
};

export const Text3DScene: React.FC<{lines: Line3D[]; size?: number; depth?: number; dur: number; flyAt: number; yaw?: number; pos?: [number, number, number]}> = ({lines, size = 0.5, depth = 0.22, dur, flyAt, yaw = -0.18, pos = [-0.35, 0, 0]}) => {
  const font = useFont();
  const {width, height} = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} camera={{fov: 34, position: [1.5, 0.55, 6.6]}} gl={{antialias: true, alpha: true}}>
      <Rig dur={dur} flyAt={flyAt} />
      <ambientLight intensity={0.35} color="#8fa6ff" />
      {/* the laptop: cool, low right */}
      <pointLight position={[2.6, -0.4, 2.0]} intensity={26} distance={12} color="#9fd0ff" />
      {/* the brass lamp: warm, high right */}
      <spotLight position={[3.2, 3.0, 2.2]} angle={0.7} penumbra={0.8} intensity={60} distance={14} color="#ffc489" />
      {/* a purple rim from behind */}
      <pointLight position={[-2.5, 1.4, -2.2]} intensity={30} distance={10} color="#9848FE" />
      <directionalLight position={[0.5, 1, 5]} intensity={1.4} color="#e6e9ff" />
      {font ? (
        <group position={pos} rotation={[0, yaw, 0]}>
          {lines.map((l, i) => (
            <Letters key={i} font={font} line={l} size={l.accent ? size * 1.18 : size} depth={depth} />
          ))}
        </group>
      ) : null}
    </ThreeCanvas>
  );
};

/* ---------- preview: the empty desk at night, ALFA's job line in 3D in the room ---------- */
export const T3D_LEN = 96;
const FLY = 74;
export const Preview3D: React.FC = () => {
  const f = useCurrentFrame();
  const fly = ip(f, [FLY, T3D_LEN], [0, 1], IN);
  const t = ip(f, [0, FLY], [0, 1], OUT);
  const kick = 0.045 * Math.exp(-f / 5);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* the plate follows the virtual camera a little: a slow push, a small pan against the orbit, then the rush */}
      <Cam s={1.08 + 0.05 * t + kick + 1.2 * fly * fly} x={-60 * (1 - t) + 30} blur={fly * 14} ox={900} oy={460}>
        <OffthreadVideo src={staticFile('leave-clip.mp4')} muted trimBefore={90} playbackRate={0.6} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Cam>
      {/* the screen's glow spills into the room */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 45% 40% at 78% 78%, rgba(120,190,255,.16), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{filter: fly > 0 ? `blur(${fly * 6}px)` : undefined}}>
        <Text3DScene
          dur={T3D_LEN}
          flyAt={FLY}
          size={0.3}
          depth={0.16}
          yaw={-0.34}
          pos={[-0.55, 0.2, -0.6]}
          lines={[
            {text: 'READING YOUR', at: 6, y: 0.4},
            {text: 'COMPETITORS', at: 13, y: -0.06, accent: true},
          ]}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: ip(f, [T3D_LEN - 5, T3D_LEN - 1], [0, 0.85], IN)}} />
    </AbsoluteFill>
  );
};
