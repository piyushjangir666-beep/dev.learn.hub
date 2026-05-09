'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, Filter } from 'lucide-react';
import { courses } from '@/data';

const cats = ['All Courses', 'Frontend', 'Backend', 'Full Stack', 'JavaScript', 'React', 'Node.js', 'Databases'];
const wrap = { maxWidth: 1280, margin: '0 auto', padding: '40px 24px' };

export default function CoursesPage() {
  const [active, setActive] = useState('All Courses');
  const [search, setSearch] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  const filtered = courses.filter(c =>
    (active === 'All Courses' || c.category === active) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const sidebarBtn = (c) => ({
    display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', borderRadius: 8,
    border: 'none', cursor: 'pointer', fontSize: 14, marginBottom: 4, fontWeight: active === c ? 600 : 400,
    background: active === c ? 'rgba(124,58,237,0.1)' : 'transparent',
    color: active === c ? '#a855f7' : '#94a3b8',
    borderLeft: active === c ? '3px solid #7c3aed' : '3px solid transparent',
  });

  return (
    <div style={wrap}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>All Courses</h1>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Learn from structured courses and become industry ready.</p>
      </div>

      <button onClick={() => setShowFilter(!showFilter)} style={{ display: 'none', background: 'transparent', color: '#f1f5f9', padding: '10px 24px', borderRadius: 10, fontWeight: 600, fontSize: 14, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', alignItems: 'center', gap: 8, marginBottom: 16 }} id="filter-toggle">
        <Filter size={16} /> {showFilter ? 'Hide' : 'Show'} Categories
      </button>

      <div className="sidebar-layout" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32 }}>
        <div className={`sidebar-col${showFilter ? ' open' : ''}`}>
          <h3 style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Categories</h3>
          {cats.map(c => <button key={c} onClick={() => { setActive(c); setShowFilter(false); }} style={sidebarBtn(c)}>{c}</button>)}
        </div>

        <div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', color: '#f1f5f9', padding: '10px 14px 10px 36px', borderRadius: 10, fontSize: 14, width: '100%', outline: 'none' }} placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button style={{ background: 'transparent', color: '#f1f5f9', padding: '10px 24px', borderRadius: 10, fontWeight: 600, fontSize: 14, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <SlidersHorizontal size={15} /> Sort
            </button>
          </div>

          <div className="filter-row" style={{ display: 'none', gap: 8, marginBottom: 20 }} id="mobile-cats">
            {cats.map(c => (
              <button key={c} onClick={() => setActive(c)} style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0, background: active === c ? '#7c3aed' : '#16161f', color: active === c ? '#fff' : '#94a3b8' }}>{c}</button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
            {filtered.map(c => (
              <Link key={c.id} href={`/courses/${c.id}`} style={{ textDecoration: 'none' }}>
                <div className="card-hover" style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden', transition: 'all 0.3s', cursor: 'pointer' }}>
                  <div style={{ height: 100, background: `linear-gradient(135deg, ${c.color}25, ${c.color}08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, position: 'relative' }}>
                    {c.icon}
                    {c.bestseller && <span style={{ position: 'absolute', top: 10, right: 10, background: '#f59e0b', color: '#000', fontSize: 10, padding: '2px 8px', borderRadius: 999, fontWeight: 600 }}>Bestseller</span>}
                    {c.new && <span style={{ position: 'absolute', top: 10, right: 10, background: '#7c3aed', color: '#fff', fontSize: 10, padding: '2px 8px', borderRadius: 999, fontWeight: 600 }}>New</span>}
                  </div>
                  <div style={{ padding: 14 }}>
                    <span className={`badge ${c.tag}`} style={{ marginBottom: 8, fontSize: 10 }}>{c.category}</span>
                    <h3 style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{c.title}</h3>
                    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>{c.hours} Hours · {c.level}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, color: '#a855f7', fontSize: 15 }}>₹{c.price}</span>
                      <span style={{ color: '#f59e0b', fontSize: 12 }}>★ {c.rating}</span>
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
          .sidebar-col.open { display: block; margin-bottom: 16px; background: #16161f; border-radius: 12px; padding: 16px; border: 1px solid rgba(255,255,255,0.07); }
          .sidebar-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
