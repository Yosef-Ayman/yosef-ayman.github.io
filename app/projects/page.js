import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';
export const metadata = { title: 'Projects', description: 'Backend, C++ and frontend projects by Yosef Ayman.' };
export default function Projects() {
  return (<main className="wrap"><h1>Projects</h1><p>Backend, C++ and frontend work.</p>
    {projects.map(p => <ProjectCard key={p.id} project={p} />)}</main>);
}
