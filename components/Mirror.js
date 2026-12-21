'use client';
export default function Mirror() {
  const tilt = e => { const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.transform = `perspective(900px) rotateY(${(e.clientX - r.left - r.width / 2) / 28}deg) rotateX(${(r.top + r.height / 2 - e.clientY) / 40}deg)`; };
  return (<div className="mirror" onPointerMove={tilt} onPointerLeave={e => (e.currentTarget.style.transform = '')}>
    <div className="glass">YA<div className="photo" role="img" aria-label="Portrait of Yosef Ayman" /></div></div>);
}
