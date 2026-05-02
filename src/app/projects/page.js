'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Code2, ExternalLink } from 'lucide-react';
import { projects } from '@/data';

const filters = ['All', 'Frontend', 'Backend', 'Full Stack', 'React', 'Next.js', 'Node.js'];

export default function ProjectsPage() {
  const [active, setActive] = useState('All');

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>All Projects</h1>
        <p style={{ color: 'var(--muted)' }}>Real world projects to improve your skills.</p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
        {filters.map(f => (
          <button key={f} onClick={() => setActive(f)} style={{
            padding: '8px 18px', borderRadius: 8, border: '1px solid var(--border)', cursor: 'pointer', fontSize: 13, fontWeight: 500,
            background: active === f ? 'var(--purple)' : 'var(--card)',
            color: active === f ? '#fff' : 'var(--muted)',
          }}>{f}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {projects.map(p => (
          <div key={p.id} className="glass card-hover" style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}>
            {/* Preview */}
            <div style={{ height: 160, background: `linear-gradient(135deg, ${p.color}20, ${p.color}05)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ width: 60, height: 60, background: `${p.color}30`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Code2 size={28} color={p.color} />
              </div>
              <span className={`badge diff-${p.level.toLowerCase()}`} style={{ position: 'absolute', top: 12, right: 12, fontSize: 10 }}>{p.level}</span>
            </div>
            <div style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{p.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>{p.desc}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                {p.stack.map(s => <span key={s} className="badge" style={{ background: '#ffffff08', color: 'var(--muted)', border: '1px solid var(--border)', fontSize: 11 }}>{s}</span>)}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Link href={`/projects/${p.id}`} className="btn-primary" style={{ textDecoration: 'none', flex: 1, justifyContent: 'center', padding: '9px', fontSize: 13 }}>View Code</Link>
                <button className="btn-outline" style={{ padding: '9px 14px' }}><ExternalLink size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
