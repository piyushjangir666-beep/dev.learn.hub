import Link from 'next/link';
import { projects } from '@/data';
import { Code2 } from 'lucide-react';

export default function DashboardProjects() {
  return (
    <div>
      <h1 className="font-grotesk" style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>My Projects</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
        {projects.map(p => (
          <div key={p.id} className="glass card-hover" style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
            <div style={{ height: 100, background: `linear-gradient(135deg, ${p.color}20, ${p.color}05)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Code2 size={36} color={p.color} />
            </div>
            <div style={{ padding: 16 }}>
              <h3 style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{p.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: 12, marginBottom: 12 }}>{p.level} · {p.duration}</p>
              <Link href={`/projects/${p.id}`} className="btn-primary" style={{ textDecoration: 'none', fontSize: 12, padding: '7px 14px', display: 'inline-flex' }}>View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
