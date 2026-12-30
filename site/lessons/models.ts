export function quadratic(x: number, a: number, h: number, k: number) {
  return a * (x - h) ** 2 + k;
}

// Distances in cm. A negative image distance denotes a virtual image.
export function lens(u: number, f: number) {
  if (u === f) return { v: Infinity, m: null, kind: '平行出射，无有限像' };
  const v = (u * f) / (u - f);
  const size = u === 2 * f ? '等大' : u > 2 * f ? '缩小' : '放大';
  return { v, m: -v / u, kind: u > f ? '倒立' + size + '实像' : '正立放大虚像' };
}

export function trajectory(speed: number, angle: number, gravity: number) {
  const rad = (angle * Math.PI) / 180;
  const vx = speed * Math.cos(rad);
  const vy = speed * Math.sin(rad);
  const duration = (2 * vy) / gravity;
  return {
    duration,
    range: vx * duration,
    height: vy ** 2 / (2 * gravity),
    position(t: number) {
      const time = Math.max(0, Math.min(duration, t));
      return { x: vx * time, y: (gravity * time * (duration - time)) / 2, vy: vy - gravity * time, vx };
    },
  };
}
