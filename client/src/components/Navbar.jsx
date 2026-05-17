import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  ['Projects', '/projects'],
  ['Blog', '/blog'],
  ['Testimonials', '/testimonials']
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
  }, [light]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold tracking-wide text-white">Smartfolio</Link>
        <div className="hidden items-center gap-6 md:flex">
          {links.map(([label, href]) => (
            <NavLink key={href} to={href} className={({ isActive }) => `text-sm ${isActive ? 'text-cyan' : 'text-slate-300 hover:text-white'}`}>{label}</NavLink>
          ))}
          <a href="/#contact" className="text-sm text-slate-300 hover:text-white">Contact</a>
          <Link to="/login" className="rounded-md border border-cyan/40 px-3 py-2 text-sm text-cyan">Admin</Link>
          <button aria-label="Toggle theme" onClick={() => setLight((v) => !v)} className="icon-btn">{light ? <Moon size={18} /> : <Sun size={18} />}</button>
        </div>
        <button aria-label="Open navigation" onClick={() => setOpen((v) => !v)} className="icon-btn md:hidden">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div className="border-t border-line bg-panel px-4 py-4 md:hidden">
          {[...links, ['Admin', '/login']].map(([label, href]) => (
            <Link key={href} to={href} onClick={() => setOpen(false)} className="block py-2 text-slate-200">{label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}
