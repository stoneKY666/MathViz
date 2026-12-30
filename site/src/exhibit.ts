import { quadratic, lens, trajectory } from '../lessons/models';

const plot = document.querySelector<SVGSVGElement>('#plot')!;
const mode = plot.dataset.lesson;
const sliders = Array.from(document.querySelectorAll<HTMLInputElement>('input[type=range]'));
const play = document.querySelector<HTMLButtonElement>('#play');
const blue = '#3250de',
  teal = '#007f79',
  orange = '#ec7024',
  ink = '#45587b';
const line = (x: number, y: number, X: number, Y: number, color = ink, width = 1.5, dash = '') =>
  `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
const dot = (x: number, y: number, color = orange, r = 7) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="white" stroke-width="3"/>`;
const label = (x: number, y: number, text: string, color = ink) =>
  `<text x="${x}" y="${y}" fill="${color}" text-anchor="middle">${text}</text>`;
const path = (d: string, color: string, dash = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${dash}"/>`;
const arrow = (x: number, y: number, X: number, Y: number, color: string) =>
  line(x, y, X, Y, color, 4) +
  `<path transform="translate(${X} ${Y}) rotate(${(Math.atan2(Y - y, X - x) * 180) / Math.PI})" fill="${color}" d="M0 0L-12 -6V6Z"/>`;

function parabola(a: number, h: number, k: number) {
  const x = 320 + h * 40,
    y = 200 - k * 40;
  let svg = line(0, 200, 640, 200) + line(320, 0, 320, 400) + label(624, 188, 'x') + label(337, 22, 'y');
  for (let i = -6; i <= 6; i++) {
    if (i) svg += label(320 + i * 40, 224, String(i));
    if (i && Math.abs(i) < 5) svg += label(298, 206 - i * 40, String(i));
  }
  if (a) svg += line(x, 0, x, 400, teal, 2.5, '7 6');
  const f = (t: number) => 200 - 40 * quadratic(t, a, h, k);
  svg += path(`M0 ${f(-8)} Q320 ${2 * f(0) - (f(-8) + f(8)) / 2} 640 ${f(8)}`, blue);
  if (a) svg += dot(x, y, orange, 9);
  return {
    svg,
    readout: a
      ? `开口向${a > 0 ? '上' : '下'}　·　对称轴 x = ${h}　·　顶点 (${h}, ${k})`
      : `常函数 y = ${k}，没有唯一顶点`,
  };
}

function optics(u: number, f: number) {
  const { v, m, kind } = lens(u, f);
  const x = 320 - u * 7,
    F = f * 7;
  let svg =
    line(0, 200, 640, 200) +
    `<path d="M320 24 Q277 200 320 376 Q363 200 320 24" fill="#cbe7ff" stroke="${blue}" stroke-width="3"/>`;
  for (const n of [-2, -1, 1, 2]) {
    const px = 320 + n * F;
    svg += dot(px, 200, ink, 5) + label(px, 227, Math.abs(n) === 1 ? 'F' : '2F');
  }
  // Rays parallel to the axis and through the optical centre.
  svg +=
    line(x, 152, 320, 152, orange, 3) +
    line(320, 152, 640, 152 + (48 * 320) / F, orange, 3) +
    line(x, 152, 640, 200 + (48 * 320) / (7 * u), teal, 3);
  if (m !== null) {
    const X = 320 + 7 * v,
      Y = 200 - 48 * m;
    if (v < 0) svg += line(320, 152, X, Y, orange, 2, '6 5') + line(320, 200, X, Y, teal, 2, '6 5');
    if (X > 10 && X < 630 && Y > 10 && Y < 390) svg += arrow(X, 200, X, Y, teal);
    else svg += label(475, 36, '像在画面外', teal);
  }
  svg += arrow(x, 200, x, 152, blue) + dot(x, 152, blue, 8) + label(x, 132, '物', blue);
  return {
    svg,
    readout:
      m === null ? kind : `${kind}　·　像距 ${v.toFixed(1)} cm　·　倍率 ${Math.abs(m).toFixed(2)}×`,
  };
}

let elapsed = 0;
function projectile(speed: number, angle: number, gravity: number) {
  const { range, height, duration, position } = trajectory(speed, angle, gravity);
  const scale = Math.min(522 / range, 244 / height);
  const p = position(elapsed),
    x = 55 + p.x * scale,
    y = 328 - p.y * scale;
  const curve = `M55 328 q${(range * scale) / 2} ${-2 * height * scale} ${range * scale} 0`;
  const svg =
    line(25, 328, 620, 328) +
    line(55, 350, 55, 36) +
    label(552, 367, `R = ${range.toFixed(1)} m`) +
    label(182, 39, `最高点 ${height.toFixed(1)} m`) +
    path(curve, blue, '7 9') +
    dot(55 + range * scale, 328, blue) +
    arrow(x, y, x + p.vx * 1.8, y, teal) +
    arrow(x, y, x, y - p.vy * 1.8, orange) +
    dot(x, y, ink, 9);
  return {
    svg,
    readout: `${elapsed.toFixed(2)} / ${duration.toFixed(2)} s　·　水平 ${p.vx.toFixed(1)} m/s　·　竖直 ${p.vy.toFixed(1)} m/s`,
  };
}

const values = (): [number, number, number] => [
  Number(sliders[0].value),
  Number(sliders[1]?.value ?? 0),
  Number(sliders[2]?.value ?? 0),
];
function render() {
  const draw = mode === 'quadratic' ? parabola : mode === 'lens' ? optics : projectile;
  const { svg, readout } = draw(...values());
  plot.innerHTML = svg;
  document.querySelector('#readout')!.textContent = readout;
}
let frame = 0;
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  if (play) play.textContent = elapsed ? '继续' : '发射';
}
function update() {
  elapsed = 0;
  stop();
  sliders.forEach((s) => {
    s.style.setProperty(
      '--fill',
      `${(100 * (+s.value - Number(s.min))) / (Number(s.max) - Number(s.min))}%`,
    );
    s.parentElement!.querySelector('output')!.textContent = s.value + s.dataset.unit;
  });
  render();
}
sliders.forEach((s) => (s.oninput = update));
document.querySelector<HTMLButtonElement>('#reset')!.onclick = () => {
  sliders.forEach((s) => (s.value = s.defaultValue));
  update();
};
if (play)
  play.onclick = () => {
    if (frame) return stop();
    const { duration } = trajectory(...values());
    if (elapsed >= duration) elapsed = 0;
    const start = performance.now() - elapsed * 1000;
    play.textContent = '暂停';
    function tick(now: number) {
      elapsed = Math.min(duration, Math.max(0, (now - start) / 1000));
      render();
      if (elapsed < duration) frame = requestAnimationFrame(tick);
      else {
        frame = 0;
        play!.textContent = '重播';
      }
    }
    frame = requestAnimationFrame(tick);
  };
if (mode === 'lens') {
  const drag = (event: PointerEvent) => {
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(plot.getScreenCTM()!.inverse());
    sliders[0].value = String(Math.round((320 - p.x) / 7));
    update();
  };
  plot.onpointerdown = (e) => {
    plot.setPointerCapture(e.pointerId);
    drag(e);
  };
  plot.onpointermove = (e) => {
    if (plot.hasPointerCapture(e.pointerId)) drag(e);
  };
}
const full = document.querySelector<HTMLButtonElement>('#full')!;
const board = document.querySelector<HTMLElement>('#board')!;
full.onclick = async () => {
  if (document.fullscreenElement) return document.exitFullscreen();
  try {
    await board.requestFullscreen();
  } catch {
    full.textContent = board.classList.toggle('expanded') ? '退出全屏' : '全屏';
  }
};
document.onfullscreenchange = () =>
  (full.textContent = document.fullscreenElement ? '退出全屏' : '全屏');
const share = document.querySelector<HTMLButtonElement>('#share');
if (share)
  share.onclick = async () => {
    const url = document.querySelector<HTMLLinkElement>('link[rel=canonical]')!.href;
    try {
      await navigator.clipboard.writeText(url);
      share.textContent = '已复制';
    } catch {
      window.prompt('复制课堂链接', url);
    }
  };
update();
