import Link from 'next/link';
import Mirror from '../components/Mirror';
import Neural from '../components/Neural';
import ProjectCard from '../components/ProjectCard';
import { projects, featuredProjectIds, getProjectById } from '../data/projects';
import { education, skills, interests } from '../data/experience';
import { site } from '../data/site';
const icon = p => `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${p}.svg`;
export default function Home() {
  return (<main className="wrap">
    <section className="hero">
      <div><h1>Hello, I’m {site.name}.</h1><p className="lead">{site.intro}</p>
        <a className="btn solid" href="#work">See my work</a><Link className="btn" href="/cv/">Preview my CV</Link></div>
      <Mirror />
    </section>
    <h2>Tools I work with</h2>
    <div className="belt"><div className="track">{[0, 1].map(k => site.stack.map(([n, p]) =>
      <figure key={k + n} aria-hidden={k === 1}><img src={icon(p)} alt="" /><figcaption>{n}</figcaption></figure>))}</div></div>
    <h2 id="work">Things I’ve built</h2>
    {featuredProjectIds.map(id => <ProjectCard key={id} project={getProjectById(id)} />)}
    <Link className="btn" href="/projects/">All {projects.length} projects</Link>
    <h2>Contests and certificates</h2>
    <ul>{site.wins.map(([a, b]) => <li key={a}><span>{a}</span><code>{b}</code></li>)}</ul>
    <h2>Education</h2>{education.map(e => <div key={e.title}><h3>{e.title}</h3><code>{e.org}</code><p>{e.description}</p></div>)}
    <h2>Skills</h2><ul>{skills.map(s => <li key={s.title}><span>{s.title}</span><p>{s.items}</p></li>)}</ul>
    <p>Interests: {interests.join(', ')}.</p>
    <blockquote>{site.about}</blockquote>
  </main>);
}
