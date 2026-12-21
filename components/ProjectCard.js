import Link from 'next/link';
export default function ProjectCard({ project: p }) {
  return (<Link className="story" href={`/projects/${p.id}/`}><div><h3>{p.title}</h3><code>{p.technologies.join(', ')}</code></div><p>{p.shortDesc}</p></Link>);
}
