import type { RobotRig } from './build-robot';
import { BLINK, BREATH_RATE, POINTER } from './robot-constants';

export interface Look {
  x: number;
  y: number;
}

export interface Blinker {
  /** 1 right after a blink starts, down to 0. */
  phase: number;
  /** Seconds until the next blink. */
  timer: number;
}

const FRAMES_PER_SECOND = 60;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Where the pointer is relative to the head's centre on screen, in half-stage units.
 * It runs a little past 1 sideways so a cursor far to the side still turns the head fully.
 */
export function lookTarget(
  pointer: Look,
  headOnScreen: Look,
  stage: { height: number; width: number },
): Look {
  return {
    x: clamp((pointer.x - headOnScreen.x) / (stage.width * 0.5), -POINTER.limitX, POINTER.limitX),
    y: clamp(-(pointer.y - headOnScreen.y) / (stage.height * 0.5), -POINTER.limitY, POINTER.limitY),
  };
}

/** Moves `current` toward `target`; `rate` is the share covered per 60 Hz frame, so it holds at any frame rate. */
export function follow(current: number, target: number, rate: number, seconds: number) {
  return current + (target - current) * (1 - Math.pow(1 - rate, seconds * FRAMES_PER_SECOND));
}

/** Places every moving part for the given look and time. `still` freezes the breathing. */
export function poseRobot(
  rig: RobotRig,
  look: Look,
  seconds: number,
  offsetX: number,
  still: boolean,
) {
  const { antenna, arms, body, face, halo, head, torso } = rig;
  const breath = still ? 0 : Math.sin(seconds * BREATH_RATE);

  torso.scale.set(1 + 0.006 * breath, 1 + 0.014 * breath, 1 + 0.006 * breath);
  head.position.x = look.x * 0.12;
  head.position.y = 1.15 + 0.03 * breath;
  head.rotation.x = -look.y * 0.45 + 0.02 + 0.012 * breath;
  head.rotation.y = look.x * 0.75;
  head.rotation.z = -look.x * 0.06;
  torso.rotation.y = look.x * 0.28;
  body.position.x = offsetX + look.x * 0.1;
  face.position.x = look.x * 0.14;
  face.position.y = look.y * 0.1;
  arms[0].rotation.z = 0.012 * breath + look.x * 0.05;
  arms[1].rotation.z = -0.012 * breath + look.x * 0.05;
  antenna.rotation.z = -look.x * 0.25;
  halo.scale.setScalar(1 + 0.1 * Math.sin(seconds * BREATH_RATE));
}

export function createBlinker(): Blinker {
  return { phase: 0, timer: BLINK.firstDelay };
}

/** Advances the blink timer and shuts or opens the eyes. */
export function stepBlink(blinker: Blinker, rig: RobotRig, seconds: number) {
  blinker.timer -= seconds;

  if (blinker.timer < 0) {
    blinker.phase = 1;
    blinker.timer = BLINK.base + Math.random() * BLINK.spread;
  }
  blinker.phase = Math.max(0, blinker.phase - BLINK.step * seconds * FRAMES_PER_SECOND);

  const open = blinker.phase > 0 ? Math.max(BLINK.minScale, Math.abs(blinker.phase * 2 - 1)) : 1;
  rig.eyes[0].scale.y = open;
  rig.eyes[1].scale.y = open;
}
