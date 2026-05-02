'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, Clock } from 'lucide-react';
import { blogs } from '@/data';

const cats = ['All Posts', 'Web Development', 'JavaScript', 'React', 'Next.js', 'Backend', 'Career', 'Tools'];

export default function BlogPage() {
  const [active, setActive] = useState('All Posts');
  const [search, setSearch] = useState('');

  const filtered = blogs.filter(b =>
    (active === 'All Posts' || b.category === active) &&
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Blog</h1>
        <p style={{ color: 'var(--muted)' }}>Read our latest articles, tutorials and coding guides.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>
        {/* Sidebar */}
        <div>
          <div style={{ position: 'relative', marginBottom: 20 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input className="input" placeholder="Search blog..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 32, fontSize: 13 }} />
          </div>
          <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Categories</h3>
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)} style={{
              display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, marginBottom: 4,
              background: active === c ? '#7c3aed20' : 'transparent',
              color: active === c ? 'var(--purple2)' : 'var(--muted)',
              fontWeight: active === c ? 600 : 400,
              borderLeft: active === c ? '3px solid var(--purple)' : '3px solid transparent',
            }}>{c}</button>
          ))}
        </div>

        {/* Posts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {filtered.map(b => (
            <Link key={b.id} href={`/blog/${b.slug}`} style={{ textDecoration: 'none' }}>
              <div className="glass card-hover" style={{ borderRadius: 14, padding: 24, border: '1px solid var(--border)', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <div style={{ width: 80, height: 80, background: `${b.color}20`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, flexShrink: 0 }}>
                  {b.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 8, alignItems: 'center' }}>
                    <span className="badge" style={{ background: '#7c3aed20', color: 'var(--purple2)', border: '1px solid #7c3aed30', fontSize: 11 }}>{b.category}</span>
                    <span style={{ color: 'var(--muted)', fontSize: 12 }}>{b.date}</span>
                  </div>
                  <h2 style={{ fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{b.title}</h2>
                  <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6, marginBottom: 12 }}>{b.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--muted)', fontSize: 12 }}>
                    <Clock size={12} /> {b.readTime}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
