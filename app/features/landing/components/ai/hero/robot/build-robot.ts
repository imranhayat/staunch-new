import {
  type BufferGeometry,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  type Material,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Path,
  Shape,
  SphereGeometry,
  TorusGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

import { createChestMarkGeometry } from './chest-mark';
import { ROBOT_COLORS } from './robot-constants';

/** The parts the animation moves, plus the root to place in the scene. */
export interface RobotRig {
  antenna: Group;
  arms: readonly [Group, Group];
  /** The whole figure; its position and scale place it in the stage. */
  body: Group;
  eyes: readonly [Mesh, Mesh];
  /** The screen contents (eyes), which slide a little against the head. */
  face: Group;
  halo: Mesh;
  head: Group;
  torso: Group;
}

function mesh(geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) {
  const part = new Mesh(geometry, material);
  part.position.set(x, y, z);

  return part;
}

function roundedRect(width: number, height: number, radius: number, path: Path = new Shape()) {
  const left = -width / 2;
  const bottom = -height / 2;

  path.moveTo(left + radius, bottom);
  path.lineTo(left + width - radius, bottom);
  path.quadraticCurveTo(left + width, bottom, left + width, bottom + radius);
  path.lineTo(left + width, bottom + height - radius);
  path.quadraticCurveTo(left + width, bottom + height, left + width - radius, bottom + height);
  path.lineTo(left + radius, bottom + height);
  path.quadraticCurveTo(left, bottom + height, left, bottom + height - radius);
  path.lineTo(left, bottom + radius);
  path.quadraticCurveTo(left, bottom, left + radius, bottom);

  return path;
}

/** A frame for the screen whose colour runs around it through `ringStops`. */
function createScreenRing() {
  const outer = roundedRect(1.5, 1.2, 0.32) as Shape;
  outer.holes.push(roundedRect(1.36, 1.06, 0.26, new Path()));

  const geometry = new ExtrudeGeometry(outer, { depth: 0.04, bevelEnabled: false });
  const stops = ROBOT_COLORS.ringStops.map((hex) => new Color(hex));
  const position = geometry.attributes.position;
  const colors: number[] = [];

  for (let i = 0; i < position.count; i++) {
    const turn = ((Math.atan2(position.getY(i), position.getX(i)) / Math.PI + 1) / 2) * 4;
    const index = Math.floor(turn) % 4;
    const color = stops[index].clone().lerp(stops[index + 1], turn - Math.floor(turn));

    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));

  return geometry;
}

export function buildRobot(): RobotRig {
  const shell = new MeshPhysicalMaterial({
    clearcoat: 0.6,
    clearcoatRoughness: 0.35,
    color: ROBOT_COLORS.shell,
    metalness: 0.05,
    roughness: 0.38,
  });
  const panel = new MeshPhysicalMaterial({
    clearcoat: 0.8,
    color: ROBOT_COLORS.panel,
    metalness: 0.4,
    roughness: 0.28,
  });
  const joint = new MeshStandardMaterial({
    color: ROBOT_COLORS.joint,
    metalness: 0.6,
    roughness: 0.5,
  });
  const accent = new MeshBasicMaterial({ color: ROBOT_COLORS.accent });
  const eyeMaterial = new MeshBasicMaterial({ color: ROBOT_COLORS.eye });

  const body = new Group();
  body.position.y = -1.05;

  const torso = new Group();
  body.add(torso);
  torso.add(mesh(new RoundedBoxGeometry(1.7, 1.5, 1.1, 6, 0.38), shell));
  torso.add(mesh(new RoundedBoxGeometry(1.1, 0.5, 0.2, 4, 0.1), panel, 0, 0.1, 0.52));
  torso.add(
    mesh(
      createChestMarkGeometry(),
      new MeshBasicMaterial({ color: ROBOT_COLORS.chestMark }),
      0,
      0.1,
      0.605,
    ),
  );
  torso.position.y = -0.55;

  const arms = [-1, 1].map((side) => {
    const arm = new Group();
    arm.position.set(side * 1.05, -0.2, 0);
    arm.add(mesh(new SphereGeometry(0.28, 24, 24), joint));
    arm.add(mesh(new CapsuleGeometry(0.17, 0.3, 8, 16), shell, side * 0.12, -0.38, 0));
    arm.add(mesh(new SphereGeometry(0.2, 20, 20), panel, side * 0.12, -0.78, 0));
    torso.add(arm);

    return arm;
  }) as unknown as RobotRig['arms'];

  [-1, 1].forEach((side) => {
    body.add(mesh(new CylinderGeometry(0.2, 0.22, 0.5, 20), joint, side * 0.42, -1.55, 0));
    body.add(
      mesh(new RoundedBoxGeometry(0.62, 0.22, 0.86, 5, 0.1), panel, side * 0.42, -1.86, 0.12),
    );
  });
  body.add(mesh(new CylinderGeometry(0.28, 0.34, 0.35, 24), joint, 0, 0.32, 0));

  const head = new Group();
  head.position.y = 1.15;
  body.add(head);
  head.add(mesh(new RoundedBoxGeometry(1.75, 1.45, 1.4, 8, 0.48), shell));
  head.add(mesh(new RoundedBoxGeometry(1.42, 1.12, 0.3, 6, 0.3), panel, 0, 0, 0.62));
  head.add(mesh(createScreenRing(), new MeshBasicMaterial({ vertexColors: true }), 0, 0, 0.78));

  const face = new Group();
  face.position.z = 0.8;
  head.add(face);
  const eyeGeometry = new CapsuleGeometry(0.1, 0.12, 6, 14);
  const eyes = [
    mesh(eyeGeometry, eyeMaterial, -0.28, 0.02, 0),
    mesh(eyeGeometry, eyeMaterial, 0.28, 0.02, 0),
  ] as const;
  face.add(...eyes);

  [-1, 1].forEach((side) => {
    const ear = new Group();
    ear.position.set(side * 0.93, 0, 0);
    ear.rotation.z = Math.PI / 2;
    ear.add(mesh(new CylinderGeometry(0.34, 0.34, 0.24, 32), panel));
    const ring = mesh(new TorusGeometry(0.2, 0.025, 12, 40), accent, 0, side * 0.13, 0);
    ring.rotation.x = Math.PI / 2;
    ear.add(ring);
    head.add(ear);
  });

  const antenna = new Group();
  antenna.position.set(0.35, 0.72, 0);
  head.add(antenna);
  antenna.add(mesh(new CylinderGeometry(0.025, 0.025, 0.4, 10), joint, 0, 0.2, 0));
  antenna.add(mesh(new SphereGeometry(0.075, 20, 20), accent, 0, 0.42, 0));
  const halo = mesh(
    new SphereGeometry(0.16, 20, 20),
    new MeshBasicMaterial({ color: ROBOT_COLORS.accent, opacity: 0.25, transparent: true }),
    0,
    0.42,
    0,
  );
  antenna.add(halo);

  return { antenna, arms, body, eyes, face, halo, head, torso };
}
