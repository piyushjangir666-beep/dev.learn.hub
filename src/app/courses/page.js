'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, Star } from 'lucide-react';
import { courses } from '@/data';

const cats = ['All Courses', 'Frontend', 'Backend', 'Full Stack', 'JavaScript', 'React', 'Node.js', 'Databases'];

export default function CoursesPage() {
  const [active, setActive] = useState('All Courses');
  const [search, setSearch] = useState('');

  const filtered = courses.filter(c =>
    (active === 'All Courses' || c.category === active) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>All Courses</h1>
        <p style={{ color: 'var(--muted)' }}>Learn from structured courses and become industry ready.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32 }}>
        {/* Sidebar */}
        <div>
          <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Categories</h3>
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)} style={{
              display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, marginBottom: 4, fontWeight: active === c ? 600 : 400,
              background: active === c ? '#7c3aed20' : 'transparent',
              color: active === c ? 'var(--purple2)' : 'var(--muted)',
              borderLeft: active === c ? '3px solid var(--purple)' : '3px solid transparent',
            }}>{c}</button>
          ))}
        </div>

        {/* Main */}
        <div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input className="input" placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 38 }} />
            </div>
            <button className="btn-outline" style={{ gap: 8 }}><SlidersHorizontal size={16} /> Sort by: Popular</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
            {filtered.map(c => (
              <Link key={c.id} href={`/courses/${c.id}`} style={{ textDecoration: 'none' }}>
                <div className="glass card-hover" style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <div style={{ height: 110, background: `linear-gradient(135deg, ${c.color}25, ${c.color}08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, position: 'relative' }}>
                    {c.icon}
                    {c.bestseller && <span className="badge" style={{ position: 'absolute', top: 10, right: 10, background: '#f59e0b', color: '#000', fontSize: 10 }}>Bestseller</span>}
                    {c.new && <span className="badge" style={{ position: 'absolute', top: 10, right: 10, background: 'var(--purple)', color: '#fff', fontSize: 10 }}>New</span>}
                  </div>
                  <div style={{ padding: 16 }}>
                    <span className={`badge ${c.tag}`} style={{ marginBottom: 8, fontSize: 11 }}>{c.category}</span>
                    <h3 style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{c.title}</h3>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 10 }}>{c.hours} Hours · {c.level}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 12 }}>
                      <span className="stars" style={{ fontSize: 12 }}>★ {c.rating}</span>
                      <span style={{ fontSize: 11, color: 'var(--muted)' }}>({c.students.toLocaleString()})</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, color: 'var(--purple2)', fontSize: 16 }}>₹{c.price}</span>
                      <span className={`badge diff-${c.level.toLowerCase()}`} style={{ fontSize: 10 }}>{c.level}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
