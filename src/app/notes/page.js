'use client';
import { useState } from 'react';
import Link from 'next/link';
import { notes } from '@/data';

const topics = ['All Notes', 'HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Git & GitHub', 'DSA', 'Interview Prep'];
const wrap = { maxWidth: 1280, margin: '0 auto', padding: '40px 24px' };

const diffStyle = (level) => {
  if (level === 'Beginner') return { background: '#10b98120', color: '#10b981', border: '1px solid #10b98130' };
  if (level === 'Intermediate') return { background: '#f59e0b20', color: '#f59e0b', border: '1px solid #f59e0b30' };
  return { background: '#ef444420', color: '#ef4444', border: '1px solid #ef444430' };
};

export default function NotesPage() {
  const [active, setActive] = useState('All Notes');
  const filtered = notes.filter(n => active === 'All Notes' || n.topic === active);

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
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>All Notes</h1>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Free notes for developers to learn and revise anytime.</p>
      </div>

      <div className="filter-row" style={{ display: 'none', gap: 8, marginBottom: 20, overflowX: 'auto' }} id="mobile-topics">
        {topics.map(t => (
          <button key={t} onClick={() => setActive(t)} style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0, background: active === t ? '#7c3aed' : '#16161f', color: active === t ? '#fff' : '#94a3b8' }}>{t}</button>
        ))}
      </div>

      <div className="sidebar-layout" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>
        <div className="sidebar-col">
          <h3 style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Topics</h3>
          {topics.map(t => <button key={t} onClick={() => setActive(t)} style={sidebarBtn(t)}>{t}</button>)}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(n => (
            <div key={n.id} className="card-hover note-card" style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 16, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', transition: 'all 0.3s', cursor: 'pointer' }}>
              <div style={{ width: 48, height: 48, background: `${n.color}20`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{n.icon}</div>
              <div style={{ flex: 1, minWidth: 160 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                  <h3 style={{ fontWeight: 600, fontSize: 14 }}>{n.title}</h3>
                  <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 999, fontSize: 10, fontWeight: 600, ...diffStyle(n.level) }}>{n.level}</span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: 12 }}>{n.pages} Pages · {n.reads} reads</p>
              </div>
              <Link href={`/notes/${n.id}`} className="note-read-btn" style={{ background: 'transparent', color: '#f1f5f9', padding: '8px 16px', borderRadius: 10, fontWeight: 600, fontSize: 13, border: '1px solid rgba(255,255,255,0.07)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                Read Note
              </Link>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #mobile-topics { display: flex !important; }
          .sidebar-col { display: none !important; }
          .sidebar-layout { grid-template-columns: 1fr !important; }
          .note-read-btn { width: 100% !important; justify-content: center !important; }
        }
      `}</style>
    </div>
  );
}
