'use client';
import { useState } from 'react';
import { Play, Clock } from 'lucide-react';
import { tutorials } from '@/data';

const topics = ['All Tutorials', 'HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'];
const wrap = { maxWidth: 1280, margin: '0 auto', padding: '40px 24px' };

const diffStyle = (level) => {
  if (level === 'Beginner') return { background: '#10b98120', color: '#10b981', border: '1px solid #10b98130' };
  if (level === 'Intermediate') return { background: '#f59e0b20', color: '#f59e0b', border: '1px solid #f59e0b30' };
  return { background: '#ef444420', color: '#ef4444', border: '1px solid #ef444430' };
};

export default function TutorialsPage() {
  const [active, setActive] = useState('All Tutorials');
  const filtered = tutorials.filter(t => active === 'All Tutorials' || t.topic === active);

  const sidebarBtn = (t) => ({
    display: 'block', width: '100%', textAlign: 'left', padding: '9px 14px', borderRadius: 8,
    border: 'none', cursor: 'pointer', fontSize: 14, marginBottom: 4,
    background: active === t ? 'rgba(124,58,237,0.1)' : 'transparent',
    color: active === t ? '#a855f7' : '#94a3b8',
    fontWeight: active === t ? 600 : 400,
    borderLeft: active === t ? '3px solid #7c3aed' : '3px solid transparent',
  });

  return (
    <div style={wrap}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>Tutorials</h1>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Step by step tutorials to deep dive into concepts.</p>
      </div>

      <div className="filter-row mobile-only" style={{ display: 'none', gap: 8, marginBottom: 20, overflowX: 'auto' }}>
        {topics.map(t => (
          <button key={t} onClick={() => setActive(t)} style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0, background: active === t ? '#7c3aed' : '#16161f', color: active === t ? '#fff' : '#94a3b8' }}>{t}</button>
        ))}
      </div>

      <div className="sidebar-layout" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>
        <div className="sidebar-col">
          <h3 style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Topics</h3>
          {topics.map(t => <button key={t} onClick={() => setActive(t)} style={sidebarBtn(t)}>{t}</button>)}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(t => (
            <div key={t.id} className="card-hover" style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 16, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', transition: 'all 0.3s', cursor: 'pointer' }}>
              <div style={{ width: 50, height: 50, background: `${t.color}20`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{t.icon}</div>
              <div style={{ flex: 1, minWidth: 140 }}>
                <h3 style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{t.title}</h3>
                <div style={{ display: 'flex', gap: 10, color: '#94a3b8', fontSize: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={11} /> {t.duration}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 999, fontSize: 10, fontWeight: 600, ...diffStyle(t.level) }}>{t.level}</span>
                </div>
              </div>
              <button style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', padding: '8px 16px', borderRadius: 10, fontWeight: 600, fontSize: 13, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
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
