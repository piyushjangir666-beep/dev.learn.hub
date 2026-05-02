'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, Filter } from 'lucide-react';
import { courses } from '@/data';

const cats = ['All Courses', 'Frontend', 'Backend', 'Full Stack', 'JavaScript', 'React', 'Node.js', 'Databases'];

export default function CoursesPage() {
  const [active, setActive] = useState('All Courses');
  const [search, setSearch] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  const filtered = courses.filter(c =>
    (active === 'All Courses' || c.category === active) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrap" style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-grotesk" style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>All Courses</h1>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Learn from structured courses and become industry ready.</p>
      </div>

      {/* Mobile filter toggle */}
      <button onClick={() => setShowFilter(!showFilter)} className="btn-outline" style={{ display: 'none', marginBottom: 16, gap: 8 }} id="filter-toggle">
        <Filter size={16} /> {showFilter ? 'Hide' : 'Show'} Categories
      </button>

      <div className="sidebar-layout" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32 }}>
        {/* Sidebar */}
        <div className={`sidebar-col${showFilter ? ' open' : ''}`}>
          <h3 style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Categories</h3>
          {cats.map(c => (
            <button key={c} onClick={() => { setActive(c); setShowFilter(false); }} style={{
              display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, marginBottom: 4, fontWeight: active === c ? 600 : 400,
              background: active === c ? '#7c3aed20' : 'transparent',
              color: active === c ? 'var(--purple2)' : 'var(--muted)',
              borderLeft: active === c ? '3px solid var(--purple)' : '3px solid transparent',
            }}>{c}</button>
          ))}
        </div>

        {/* Main */}
        <div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input className="input" placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
            </div>
            <button className="btn-outline" style={{ gap: 8, flexShrink: 0 }}><SlidersHorizontal size={15} /> Sort</button>
          </div>

          {/* Mobile category chips */}
          <div className="filter-row" style={{ display: 'none', gap: 8, marginBottom: 20 }} id="mobile-cats">
            {cats.map(c => (
              <button key={c} onClick={() => setActive(c)} style={{
                padding: '6px 14px', borderRadius: 20, border: '1px solid var(--border)', cursor: 'pointer', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0,
                background: active === c ? 'var(--purple)' : 'var(--card)',
                color: active === c ? '#fff' : 'var(--muted)',
              }}>{c}</button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
            {filtered.map(c => (
              <Link key={c.id} href={`/courses/${c.id}`} style={{ textDecoration: 'none' }}>
                <div className="glass card-hover" style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <div style={{ height: 100, background: `linear-gradient(135deg, ${c.color}25, ${c.color}08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, position: 'relative' }}>
                    {c.icon}
                    {c.bestseller && <span className="badge" style={{ position: 'absolute', top: 10, right: 10, background: '#f59e0b', color: '#000', fontSize: 10 }}>Bestseller</span>}
                    {c.new && <span className="badge" style={{ position: 'absolute', top: 10, right: 10, background: 'var(--purple)', color: '#fff', fontSize: 10 }}>New</span>}
                  </div>
                  <div style={{ padding: 14 }}>
                    <span className={`badge ${c.tag}`} style={{ marginBottom: 8, fontSize: 10 }}>{c.category}</span>
                    <h3 style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{c.title}</h3>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>{c.hours} Hours · {c.level}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, color: 'var(--purple2)', fontSize: 15 }}>₹{c.price}</span>
                      <span className="stars" style={{ fontSize: 12 }}>★ {c.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #filter-toggle { display: flex !important; }
          #mobile-cats { display: flex !important; }
          .sidebar-col { display: none; }
          .sidebar-col.open { display: block; margin-bottom: 16px; background: var(--card); border-radius: 12px; padding: 16px; border: 1px solid var(--border); }
          .sidebar-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
