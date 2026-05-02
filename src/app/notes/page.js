'use client';
import { useState } from 'react';
import Link from 'next/link';
import { notes } from '@/data';

const topics = ['All Notes', 'HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Git & GitHub', 'DSA', 'Interview Prep'];

export default function NotesPage() {
  const [active, setActive] = useState('All Notes');
  const filtered = notes.filter(n => active === 'All Notes' || n.topic === active);

  return (
    <div className="page-wrap" style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-grotesk" style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>All Notes</h1>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Free notes for developers to learn and revise anytime.</p>
      </div>

      {/* Mobile topic chips */}
      <div className="filter-row" style={{ display: 'none', gap: 8, marginBottom: 20, overflowX: 'auto' }} id="mobile-topics">
        {topics.map(t => (
          <button key={t} onClick={() => setActive(t)} style={{
            padding: '6px 14px', borderRadius: 20, border: '1px solid var(--border)', cursor: 'pointer', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0,
            background: active === t ? 'var(--purple)' : 'var(--card)',
            color: active === t ? '#fff' : 'var(--muted)',
          }}>{t}</button>
        ))}
      </div>

      <div className="sidebar-layout" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>
        {/* Desktop Topics Sidebar */}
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

        {/* Notes List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(n => (
            <div key={n.id} className="glass card-hover note-card" style={{ borderRadius: 14, padding: 16, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ width: 48, height: 48, background: `${n.color}20`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                {n.icon}
              </div>
              <div style={{ flex: 1, minWidth: 160 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                  <h3 style={{ fontWeight: 600, fontSize: 14 }}>{n.title}</h3>
                  <span className={`badge diff-${n.level.toLowerCase()}`} style={{ fontSize: 10 }}>{n.level}</span>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: 12 }}>{n.pages} Pages · {n.reads} reads</p>
              </div>
              <Link href={`/notes/${n.id}`} className="btn-outline note-read-btn" style={{ textDecoration: 'none', padding: '8px 16px', fontSize: 13, flexShrink: 0 }}>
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
