import {
  ACESFilmicToneMapping,
  DirectionalLight,
  type Material,
  type Mesh,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { buildRobot } from './build-robot';
import { CAMERA, DESKTOP, POINTER, RENDER, ROBOT_COLORS } from './robot-constants';
import { createBlinker, follow, type Look, lookTarget, poseRobot, stepBlink } from './robot-pose';

export interface RobotScene {
  dispose: () => void;
}

/** Longest step the animation takes, so a tab that was in the background does not jump. */
const MAX_STEP_SECONDS = 0.1;

function addLights(scene: Scene) {
  const key = new DirectionalLight(ROBOT_COLORS.keyLight, 2.2);
  key.position.set(3, 4, 5);

  const left = new PointLight(ROBOT_COLORS.leftFill, 60, 14);
  left.position.set(-4, 2.5, -2);

  const right = new PointLight(ROBOT_COLORS.rightFill, 40, 14);
  right.position.set(4, 1, -2);

  scene.add(key, left, right);
}

function disposeTree(scene: Scene) {
  scene.traverse((object) => {
    const part = object as Mesh;

    part.geometry?.dispose();
    [part.material].flat().forEach((material: Material | undefined) => material?.dispose());
  });
}

/**
 * Builds the robot in `stage` and runs it: it turns toward the pointer, breathes and blinks. Rendering stops while
 * the stage is off screen or the tab is hidden. With reduced motion it draws one still frame.
 * Throws if WebGL is unavailable.
 */
export function createRobotScene(stage: HTMLElement): RobotScene {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, RENDER.maxPixelRatio));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = RENDER.exposure;

  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, { display: 'block', height: '100%', width: '100%' });
  stage.appendChild(canvas);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const roomEnvironment = new RoomEnvironment();
  const environment = pmrem.fromScene(roomEnvironment, 0.04);
  scene.environment = environment.texture;
  roomEnvironment.dispose();
  pmrem.dispose();

  const camera = new PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
  camera.position.set(...CAMERA.position);
  camera.lookAt(0, CAMERA.lookAtY, 0);
  addLights(scene);

  const rig = buildRobot();
  scene.add(rig.body);

  const desktop = window.matchMedia(DESKTOP.query);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const look: Look = { x: 0, y: 0 };
  const target: Look = { x: 0, y: 0 };
  const blinker = createBlinker();
  const headWorld = new Vector3();
  const startedAt = performance.now();
  let offsetX = 0;
  let lastMove = Number.NEGATIVE_INFINITY;
  let lastFrame = 0;
  let frame = 0;
  let onScreen = true;

  const still = () => motion.matches;
  const shouldRun = () => onScreen && document.visibilityState !== 'hidden' && !still();

  const draw = (seconds: number) => {
    poseRobot(rig, look, seconds, offsetX, still());
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    const step = Math.min((now - lastFrame) / 1000, MAX_STEP_SECONDS);
    lastFrame = now;

    const idle = now - lastMove > POINTER.idleMs;

    if (idle) {
      target.x = 0;
      target.y = 0;
    }
    const rate = idle ? POINTER.restRate : POINTER.followRate;
    look.x = follow(look.x, target.x, rate, step);
    look.y = follow(look.y, target.y, rate, step);
    stepBlink(blinker, rig, step);
    draw((now - startedAt) / 1000);
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    if (frame || !shouldRun()) {
      return;
    }
    lastFrame = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const sync = () => (shouldRun() ? start() : stop());

  const showStill = () => {
    look.x = 0;
    look.y = 0;
    target.x = 0;
    target.y = 0;
    rig.eyes[0].scale.y = 1;
    rig.eyes[1].scale.y = 1;
    draw(0);
  };

  const resize = () => {
    const { clientHeight: height, clientWidth: width } = stage;

    if (!width || !height) {
      return;
    }
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const visibleWidth =
      2 * camera.position.z * Math.tan((CAMERA.fov / 2) * (Math.PI / 180)) * camera.aspect;
    const wide = desktop.matches;
    const shift = camera.aspect > DESKTOP.wideAspect ? DESKTOP.shiftWide : DESKTOP.shiftNarrow;

    offsetX = wide ? visibleWidth * shift : 0;
    rig.body.scale.setScalar(
      wide ? Math.max(DESKTOP.minScale, Math.min(1, camera.aspect / DESKTOP.fullScaleAspect)) : 1,
    );

    if (still()) {
      showStill();
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!frame) {
      return;
    }
    const box = canvas.getBoundingClientRect();
    rig.head.getWorldPosition(headWorld).project(camera);
    const next = lookTarget(
      { x: event.clientX, y: event.clientY },
      {
        x: box.left + ((headWorld.x + 1) / 2) * box.width,
        y: box.top + ((1 - headWorld.y) / 2) * box.height,
      },
      box,
    );

    lastMove = performance.now();
    target.x = next.x;
    target.y = next.y;
  };

  const onMotionChange = () => {
    if (still()) {
      stop();
      showStill();
    } else {
      sync();
    }
  };

  const resizeObserver = new ResizeObserver(resize);
  const visibility = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1]?.isIntersecting ?? true;
    sync();
  });

  resize();
  resizeObserver.observe(stage);
  visibility.observe(stage);
  desktop.addEventListener('change', resize);
  motion.addEventListener('change', onMotionChange);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  if (still()) {
    showStill();
  } else {
    draw(0);
    start();
  }

  return {
    dispose() {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      desktop.removeEventListener('change', resize);
      motion.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onPointerMove);
      disposeTree(scene);
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
