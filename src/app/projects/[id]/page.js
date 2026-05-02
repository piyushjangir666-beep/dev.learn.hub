import Link from 'next/link';
import { ArrowLeft, Clock, Zap, Users, ExternalLink, Code2 } from 'lucide-react';
import { projects } from '@/data';

export default function ProjectDetail({ params }) {
  const project = projects.find(p => p.id === parseInt(params.id)) || projects[0];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <Link href="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--muted)', textDecoration: 'none', fontSize: 14, marginBottom: 32 }}>
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 40 }}>
        <div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            <span className={`badge diff-${project.level.toLowerCase()}`}>{project.level}</span>
          </div>
          <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>{project.title}</h1>
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.7, marginBottom: 24 }}>{project.desc}</p>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 32 }}>
            {project.stack.map(s => <span key={s} className="badge" style={{ background: '#ffffff08', color: 'var(--muted)', border: '1px solid var(--border)' }}>{s}</span>)}
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
            {[
              { icon: <Clock size={16} />, label: 'Duration', val: project.duration },
              { icon: <Zap size={16} />, label: 'Difficulty', val: project.level },
              { icon: <Code2 size={16} />, label: 'Features', val: project.features },
              { icon: <Users size={16} />, label: 'Team Size', val: project.team },
            ].map(item => (
              <div key={item.label} className="glass" style={{ borderRadius: 12, padding: 16, textAlign: 'center' }}>
                <div style={{ color: 'var(--purple2)', marginBottom: 6, display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{item.val}</div>
              </div>
            ))}
          </div>

          {/* About */}
          <div className="glass" style={{ borderRadius: 14, padding: 24 }}>
            <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 12 }}>About Project</h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8 }}>
              {project.desc} This project covers authentication, database design, REST APIs, and modern UI patterns.
              Perfect for building your portfolio and demonstrating real-world skills to employers.
            </p>
          </div>
        </div>

        {/* Preview + Links */}
        <div>
          <div className="glass" style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 20 }}>
            <div style={{ height: 200, background: `linear-gradient(135deg, ${project.color}25, ${project.color}08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ width: 80, height: 80, background: `${project.color}30`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Code2 size={40} color={project.color} />
              </div>
              <div className="badge" style={{ position: 'absolute', top: 12, right: 12, background: '#10b98120', color: '#10b981', border: '1px solid #10b98130' }}>NEW COLLECTION</div>
            </div>
          </div>

          <div className="glass" style={{ borderRadius: 14, padding: 20 }}>
            <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Links</h3>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}>
              <ExternalLink size={16} /> View Live Demo
            </button>
            <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              🐙 GitHub Repository
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
