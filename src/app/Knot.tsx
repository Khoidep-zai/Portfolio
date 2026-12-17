import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Pause, Play } from 'lucide-react';

const { sin, cos, PI } = Math;
const tau = 2 * PI;
// Cross sections perpendicular to the tangent of a trefoil.
function section(t: number) {
  const x = sin(t) + 2 * sin(2 * t),
    y = cos(t) - 2 * cos(2 * t),
    z = -sin(3 * t);
  const dx = cos(t) + 4 * cos(2 * t),
    dy = -sin(t) + 4 * sin(2 * t),
    dz = -3 * cos(3 * t);
  const h = Math.hypot(dx, dy),
    length = Math.hypot(h, dz);
  const r = 0.65 + 0.09 * cos(6 * t);
  return Array.from({ length: 49 }, (_, i) => {
    const a = r * cos((i * tau) / 48),
      b = (r * sin((i * tau) / 48)) / length;
    return [
      x - (dy * a + dx * dz * b) / h,
      y + (dx * a - dy * dz * b) / h,
      z + h * b,
    ];
  });
}
const rings = Array.from({ length: 320 }, (_, i) => section((i * tau) / 320));

export function Knot({ vi }: { vi: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const clock = useRef(0);
  useGSAP(
    () => {
      const el = canvas.current!;
      const ctx = el.getContext('2d')!;
      let visible = false,
        last = 0;
      const aim = { x: 0, y: 0 };
      function draw() {
        const size = el.width,
          time = clock.current;
        const a = 0.34 + 0.43 * sin(time * 0.47) + aim.x,
          b = -0.45 + 0.3 * cos(time * 0.32) + aim.y;
        const c = -0.4 + time * 0.12;
        const projected = rings.map((ring) => {
          let depth = 0;
          const path = new Path2D();
          for (const [x, y, z] of ring) {
            const u = x * cos(a) - z * sin(a),
              w = x * sin(a) + z * cos(a);
            const v = y * cos(b) - w * sin(b),
              d = y * sin(b) + w * cos(b);
            const scale = (size * 1.76) / (14 - d);
            path.lineTo(
              size / 2 + (u * cos(c) - v * sin(c)) * scale,
              size / 2 + (u * sin(c) + v * cos(c)) * scale,
            );
            depth += d;
          }
          return { path, z: depth / ring.length };
        });
        ctx.clearRect(0, 0, size, size);
        ctx.lineWidth = size / 690;
        for (const { path, z } of projected.sort((p, q) => p.z - q.z)) {
          ctx.fillStyle = 'rgba(3,13,24,.22)';
          ctx.fill(path);
          ctx.strokeStyle = `hsl(${192 - z * 12} 95% ${59 + z * 14}%)`;
          ctx.stroke(path);
        }
      }
      function tick(t: number, delta: number) {
        clock.current += delta / 1000;
        if (t - last < 1 / 32) return;
        last = t;
        draw();
      }
      function move(e: PointerEvent) {
        gsap.to(aim, {
          x: e.offsetX / el.clientWidth - 0.5,
          y: e.offsetY / el.clientHeight - 0.5,
          duration: 0.7,
          overwrite: true,
        });
      }
      const observe = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !paused) gsap.ticker.add(tick);
        else gsap.ticker.remove(tick);
      });
      const resize = new ResizeObserver(() => {
        el.height = el.width = Math.round(
          el.clientWidth * Math.min(devicePixelRatio, 2),
        );
        draw();
      });
      resize.observe(el);
      observe.observe(el);
      if (!paused) el.addEventListener('pointermove', move);
      return () => {
        gsap.killTweensOf(aim);
        gsap.ticker.remove(tick);
        observe.disconnect();
        resize.disconnect();
        el.removeEventListener('pointermove', move);
      };
    },
    { dependencies: [paused], revertOnUpdate: true },
  );
  return (
    <figure>
      <canvas aria-hidden ref={canvas} />
      <figcaption>
        FIG. 01 &nbsp; / &nbsp; TREFOIL
        <button
          onClick={() => setPaused(!paused)}
          aria-label={
            paused ? (vi ? 'Phát' : 'Play') : vi ? 'Tạm dừng' : 'Pause'
          }
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </figcaption>
    </figure>
  );
}
