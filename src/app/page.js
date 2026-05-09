'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Zap } from 'lucide-react';
import { courses, stats, techStack } from '@/data';

const codeSnippet = `function DevLearnHub() {
  const skills = ['React', 'Next.js',
    'Node.js', 'MongoDB'];
  
  return (
    <div className="hero">
      <h1>Keep Learning,
        Keep Growing 🚀</h1>
      <p>Today. Success Tomorrow.</p>
    </div>
  );
}

export default DevLearnHub;`;

function TypeWriter({ text }) {
  const [displayed, setDisplayed] = useState('');
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i < text.length) {
      const t = setTimeout(() => { setDisplayed(text.slice(0, i + 1)); setI(i + 1); }, 30);
      return () => clearTimeout(t);
    }
  }, [i, text]);
  return <span style={{ fontFamily: 'Fira Code, monospace', fontSize: 12, color: '#94a3b8', whiteSpace: 'pre' }}>{displayed}</span>;
}

const wrap = { maxWidth: 1280, margin: '0 auto', padding: '0 24px' };

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div>
      {/* Hero */}
      <section style={{
        padding: '80px 24px', position: 'relative', overflow: 'hidden',
        backgroundColor: '#0a0a0f',
        backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.12) 0%, transparent 50%),
                          radial-gradient(ellipse at 80% 20%, rgba(6,182,212,0.12) 0%, transparent 50%),
                          radial-gradient(ellipse at 50% 80%, rgba(59,130,246,0.12) 0%, transparent 50%),
                          linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
        backgroundSize: 'auto, auto, auto, 40px 40px, 40px 40px',
      }}>
        <div className="hero-grid" style={{ ...wrap, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 12px', borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: '0.05em', background: 'rgba(124,58,237,0.1)', color: '#a855f7', border: '1px solid rgba(124,58,237,0.25)', marginBottom: 24 }}>
              <Zap size={12} style={{ marginRight: 6 }} /> #1 Developer Learning Platform
            </div>
            <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
              Learn Code.<br />
              Build Projects.<br />
              <span style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Grow Your Career.</span>
            </h1>
            <p style={{ color: '#94a3b8', fontSize: 18, lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
              Your complete platform to learn programming, practice real projects, read notes & become a top developer.
            </p>
            <div className="hero-btns" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link href="/courses" style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', padding: '12px 28px', borderRadius: 10, fontWeight: 600, fontSize: 15, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, animation: 'pulse-glow 2s ease-in-out infinite' }}>
                Explore Courses <ArrowRight size={16} />
              </Link>
              <Link href="/projects" style={{ background: 'transparent', color: '#f1f5f9', padding: '12px 28px', borderRadius: 10, fontWeight: 600, fontSize: 15, border: '1px solid rgba(255,255,255,0.07)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                View Projects
              </Link>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 32, marginTop: 48, flexWrap: 'wrap' }}>
              {stats.map(s => (
                <div key={s.label}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: '#f1f5f9' }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Code Card */}
          <div className="hero-code-card" style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, overflow: 'hidden', width: '100%', maxWidth: 420, boxShadow: '0 0 30px rgba(124,58,237,0.25)', animation: 'float 3s ease-in-out infinite' }}>
              <div style={{ background: '#1a1a2e', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['#ff5f57', '#febc2e', '#28c840'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
                </div>
                {['App.jsx', 'index.js', 'styles.css'].map(f => <span key={f} style={{ fontSize: 12, color: '#94a3b8', marginLeft: 8 }}>{f}</span>)}
              </div>
              <div style={{ padding: 20, background: '#0d1117' }}>
                {mounted && <TypeWriter text={codeSnippet} />}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ padding: '60px 24px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={wrap}>
          <h3 style={{ fontSize: 14, color: '#94a3b8', fontWeight: 600, marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Popular Technologies</h3>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {techStack.map(t => (
              <div key={t.name} className="card-hover" style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', padding: '10px 18px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', transition: 'all 0.3s' }}>
                <span style={{ fontSize: 18 }}>{t.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: t.color }}>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section style={{ padding: '60px 24px' }}>
        <div style={wrap}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <div>
              <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 28, fontWeight: 700 }}>Featured Courses</h2>
              <p style={{ color: '#94a3b8', fontSize: 14, marginTop: 4 }}>Learn from structured courses and become industry ready.</p>
            </div>
            <Link href="/courses" style={{ color: '#a855f7', fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {courses.slice(0, 3).map(c => (
              <Link key={c.id} href={`/courses/${c.id}`} style={{ textDecoration: 'none' }}>
                <div className="card-hover" style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden', transition: 'all 0.3s', cursor: 'pointer' }}>
                  <div style={{ height: 120, background: `linear-gradient(135deg, ${c.color}20, ${c.color}05)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, position: 'relative' }}>
                    {c.icon}
                    {c.bestseller && <span style={{ position: 'absolute', top: 12, right: 12, background: '#f59e0b', color: '#000', fontSize: 10, padding: '2px 10px', borderRadius: 999, fontWeight: 600 }}>Bestseller</span>}
                    {c.new && <span style={{ position: 'absolute', top: 12, right: 12, background: '#7c3aed', color: '#fff', fontSize: 10, padding: '2px 10px', borderRadius: 999, fontWeight: 600 }}>New</span>}
                  </div>
                  <div style={{ padding: 16 }}>
                    <span className={`badge ${c.tag}`} style={{ marginBottom: 8, fontSize: 11 }}>{c.category}</span>
                    <h3 style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{c.title}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#94a3b8', fontSize: 12 }}>
                      <span>{c.hours} Hours · {c.level}</span>
                      <span style={{ color: '#f59e0b' }}>★ {c.rating}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                      <span style={{ fontWeight: 700, color: '#a855f7', fontSize: 16 }}>₹{c.price}</span>
                      <span style={{ fontSize: 12, color: '#94a3b8' }}>{c.students.toLocaleString()} students</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '60px 24px' }}>
        <div style={wrap}>
          <div className="cta-box" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,182,212,0.1))', border: '1px solid rgba(124,58,237,0.2)', borderRadius: 20, padding: '60px 40px', textAlign: 'center' }}>
            <h2 className="cta-title" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 36, fontWeight: 800, marginBottom: 16 }}>
              Start Your <span style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Learning Journey</span> Today
            </h2>
            <p style={{ color: '#94a3b8', fontSize: 16, marginBottom: 32 }}>Join 50,000+ developers who are already learning on dev.learn.hub</p>
            <Link href="/auth/signup" style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', padding: '14px 36px', borderRadius: 10, fontWeight: 600, fontSize: 16, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Get Started Free <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .hero-code-card { display: none !important; }
          .hero-btns { flex-direction: column !important; }
          .hero-btns a { width: 100% !important; justify-content: center !important; }
          .cta-box { padding: 36px 20px !important; }
          .cta-title { font-size: 24px !important; }
        }
      `}</style>
    </div>
  );
}
