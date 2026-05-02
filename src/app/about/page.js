import { CheckCircle, Users, BookOpen, Code2, Heart } from 'lucide-react';
import { stats } from '@/data';

export default function AboutPage() {
  const features = [
    'High quality content',
    'Real world projects',
    'Learn at your own pace',
    'Community support',
  ];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 48 }}>
        <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>About dev.learn.hub</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', marginBottom: 60 }}>
        <div>
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
            dev.learn.hub is a platform created for developers to learn, build and grow together. We provide high quality
            courses, notes, tutorials and real world projects.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
                <CheckCircle size={18} color="var(--purple2)" /> {f}
              </div>
            ))}
          </div>
        </div>

        {/* Image placeholder */}
        <div className="glass" style={{ borderRadius: 20, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #7c3aed15, #06b6d415)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>💻</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>dev.learn.hub workspace</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 60 }}>
        {[
          { icon: <Users size={24} />, val: '50K+', label: 'Active Learners' },
          { icon: <BookOpen size={24} />, val: '500+', label: 'Courses' },
          { icon: <Code2 size={24} />, val: '1000+', label: 'Notes' },
          { icon: <Heart size={24} />, val: '500+', label: 'Projects' },
        ].map(s => (
          <div key={s.label} className="glass" style={{ borderRadius: 16, padding: 28, textAlign: 'center', border: '1px solid var(--border)' }}>
            <div style={{ color: 'var(--purple2)', marginBottom: 12, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
            <div className="font-grotesk" style={{ fontSize: 32, fontWeight: 800, marginBottom: 4 }}>{s.val}</div>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="glass" style={{ borderRadius: 20, padding: 40, textAlign: 'center', background: 'linear-gradient(135deg, #7c3aed15, #06b6d415)' }}>
        <h2 className="font-grotesk" style={{ fontSize: 28, fontWeight: 800, marginBottom: 16 }}>Our Mission</h2>
        <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.8, maxWidth: 600, margin: '0 auto' }}>
          To make quality programming education accessible to every developer around the world,
          helping them build real skills and launch successful careers in tech.
        </p>
      </div>
    </div>
  );
}
