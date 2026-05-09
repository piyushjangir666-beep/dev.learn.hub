'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Code2, ExternalLink } from 'lucide-react';
import { projects } from '@/data';

const filters = ['All', 'Frontend', 'Backend', 'Full Stack', 'React', 'Next.js', 'Node.js'];

const diffStyle = (level) => {
  if (level === 'Beginner') return { background: '#10b98120', color: '#10b981', border: '1px solid #10b98130' };
  if (level === 'Intermediate') return { background: '#f59e0b20', color: '#f59e0b', border: '1px solid #f59e0b30' };
  return { background: '#ef444420', color: '#ef4444', border: '1px solid #ef444430' };
};

export default function ProjectsPage() {
  const [active, setActive] = useState('All');

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 36, fontWeight: 800, marginBottom: 8 }}>All Projects</h1>
        <p style={{ color: '#94a3b8' }}>Real world projects to improve your skills.</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
        {filters.map(f => (
          <button key={f} onClick={() => setActive(f)} style={{ padding: '8px 18px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', fontSize: 13, fontWeight: 500, background: active === f ? '#7c3aed' : '#16161f', color: active === f ? '#fff' : '#94a3b8' }}>{f}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {projects.map(p => (
          <div key={p.id} className="card-hover" style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, overflow: 'hidden', transition: 'all 0.3s', cursor: 'pointer' }}>
            <div style={{ height: 160, background: `linear-gradient(135deg, ${p.color}20, ${p.color}05)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ width: 60, height: 60, background: `${p.color}30`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Code2 size={28} color={p.color} />
              </div>
              <span style={{ position: 'absolute', top: 12, right: 12, display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 999, fontSize: 10, fontWeight: 600, ...diffStyle(p.level) }}>{p.level}</span>
            </div>
            <div style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{p.title}</h3>
              <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>{p.desc}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                {p.stack.map(s => <span key={s} style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 999, fontSize: 11, fontWeight: 600, background: 'rgba(255,255,255,0.03)', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.07)' }}>{s}</span>)}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Link href={`/projects/${p.id}`} style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', flex: 1, padding: 9, borderRadius: 10, fontWeight: 600, fontSize: 13, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>View Code</Link>
                <button style={{ background: 'transparent', color: '#f1f5f9', padding: '9px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer' }}><ExternalLink size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
