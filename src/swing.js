/** One ball, from the bowler's hand to the bat. Metres and seconds. x is to the right as the keeper sees it, y is the distance from the bat, z is up. */
export const BAT = 0.108, BALL = 0.072, STUMPS = 0.2286, TALL = 0.711, PITCH = 20.12, BEHIND = 1.1, FLIGHT = 17, LATE = 0.2, G = 9.81;
/** A ball that swings by `swing` metres (left is negative) from the line it left the hand on, and would arrive at `line` metres from middle stump. It pitches `full` metres in front of the bat. */
export function bowl({ speed = 130, swing = 0.4, line = 0, full = 2.5, from = 0.35, high = 2.1 }) {
  const v = speed / 3.6, T = FLIGHT / v, hop = (FLIGHT - full) / v, rest = T - hop, a = swing / (hop * hop / 2 + hop * rest), side = (line - from - swing) / T, drop = (high - BALL / 2 - G * hop * hop / 2) / hop, up = (drop + G * hop) * 0.5; // the air pushes sideways, steadily, until it pitches
  const at = (t) => { const s = Math.min(t, hop), r = Math.max(0, t - hop); return { x: from + side * t + a * s * s / 2 + a * hop * r, y: FLIGHT - v * t, z: t < hop ? high - drop * t - G * t * t / 2 : Math.max(BALL / 2, BALL / 2 + up * r - G * r * r / 2) }; };
  return { speed, swing, line, full, v, T, hop, a, side, from, at, straight: (t) => from + side * t, bent: (t) => at(t).x - from - side * t };
}
/** How much of the swing is still to come with `late` seconds to go, from 0 to 1. */
export const toCome = (b, late = LATE) => 1 - b.bent(Math.max(0, b.T - late)) / b.swing;
/** Where the ball is heading at time t, if it stopped swinging right there. */
export function heading(b, t) { const e = 1e-4; return b.at(t).x + (b.at(t).x - b.at(t - e).x) / e * (b.T - t); }
/** What happens with the bat at x. */
export function play(b, x) { const off = b.at(b.T).x - x, d = Math.abs(off), past = b.at(b.T + BEHIND / b.v); return { off, how: d <= BAT / 2 - 0.02 ? 'middle' : d <= BAT / 2 + BALL / 2 ? 'edge' : Math.abs(past.x) <= STUMPS / 2 + BALL / 2 && past.z <= TALL + BALL / 2 ? 'bowled' : 'missed', gap: Math.max(0, d - BAT / 2 - BALL / 2) }; }
/** Six balls nobody can guess, around the speed and swing that were asked for. */
export function over({ speed, swing }, random = Math.random) { const out = []; for (let i = 0; i < 6; i++) { const way = random() < 0.5 ? -1 : 1, much = swing * (0.75 + 0.5 * random()); out.push(bowl({ speed: speed + (random() - 0.5) * 8, swing: way * much, line: (random() - 0.5) * 0.44, full: 1.6 + random() * 1.8, from: 0.35 })); } if (out.every((b) => b.swing > 0) || out.every((b) => b.swing < 0)) { const b = out[3 + Math.floor(random() * 3)], i = out.indexOf(b); out[i] = bowl({ ...b, swing: -b.swing }); } return out; }
