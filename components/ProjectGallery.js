export default function ProjectGallery({ images }) {
  return (<><h2>Screenshots</h2><div className="grid">{images.map((src, i) => <a key={src} href={src}><img src={src} alt={`Screenshot ${i + 1}`} loading="lazy" /></a>)}</div></>);
}
