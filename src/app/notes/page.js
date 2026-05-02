'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FileText, Download } from 'lucide-react';
import { notes } from '@/data';

const topics = ['All Notes', 'HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Git & GitHub', 'DSA', 'Interview Prep'];

export default function NotesPage() {
  const [active, setActive] = useState('All Notes');

  const filtered = notes.filter(n => active === 'All Notes' || n.topic === active);

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>All Notes</h1>
        <p style={{ color: 'var(--muted)' }}>Free notes for developers to learn and revise anytime.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>
        {/* Topics */}
        <div>
          <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Topics</h3>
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(n => (
            <div key={n.id} className="glass card-hover" style={{ borderRadius: 14, padding: 20, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 52, height: 52, background: `${n.color}20`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                {n.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <h3 style={{ fontWeight: 600, fontSize: 15 }}>{n.title}</h3>
                  <span className={`badge diff-${n.level.toLowerCase()}`} style={{ fontSize: 10 }}>{n.level}</span>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: 13 }}>{n.pages} Pages · {n.reads} reads · Updated {n.updated}</p>
              </div>
              <Link href={`/notes/${n.id}`} className="btn-outline" style={{ textDecoration: 'none', padding: '8px 18px', fontSize: 13, flexShrink: 0 }}>
                Read Note
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
