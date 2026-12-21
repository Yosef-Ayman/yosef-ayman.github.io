'use client';
import { useEffect, useRef } from 'react';
export default function Neural() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'), P = { x: -999, y: -999 };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let nodes = [], id;
    const size = () => { c.width = c.clientWidth; c.height = c.clientHeight;
      nodes = Array.from({ length: Math.max(20, c.width / 22 | 0) }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, a: Math.random() - .5, b: Math.random() - .5 })); };
    const move = e => { const r = c.getBoundingClientRect(); P.x = e.clientX - r.left; P.y = e.clientY - r.top; };
    const line = (a, b, max, color) => { const d = Math.hypot(a.x - b.x, a.y - b.y); if (d > max) return;
      x.globalAlpha = 1 - d / max; x.strokeStyle = color; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); };
    const draw = () => { x.clearRect(0, 0, c.width, c.height);
      nodes.forEach((n, i) => { if (!still) { n.x = (n.x + n.a * .5 + c.width) % c.width; n.y = (n.y + n.b * .5 + c.height) % c.height; }
        nodes.slice(i + 1).forEach(o => line(n, o, 90, '#173b35')); line(n, P, 160, '#5b3fd1');
        x.globalAlpha = 1; x.fillStyle = '#173b35'; x.fillRect(n.x - 2, n.y - 2, 4, 4); });
      id = requestAnimationFrame(draw); };
    size(); draw(); addEventListener('resize', size); c.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size); c.removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
