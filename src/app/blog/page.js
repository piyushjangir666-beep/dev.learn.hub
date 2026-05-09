'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, Clock } from 'lucide-react';
import { blogs } from '@/data';

const cats = ['All Posts', 'Web Development', 'JavaScript', 'React', 'Next.js', 'Backend', 'Career', 'Tools'];
const wrap = { maxWidth: 1280, margin: '0 auto', padding: '40px 24px' };

export default function BlogPage() {
  const [active, setActive] = useState('All Posts');
  const [search, setSearch] = useState('');

  const filtered = blogs.filter(b =>
    (active === 'All Posts' || b.category === active) &&
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  const sidebarBtn = (c) => ({
    display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', borderRadius: 8,
    border: 'none', cursor: 'pointer', fontSize: 14, marginBottom: 4,
    background: active === c ? 'rgba(124,58,237,0.1)' : 'transparent',
    color: active === c ? '#a855f7' : '#94a3b8',
    fontWeight: active === c ? 600 : 400,
    borderLeft: active === c ? '3px solid #7c3aed' : '3px solid transparent',
  });

  return (
    <div style={wrap}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>Blog</h1>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Read our latest articles, tutorials and coding guides.</p>
      </div>

      {/* Mobile search + chips */}
      <div style={{ marginBottom: 16 }} className="mobile-only">
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', color: '#f1f5f9', padding: '10px 14px 10px 32px', borderRadius: 10, fontSize: 13, width: '100%', outline: 'none' }} placeholder="Search blog..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="filter-row" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)} style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0, background: active === c ? '#7c3aed' : '#16161f', color: active === c ? '#fff' : '#94a3b8' }}>{c}</button>
          ))}
        </div>
      </div>

      <div className="sidebar-layout" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>
        {/* Desktop Sidebar */}
        <div className="sidebar-col">
          <div style={{ position: 'relative', marginBottom: 16 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', color: '#f1f5f9', padding: '10px 14px 10px 32px', borderRadius: 10, fontSize: 13, width: '100%', outline: 'none' }} placeholder="Search blog..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <h3 style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Categories</h3>
          {cats.map(c => <button key={c} onClick={() => setActive(c)} style={sidebarBtn(c)}>{c}</button>)}
        </div>

        {/* Posts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map(b => (
            <Link key={b.id} href={`/blog/${b.slug}`} style={{ textDecoration: 'none' }}>
              <div className="card-hover" style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 20, display: 'flex', gap: 16, alignItems: 'flex-start', transition: 'all 0.3s', cursor: 'pointer' }}>
                <div style={{ width: 64, height: 64, background: `${b.color}20`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, flexShrink: 0 }}>{b.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 999, fontSize: 10, fontWeight: 600, background: 'rgba(124,58,237,0.1)', color: '#a855f7', border: '1px solid rgba(124,58,237,0.2)' }}>{b.category}</span>
                    <span style={{ color: '#94a3b8', fontSize: 11 }}>{b.date}</span>
                  </div>
                  <h2 style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, lineHeight: 1.4 }}>{b.title}</h2>
                  <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, marginBottom: 8 }}>{b.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#94a3b8', fontSize: 11 }}><Clock size={11} /> {b.readTime}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-only { display: block !important; }
          .sidebar-col { display: none !important; }
          .sidebar-layout { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) { .mobile-only { display: none !important; } }
      `}</style>
    </div>
  );
}
