'use client';
import { useState } from 'react';
import { Play, Clock, ChevronRight } from 'lucide-react';
import { tutorials } from '@/data';

const topics = ['All Tutorials', 'HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'];

export default function TutorialsPage() {
  const [active, setActive] = useState('All Tutorials');

  const filtered = tutorials.filter(t => active === 'All Tutorials' || t.topic === active);

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Tutorials</h1>
        <p style={{ color: 'var(--muted)' }}>Step by step tutorials to deep dive into concepts.</p>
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

        {/* Tutorial List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(t => (
            <div key={t.id} className="glass card-hover" style={{ borderRadius: 14, padding: 20, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 56, height: 56, background: `${t.color}20`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0 }}>
                {t.icon}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{t.title}</h3>
                <div style={{ display: 'flex', gap: 12, color: 'var(--muted)', fontSize: 12 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> {t.duration}</span>
                  <span className={`badge diff-${t.level.toLowerCase()}`} style={{ fontSize: 10 }}>{t.level}</span>
                </div>
              </div>
              <button className="btn-primary" style={{ padding: '9px 18px', fontSize: 13, flexShrink: 0 }}>
                <Play size={14} /> Start
              </button>
              <ChevronRight size={18} color="var(--muted)" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
