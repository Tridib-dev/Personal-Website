export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const range = (v: number, [a, b]: readonly [number, number]) => clamp((v - a) / (b - a), 0, 1);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);


export const COPY = {
  typed: 'hey folks',
  left: 'just a guy who loves codinng and building webaspps and working with data and ml passionate about deep learning.',
};



export const REEL = {
  tiles: 8,
  pitch: 17, 
  photoW: 15.6,
  photoH: 10.6,
  stripH: 14.2,
  band: 1.8, 
  holeW: 1.1,
  holeGap: 1.2,
  height: 34,
  baseline: 4, 
  slope: 0.052, 
  amp: 1.0, 
  wave: 120, 
  phase: 0.6,
  travel: 55, 
  rise: 12.5, 
};
