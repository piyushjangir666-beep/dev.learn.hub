import { CheckCircle, Users, BookOpen, Code2, Heart } from 'lucide-react';

const wrap = { maxWidth: 1280, margin: '0 auto', padding: '40px 24px' };

export default function AboutPage() {
  const features = ['High quality content', 'Real world projects', 'Learn at your own pace', 'Community support'];

  return (
    <div style={wrap}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>About dev.learn.hub</h1>

      <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', marginBottom: 48, marginTop: 32 }}>
        <div>
          <p style={{ color: '#94a3b8', fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
            dev.learn.hub is a platform created for developers to learn, build and grow together. We provide high quality courses, notes, tutorials and real world projects.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
                <CheckCircle size={16} color="#a855f7" /> {f}
              </div>
            ))}
          </div>
        </div>
        <div className="about-img" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(6,182,212,0.08))', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>💻</div>
            <p style={{ color: '#94a3b8', fontSize: 13 }}>dev.learn.hub workspace</p>
          </div>
        </div>
      </div>

      <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 48 }}>
        {[
          { icon: <Users size={22} />, val: '50K+', label: 'Active Learners' },
          { icon: <BookOpen size={22} />, val: '500+', label: 'Courses' },
          { icon: <Code2 size={22} />, val: '1000+', label: 'Notes' },
          { icon: <Heart size={22} />, val: '500+', label: 'Projects' },
        ].map(s => (
          <div key={s.label} style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 24, textAlign: 'center' }}>
            <div style={{ color: '#a855f7', marginBottom: 10, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 28, fontWeight: 800, marginBottom: 4 }}>{s.val}</div>
            <div style={{ color: '#94a3b8', fontSize: 12 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(6,182,212,0.08))', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: 'clamp(24px, 4vw, 40px)', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, marginBottom: 14 }}>Our Mission</h2>
        <p style={{ color: '#94a3b8', fontSize: 15, lineHeight: 1.8, maxWidth: 560, margin: '0 auto' }}>
          To make quality programming education accessible to every developer around the world, helping them build real skills and launch successful careers in tech.
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .about-img { height: 200px !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
