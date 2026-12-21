import Link from 'next/link';
import { site } from '../data/site';
import '@fontsource/dm-serif-display';
import '@fontsource/jetbrains-mono';
import './globals.css';
export const metadata = { title: `${site.name}, ${site.role}`, description: site.intro };
export default function Layout({ children }) {
  return (<html lang="en"><body>
    <nav className="wrap"><Link href="/">{site.name}</Link><Link href="/projects/">Projects</Link><Link href="/cv/">CV</Link></nav>
    {children}
    <footer className="social">
      <div className="card">
        {site.links.map(([name, url]) => (
          <a key={name} href={url} aria-label={name} title={name} target="_blank" rel="noopener noreferrer"
            className={`socialContainer ${name.toLowerCase()}`}>
            <span className="socialIcon" style={{ '--icon': `url(https://cdn.jsdelivr.net/npm/simple-icons@11.0.0/icons/${name.toLowerCase()}.svg)` }} />
          </a>
        ))}
      </div>
    </footer>
  </body></html>);
}
