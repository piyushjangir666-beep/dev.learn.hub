'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, Code2, Home, BookOpen, FileText, Code2 as Code, Newspaper } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
  { href: '/notes', label: 'Notes' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/tutorials', label: 'Tutorials' },
];

const bottomLinks = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/courses', label: 'Courses', icon: '📚' },
  { href: '/notes', label: 'Notes', icon: '📝' },
  { href: '/projects', label: 'Projects', icon: '💻' },
  { href: '/blog', label: 'Blog', icon: '✍️' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <>
      <nav style={{ background: 'rgba(10,10,15,0.95)', borderBottom: '1px solid var(--border)', backdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 16px', display: 'flex', alignItems: 'center', height: 60, gap: 24 }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ width: 30, height: 30, background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Code2 size={16} color="white" />
            </div>
            <span className="font-grotesk" style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>
              dev<span className="grad">.</span>learn<span style={{ color: 'var(--purple2)' }}>.hub</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: 2, flex: 1 }} className="hidden-mobile">
            {links.map(l => (
              <Link key={l.href} href={l.href} style={{
                padding: '6px 12px', borderRadius: 8, fontSize: 13, fontWeight: 500, textDecoration: 'none',
                color: path === l.href ? 'var(--purple2)' : 'var(--muted)',
                background: path === l.href ? '#7c3aed15' : 'transparent',
              }}>{l.label}</Link>
            ))}
          </div>

          {/* Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto' }}>
            <button style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 6, color: 'var(--muted)', fontSize: 13, cursor: 'pointer' }} className="hidden-mobile">
              <Search size={14} /> Search...
            </button>
            <button style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px', display: 'flex', alignItems: 'center', color: 'var(--muted)', cursor: 'pointer' }} className="mobile-search-btn">
              <Search size={16} />
            </button>
            <Link href="/auth/login" className="btn-primary" style={{ padding: '7px 16px', fontSize: 13, textDecoration: 'none' }} >Sign In</Link>
            <button onClick={() => setOpen(!open)} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px', display: 'none', alignItems: 'center', color: 'var(--text)', cursor: 'pointer' }} className="mobile-menu-btn">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {open && (
          <div style={{ padding: '8px 16px 16px', borderTop: '1px solid var(--border)', background: 'rgba(10,10,15,0.98)' }}>
            {links.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                display: 'flex', alignItems: 'center', padding: '12px 0', color: path === l.href ? 'var(--purple2)' : 'var(--muted)',
                textDecoration: 'none', fontSize: 15, fontWeight: path === l.href ? 600 : 400,
                borderBottom: '1px solid var(--border)'
              }}>{l.label}</Link>
            ))}
            <Link href="/dashboard" onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center', padding: '12px 0', color: 'var(--muted)', textDecoration: 'none', fontSize: 15 }}>Dashboard</Link>
          </div>
        )}
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav">
        {bottomLinks.map(l => (
          <Link key={l.href} href={l.href} className={path === l.href ? 'active' : ''}>
            <span style={{ fontSize: 20 }}>{l.icon}</span>
            {l.label}
          </Link>
        ))}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .mobile-search-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-search-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
