'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, Code2 } from 'lucide-react';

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
      <nav style={{ background: 'rgba(10,10,15,0.95)', borderBottom: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 60, gap: 24 }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ width: 30, height: 30, background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Code2 size={16} color="white" />
            </div>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 15, color: '#f1f5f9' }}>
              dev<span style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>.</span>learn<span style={{ color: '#a855f7' }}>.hub</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: 2, flex: 1 }} className="hidden-mobile">
            {links.map(l => (
              <Link key={l.href} href={l.href} style={{
                padding: '6px 12px', borderRadius: 8, fontSize: 13, fontWeight: 500, textDecoration: 'none',
                color: path === l.href ? '#a855f7' : '#94a3b8',
                background: path === l.href ? 'rgba(124,58,237,0.1)' : 'transparent',
              }}>{l.label}</Link>
            ))}
          </div>

          {/* Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto' }}>
            <button style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 6, color: '#94a3b8', fontSize: 13, cursor: 'pointer' }} className="hidden-mobile">
              <Search size={14} /> Search...
            </button>
            <button style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: '8px', display: 'flex', alignItems: 'center', color: '#94a3b8', cursor: 'pointer' }} className="mobile-search-btn">
              <Search size={16} />
            </button>
            <Link href="/auth/login" style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', padding: '7px 16px', borderRadius: 10, fontWeight: 600, fontSize: 13, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>Sign In</Link>
            <button onClick={() => setOpen(!open)} style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: '8px', display: 'none', alignItems: 'center', color: '#f1f5f9', cursor: 'pointer' }} className="mobile-menu-btn">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {open && (
          <div style={{ padding: '8px 24px 16px', borderTop: '1px solid rgba(255,255,255,0.07)', background: 'rgba(10,10,15,0.98)' }}>
            {links.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                display: 'flex', alignItems: 'center', padding: '12px 0', color: path === l.href ? '#a855f7' : '#94a3b8',
                textDecoration: 'none', fontSize: 15, fontWeight: path === l.href ? 600 : 400,
                borderBottom: '1px solid rgba(255,255,255,0.07)'
              }}>{l.label}</Link>
            ))}
            <Link href="/dashboard" onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center', padding: '12px 0', color: '#94a3b8', textDecoration: 'none', fontSize: 15 }}>Dashboard</Link>
          </div>
        )}
      </nav>

      {/* Mobile Bottom Nav */}
      <nav style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, background: 'rgba(10,10,15,0.95)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '8px 0 12px', zIndex: 99, justifyContent: 'space-around', alignItems: 'center' }} className="mobile-bottom-nav">
        {bottomLinks.map(l => (
          <Link key={l.href} href={l.href} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, textDecoration: 'none', color: path === l.href ? '#a855f7' : '#94a3b8', fontSize: 10, fontWeight: 500, padding: '4px 12px', borderRadius: 8 }}>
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
          .mobile-bottom-nav { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-search-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
