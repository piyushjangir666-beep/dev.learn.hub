import { CheckCircle, Users, BookOpen, Code2, Heart } from 'lucide-react';

export default function AboutPage() {
  const features = ['High quality content', 'Real world projects', 'Learn at your own pace', 'Community support'];

  return (
    <div className="page-wrap" style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 40 }}>
        <h1 className="font-grotesk" style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>About dev.learn.hub</h1>
      </div>

      <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', marginBottom: 48 }}>
        <div>
          <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
            dev.learn.hub is a platform created for developers to learn, build and grow together. We provide high quality
            courses, notes, tutorials and real world projects.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                <CheckCircle size={16} color="var(--purple2)" /> {f}
              </div>
            ))}
          </div>
        </div>
        <div className="glass about-img" style={{ borderRadius: 20, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #7c3aed15, #06b6d415)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>💻</div>
            <p style={{ color: 'var(--muted)', fontSize: 13 }}>dev.learn.hub workspace</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 48 }}>
        {[
          { icon: <Users size={22} />, val: '50K+', label: 'Active Learners' },
          { icon: <BookOpen size={22} />, val: '500+', label: 'Courses' },
          { icon: <Code2 size={22} />, val: '1000+', label: 'Notes' },
          { icon: <Heart size={22} />, val: '500+', label: 'Projects' },
        ].map(s => (
          <div key={s.label} className="glass" style={{ borderRadius: 16, padding: 24, textAlign: 'center', border: '1px solid var(--border)' }}>
            <div style={{ color: 'var(--purple2)', marginBottom: 10, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
            <div className="font-grotesk" style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>{s.val}</div>
            <div style={{ color: 'var(--muted)', fontSize: 12 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="glass" style={{ borderRadius: 20, padding: 'clamp(24px, 4vw, 40px)', textAlign: 'center', background: 'linear-gradient(135deg, #7c3aed15, #06b6d415)' }}>
        <h2 className="font-grotesk" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, marginBottom: 14 }}>Our Mission</h2>
        <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.8, maxWidth: 560, margin: '0 auto' }}>
          To make quality programming education accessible to every developer around the world,
          helping them build real skills and launch successful careers in tech.
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
