import { notFound } from 'next/navigation';
import { projects, getProjectById } from '@/data/projects';
import { frontendMentorProjects } from '@/data/frontendMentor';
import ProjectGallery from '@/components/ProjectGallery';
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(p => ({ projectId: p.id }));
export async function generateMetadata({ params }) {
  const p = getProjectById((await params).projectId);
  return { title: p?.title, description: p?.shortDesc };
}
export default async function Detail({ params }) {
  const p = getProjectById((await params).projectId);
  if (!p) notFound();
  return (<main className="wrap">
    <h1>{p.title}</h1><p className="lead">{p.about}</p>
    {[['View on GitHub', p.github], ['Live preview', p.live], ['Watch demo', p.watch]].map(([t, u]) => u && <a key={t} className="btn" href={u} target="_blank" rel="noopener noreferrer">{t}</a>)}
    <h2>Features</h2><ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul>
    <h2>Technologies</h2><p><code>{p.technologies.join(', ')}</code></p>
    <h2>Highlights</h2><ul>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>
    {p.demo.length > 0 && <ProjectGallery images={p.demo} />}
    {p.id === 'frontend-mentor' && <><h2>The challenges</h2><div className="grid">{frontendMentorProjects.map(f =>
      <article key={f.slug}><img src={f.screenshot} alt={`${f.title} screenshot`} loading="lazy" /><h3>{f.title}</h3><a href={f.live}>Live preview</a> <a href={f.github}>Source code</a></article>)}</div></>}
  </main>);
}
