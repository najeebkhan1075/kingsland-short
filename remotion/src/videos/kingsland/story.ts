// Kingsland Explosion, Lyndhurst NJ, 11 Jan 1917. Timed to voice/words.json (215 words, 67.217 s).
export const FPS = 30;
export const TOTAL = 2017;
export const D0 = 0.0;
export const PARK: V3 = [70, D0, -75];
export const POND_AT: V3 = [70, D0, -75];
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const FIRE_AT = 25.197; // "fire" word, Building 30
export const EXPLODE = 37.464; // "explosion" word, first great blast (kick)
export const EXPLODE2 = 50.757; // "match" word, analogy chain
export const PATCH = 56.581;
export const KETTLE = 50.09;
export type Light = "day" | "golden";
export type Crowd = "none";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 268, light: "golden", crowd: "none", tau: (t) => t },
  { id: 2, a: 268, b: 597, light: "day", crowd: "none", tau: (t) => t },
  { id: 3, a: 597, b: 806, light: "day", crowd: "none", tau: (t) => t },
  { id: 4, a: 806, b: 954, light: "day", crowd: "none", tau: (t) => t },
  { id: 5, a: 954, b: 1166, light: "day", crowd: "none", tau: (t) => t },
  { id: 6, a: 1166, b: 1503, light: "day", crowd: "none", tau: (t) => t },
  { id: 7, a: 1503, b: 1658, light: "day", crowd: "none", tau: (t) => t },
  { id: 8, a: 1658, b: 1876, light: "day", crowd: "none", tau: (t) => t },
  { id: 9, a: 1876, b: TOTAL, light: "golden", crowd: "none", tau: (t) => t },
];
export const XFADE: Record<number, number> = { 2: 8, 3: 8, 5: 8, 7: 8, 9: 8 };
export const FLASH_AT = 268;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });

const S1a=(f:number)=>dolly([17,11,50],[2,6.5,-14],pushK(f,0,0.002),{fov:47});
const S1b=(f:number)=>dolly([-13,10,46],[2,6,-14],pushK(f,132,0.0018,0.004,28),{fov:45,roll:-0.04});
const S2a=(f:number)=>dolly([-16,8,42],[0,4.5,-10],pushK(f,268,0.002),{fov:45});
const S2b=(f:number)=>dolly([14,7.5,38],[0,4.2,-10],pushK(f,455,0.002),{fov:43,roll:0.035});
const S3a=(f:number)=>dolly([97,6.2,11],[90,3.2,-11],pushK(f,597,0.0018),{fov:46});
const S3b=(f:number)=>dolly([84.5,5.6,9],[90,3.2,-11],pushK(f,712,0.002,0.004,24),{fov:43,roll:0.03});
const S4a=(f:number)=>dolly([92.5,4.6,7.5],[97.5,3.3,-5.5],pushK(f,806,0.002),{fov:44});
const S4b=(f:number)=>dolly([94,4.2,5.5],[97.5,3.3,-5.5],pushK(f,890,0.002),{fov:42,roll:-0.03});
const S5a=(f:number)=>dolly([15,10,50],[0,5,-8],pushK(f,954,0.0018),{fov:46});
const S5b=(f:number)=>dolly([-13,9,46],[0,5.5,-10],pushK(f,1067,0.0016,0.004,28),{fov:44,roll:-0.035});
const S6a=(f:number)=>dolly([-19,13,54],[0,7,-16],pushK(f,1166,0.0015),{fov:47});
const S6b=(f:number)=>dolly([18,12,50],[0,7,-16],pushK(f,1357,0.0015),{fov:45,roll:0.035});
const S7a=(f:number)=>dolly([-103,8,34],[-91.5,3.4,-5],pushK(f,1503,0.0018),{fov:44});
const S7b=(f:number)=>dolly([-79,7.5,32],[-91.5,3.4,-5],pushK(f,1580,0.0018),{fov:42,roll:-0.035});
const S8a=(f:number)=>dolly([-94,5.2,10],[-90,2.6,-10],pushK(f,1658,0.0018),{fov:44});
const S8b=(f:number)=>dolly([-86,5,8],[-90,2.6,-10],pushK(f,1770,0.0018),{fov:42,roll:0.035});
const S9a=(f:number)=>zoom([14,10,48],[2,5.5,-12],46,pushK(f,1876,0.0016));
const S9b=(f:number)=>dolly([10,8.5,40],[2,5,-12],pushK(f,1950,0.0016),{fov:42,roll:-0.03});
const CAMS: Record<number, Key[]> = {
 1:[{f:0,s:S1a},{f:132,dur:28,s:S1b}],2:[{f:268,s:S2a},{f:455,dur:28,s:S2b}],
 3:[{f:597,s:S3a},{f:712,dur:24,s:S3b}],4:[{f:806,s:S4a},{f:890,dur:24,s:S4b}],
 5:[{f:954,s:S5a},{f:1067,dur:26,s:S5b}],6:[{f:1166,s:S6a},{f:1357,dur:28,s:S6b}],
 7:[{f:1503,s:S7a},{f:1580,dur:26,s:S7b}],8:[{f:1658,s:S8a},{f:1770,dur:26,s:S8b}],
 9:[{f:1876,s:S9a},{f:1950,dur:24,s:S9b}],
};
const KICKS: [number, number][] = [[EXPLODE, 1.0], [41.139, 0.55], [45.228, 0.55]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(SHOTS[id - 1].tau(T(f)));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
 {f:0,cInf:0},{f:132,dur:28,cInf:6,focus:()=>[0,6,-14]},{f:268,cInf:6,focus:()=>[0,4,-10]},
 {f:597,cInf:8,focus:()=>[90,3.2,-11]},{f:806,cInf:9,focus:()=>[97,3.2,-5]},
 {f:954,cInf:5,focus:()=>[0,5,-8]},{f:1166,cInf:0},
 {f:1503,cInf:7,focus:()=>[-90,3.6,-5]},{f:1658,cInf:7,focus:()=>[-90,3,-10]},{f:1876,cInf:0},
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};
export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [{a:1876,b:TOTAL,kit:"tree_cone",pos:[17,D0,-4],s:8}];
