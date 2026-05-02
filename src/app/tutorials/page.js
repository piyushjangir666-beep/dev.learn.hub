'use client';
import { useState } from 'react';
import { Play, Clock, ChevronRight } from 'lucide-react';
import { tutorials } from '@/data';

const topics = ['All Tutorials', 'HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'];

export default function TutorialsPage() {
  const [active, setActive] = useState('All Tutorials');
  const filtered = tutorials.filter(t => active === 'All Tutorials' || t.topic === active);

  return (
    <div className="page-wrap" style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-grotesk" style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>Tutorials</h1>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Step by step tutorials to deep dive into concepts.</p>
      </div>

      {/* Mobile chips */}
      <div className="filter-row mobile-only" style={{ display: 'none', gap: 8, marginBottom: 20, overflowX: 'auto' }}>
        {topics.map(t => (
          <button key={t} onClick={() => setActive(t)} style={{
            padding: '6px 14px', borderRadius: 20, border: '1px solid var(--border)', cursor: 'pointer', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0,
            background: active === t ? 'var(--purple)' : 'var(--card)',
            color: active === t ? '#fff' : 'var(--muted)',
          }}>{t}</button>
        ))}
      </div>

      <div className="sidebar-layout" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>
        {/* Desktop Sidebar */}
        <div className="sidebar-col">
          <h3 style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Topics</h3>
          {topics.map(t => (
            <button key={t} onClick={() => setActive(t)} style={{
              display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, marginBottom: 4,
              background: active === t ? '#7c3aed20' : 'transparent',
              color: active === t ? 'var(--purple2)' : 'var(--muted)',
              fontWeight: active === t ? 600 : 400,
              borderLeft: active === t ? '3px solid var(--purple)' : '3px solid transparent',
            }}>{t}</button>
          ))}
        </div>

        {/* Tutorial List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(t => (
            <div key={t.id} className="glass card-hover" style={{ borderRadius: 14, padding: 16, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ width: 50, height: 50, background: `${t.color}20`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                {t.icon}
              </div>
              <div style={{ flex: 1, minWidth: 140 }}>
                <h3 style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{t.title}</h3>
                <div style={{ display: 'flex', gap: 10, color: 'var(--muted)', fontSize: 12, flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={11} /> {t.duration}</span>
                  <span className={`badge diff-${t.level.toLowerCase()}`} style={{ fontSize: 10 }}>{t.level}</span>
                </div>
              </div>
              <button className="btn-primary" style={{ padding: '8px 16px', fontSize: 13, flexShrink: 0 }}>
                <Play size={13} /> Start
              </button>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-only { display: flex !important; }
          .sidebar-col { display: none !important; }
          .sidebar-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
