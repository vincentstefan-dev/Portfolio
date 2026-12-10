import type { AsciiScene } from "./asciiSettings";

export type Sample = { x: number; y: number; radius: number; angle: number; seed: number };
export type Frame = {
  t: number;
  moon: number;
  lens: number;
  shell: number;
  binaryX: number;
  binaryY: number;
  shipDistance: number;
  enginePulse: number;
  streaks: { x: number; y: number; fade: number }[];
};

const gaussian = (value: number, spread: number) => Math.exp(-((value / spread) ** 2));

function pulsar({ x, y, radius }: Sample, frame: Frame) {
  const turn = frame.t * .44;
  const beam = Math.abs(x * Math.sin(turn) - y * Math.cos(turn));
  const along = Math.abs(x * Math.cos(turn) + y * Math.sin(turn));
  const pulse = .66 + .34 * Math.cos(frame.t * 2.8);
  return 1.25 * gaussian(radius, .07) + .25 * gaussian(radius, .21)
    + pulse * gaussian(beam, .024 + along * .066) * gaussian(along, .88) * Math.min(1, along * 8)
    + .26 * gaussian(Math.hypot(x, y * 1.8) - .42, .026);
}

function meteors({ x, y }: Sample, frame: Frame) {
  let light = 0;
  for (const streak of frame.streaks) {
    const dx = x - streak.x;
    const dy = y - streak.y;
    const along = dx * .84 + dy * .54;
    const across = dy * .84 - dx * .54;
    if (along < -.74 || along > .06 || Math.abs(across) > .09) continue;
    light += streak.fade * (gaussian(along, .04) + .65 * gaussian(along, .35))
      * gaussian(across, .023) * (along > 0 ? gaussian(along, .04) : 1);
  }
  return light;
}

function eclipse({ x, y, radius, angle }: Sample, frame: Frame) {
  const occulter = Math.hypot(x - frame.moon, y);
  const rays = .70 + .17 * Math.cos(angle * 13 + frame.t * .32)
    + .13 * Math.sin(angle * 29 - radius * 9);
  const corona = (.69 * gaussian(radius - .46, .029) + .31 * gaussian(radius - .52, .16)) * rays;
  const crescent = radius < .47 ? .48 * gaussian(radius - .41, .15) : 0;
  if (occulter < .445) return { light: 0, shadow: true };
  return corona + crescent;
}

function lensing({ x, y, seed }: Sample, frame: Frame) {
  const dx = x - frame.lens;
  const radius = Math.hypot(dx, y);
  const angle = Math.atan2(y, dx);
  if (radius < .20) return { light: 0, shadow: true };
  const arc = Math.max(0, Math.cos(angle * 2 + frame.t * .55)) ** 2;
  const knots = .72 + .28 * Math.sin(angle * 17 - frame.t * 1.7);
  return gaussian(radius - .43, .025) * (.22 + .82 * arc) * knots
    + .16 * gaussian(radius - .48, .11)
    + (seed > .94 ? .46 * gaussian(radius - .43, .09) : 0);
}

function remnant({ radius, angle, seed }: Sample, frame: Frame) {
  const ripple = .09 * Math.sin(angle * 5 + frame.t * .32)
    + .045 * Math.cos(angle * 13 - frame.t * .21);
  const filament = Math.sin(angle * 17 + radius * 21 - frame.t * .4) ** 2;
  const shell = radius - frame.shell - ripple;
  return gaussian(shell, .085) * (.22 + .45 * filament + .28 * seed)
    + .36 * gaussian(shell + .13, .065) * (1 - filament)
    + .28 * gaussian(radius, .25);
}

function aurora({ x, y }: Sample, frame: Frame) {
  const horizon = 1.38 - Math.sqrt(Math.max(0, 1.12 ** 2 - x ** 2));
  if (Math.abs(x) < 1.12 && y > horizon) {
    return { light: .36 * gaussian(y - horizon, .021), shadow: true };
  }
  const envelope = gaussian(x, .92);
  const ripple = .065 * Math.sin(x * 7 - frame.t * .53) + .042 * Math.sin(x * 15 + frame.t * .7);
  const ridge = y - horizon + .19 - ripple;
  const folds = .57 + .43 * Math.cos(x * 26 + frame.t * .7) ** 2;
  if (Math.abs(x) > 1.12) return 0;
  return envelope * folds * (.69 * gaussian(ridge, .039) + .39 * gaussian(ridge + .11, .047)
    + .19 * gaussian(ridge + .16, .15));
}

function prepareBlackhole({ x, y }: Sample) {
  const dx = x * .99 - y * .14;
  const dy = x * .14 + y * .99;
  const radius = Math.hypot(dx, dy / .94);
  const azimuth = Math.atan2(dy, dx);
  const diskRadius = Math.hypot(dx, dy / .19);
  const diskAngle = Math.atan2(dy / .19, dx);
  const rim = gaussian(radius - .57, .025) * (dy < 0 ? 1 : .45);
  const inner = gaussian(radius - .47, .014) * (dy < 0 ? .25 : .16);
  const halo = gaussian(radius - .57, .085) * (dy < 0 ? .17 : .08);
  const disk = (dy >= -.015 || radius > .56) && diskRadius > .46
    ? gaussian(diskRadius - .99, .53) * gaussian(dy, .24) : 0;
  const flowPhase = diskRadius * 46 + diskAngle * 3;
  const secondaryPhase = diskAngle * 9 + diskRadius * 21;
  const rimPhase = azimuth * 5;
  const shadow = radius < .47;
  return (frame: Frame) => {
    const flow = .52 + .26 * Math.sin(flowPhase - frame.t * 2)
      + .20 * Math.sin(secondaryPhase - frame.t * 1.6);
    return {
      light: rim * (.72 + .28 * Math.sin(rimPhase - frame.t * .85)) + inner + halo + disk * flow * 1.13,
      shadow,
    };
  };
}

function saturn({ x, y, seed }: Sample, frame: Frame) {
  const dx = x - .24 * Math.sin(frame.t * .21);
  const dy = y + .05;
  const planet = Math.hypot(dx, dy * 1.1);
  const ringY = dy + dx * .19;
  const ring = Math.hypot(dx, ringY / .24);
  const bands = .42 * gaussian(ring - .72, .033) + .58 * gaussian(ring - .84, .047)
    + .45 * gaussian(ring - .97, .024);
  const visibleBands = planet > .44 || ringY > .035 ? bands : 0;
  const illumination = Math.max(0, .38 - dx - dy * .4);
  const limb = planet < .45
    ? gaussian(planet - .42, .049) * illumination * (.7 + .30 * Math.cos(dy * 34 + frame.t * .4)) : 0;
  return { light: limb + visibleBands * (.78 + seed * .22), shadow: planet < .44 };
}

function prepareSpiral({ radius, angle, seed }: Sample) {
  const phase = angle * 2 - Math.log(radius + .10) * 3.8;
  const speed = .20 + .14 * Math.exp(-radius);
  const falloff = gaussian(radius - .34, .57);
  const grain = .49 + .44 * seed;
  const core = .92 * gaussian(radius, .11);
  const cloud = .21 * gaussian(radius - .22, .40);
  return (frame: Frame) => {
    const arm = Math.max(0, Math.cos(phase - frame.t * speed)) ** 5;
    return core + arm * falloff * grain + cloud;
  };
}

function comet({ x, y, seed }: Sample, frame: Frame) {
  const progress = (frame.t % 11) / 11;
  const dx = x - (-1.52 + progress * 3.10);
  const dy = y - (.41 - progress * .80);
  const along = dx * .96 - dy * .26;
  const across = dy * .96 + dx * .26;
  const tail = along < 0 ? Math.exp(along * 2.2)
    * gaussian(across + along * along * .045, .032 + Math.abs(along) * .17) : 0;
  const shimmer = .64 + .30 * Math.sin(along * 39 + frame.t * 5 + seed * 5);
  return 1.15 * gaussian(Math.hypot(dx, dy), .055) + .84 * tail * shimmer;
}

function binary({ x, y, radius }: Sample, frame: Frame) {
  const { binaryX: dx, binaryY: dy } = frame;
  const one = Math.hypot(x - dx, y - dy);
  const two = Math.hypot(x + dx, y + dy);
  const along = x * dx + y * dy;
  const across = x * dy - y * dx;
  const stream = gaussian(across + .024 * Math.sin(along * 30 + frame.t * 3.5), .011)
    * gaussian(along, .12);
  return 1.16 * gaussian(one, .053) + 1.03 * gaussian(two, .048)
    + .29 * (gaussian(one, .153) + gaussian(two, .118)) + .29 * stream
    + .07 * gaussian(radius - .48, .09);
}

function lunar({ x, y, seed }: Sample, frame: Frame) {
  const dx = x + .24;
  const dy = y - .02;
  const radius = Math.hypot(dx, dy);
  if (radius > .53) return .14 * gaussian(radius - .54, .032);
  const curve = Math.sqrt(Math.max(0, .53 ** 2 - dy ** 2));
  const terminator = -.52 + .46 * Math.sin(frame.t * .22);
  const illumination = Math.min(1, Math.max(0, (dx - terminator * curve) * 8));
  const crater = .53 + .22 * Math.sin(dx * 32 + Math.cos(dy * 35) * 2)
    + .14 * Math.cos(dx * 57 - dy * 22);
  const rim = gaussian(radius - .50, .037);
  return { light: illumination * (.31 + .34 * crater + .38 * rim + .15 * seed), shadow: true };
}

function rendezvous({ x, y, seed }: Sample, frame: Frame) {
  const dx = Math.abs(x) - frame.shipDistance;
  const dy = y - Math.sign(x) * .11;
  const body = gaussian(dx, .074) * gaussian(dy, .029);
  const wing = gaussian(dx - .015, .034) * gaussian(Math.abs(dy) - .069, .025);
  const engine = dx > .05
    ? Math.exp(-dx * 10) * gaussian(dy, .023) * (.38 + seed * .53) * frame.enginePulse
    : 0;
  const approach = .23 * gaussian(y - .14 * Math.tanh(x * 3), .015)
    * gaussian(x, .59) * (Math.cos(x * 75 - frame.t * 2) > .3 ? 1 : 0);
  return body + .66 * wing + engine + approach;
}

function prepareSignal({ radius, angle }: Sample) {
  const segmented = .25 + .75 * (Math.cos(angle * 28) ** 2);
  const beacon = 1.15 * gaussian(radius, .053);
  const halo = .17 * gaussian(radius, .24);
  const falloff = Math.exp(-radius * 1.15);
  return (frame: Frame) => {
    const phase = ((radius - frame.t * .29) % .52 + .52) % .52;
    return beacon + .83 * gaussian(phase - .26, .023) * falloff * segmented + halo;
  };
}

const regularRenderers = {
  pulsar, meteors, eclipse, lensing, remnant, aurora,
  saturn, comet, binary, lunar, rendezvous,
};

const preparedRenderers = {
  blackhole: prepareBlackhole,
  spiral: prepareSpiral,
  signal: prepareSignal,
};

export function prepareAsciiScene(scene: AsciiScene, samples: Sample[]) {
  // Shape geometry depends on the viewport, while only the phase changes per frame.
  if (scene === "blackhole" || scene === "spiral" || scene === "signal") {
    const prepare = preparedRenderers[scene];
    const cells = samples.map((sample) => prepare(sample));
    return (index: number, frame: Frame) => cells[index](frame);
  }

  const render = regularRenderers[scene];
  return (index: number, frame: Frame) => render(samples[index], frame);
}
