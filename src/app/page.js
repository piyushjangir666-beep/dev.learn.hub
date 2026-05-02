'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, FileText, Code2, Users, Star, ChevronRight, Zap } from 'lucide-react';
import { courses, stats, techStack, blogs } from '@/data';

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
  return <span className="font-code" style={{ fontSize: 12, color: '#94a3b8', whiteSpace: 'pre' }}>{displayed}</span>;
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div>
      {/* Hero */}
      <section className="hero-bg grid-bg hero-section" style={{ padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
        <div className="hero-grid" style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div className="badge" style={{ background: '#7c3aed20', color: 'var(--purple2)', border: '1px solid #7c3aed40', marginBottom: 24 }}>
              <Zap size={12} style={{ marginRight: 6 }} /> #1 Developer Learning Platform
            </div>
            <h1 className="font-grotesk" style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
              Learn Code.<br />
              Build Projects.<br />
              <span className="grad">Grow Your Career.</span>
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: 18, lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
              Your complete platform to learn programming, practice real projects, read notes & become a top developer.
            </p>
            <div className="hero-btns" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link href="/courses" className="btn-primary pulse-glow" style={{ textDecoration: 'none', fontSize: 15, padding: '12px 28px' }}>
                Explore Courses <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="btn-outline" style={{ textDecoration: 'none', fontSize: 15, padding: '12px 28px' }}>
                View Projects
              </Link>
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 32, marginTop: 48, flexWrap: 'wrap' }}>
              {stats.map(s => (
                <div key={s.label}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text)' }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Code Card */}
          <div className="hero-code-card" style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="glass glow float" style={{ borderRadius: 16, padding: 0, overflow: 'hidden', width: '100%', maxWidth: 420 }}>
              {/* Window bar */}
              <div style={{ background: '#1a1a2e', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['#ff5f57', '#febc2e', '#28c840'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
                </div>
                <span style={{ fontSize: 12, color: 'var(--muted)', marginLeft: 8 }}>App.jsx</span>
                <span style={{ fontSize: 12, color: 'var(--muted)', marginLeft: 8 }}>index.js</span>
                <span style={{ fontSize: 12, color: 'var(--muted)', marginLeft: 8 }}>styles.css</span>
              </div>
              <div style={{ padding: 20, background: '#0d1117' }}>
                {mounted && <TypeWriter text={codeSnippet} />}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <h3 style={{ fontSize: 14, color: 'var(--muted)', fontWeight: 600, marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Popular Technologies</h3>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {techStack.map(t => (
              <div key={t.name} className="glass card-hover" style={{ padding: '10px 18px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 18 }}>{t.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: t.color }}>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <div>
              <h2 className="font-grotesk" style={{ fontSize: 28, fontWeight: 700 }}>Featured Courses</h2>
              <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>Learn from structured courses and become industry ready.</p>
            </div>
            <Link href="/courses" style={{ color: 'var(--purple2)', fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {courses.slice(0, 3).map(c => (
              <Link key={c.id} href={`/courses/${c.id}`} style={{ textDecoration: 'none' }}>
                <div className="glass card-hover" style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <div style={{ height: 120, background: `linear-gradient(135deg, ${c.color}20, ${c.color}05)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, position: 'relative' }}>
                    {c.icon}
                    {c.bestseller && <span className="badge" style={{ position: 'absolute', top: 12, right: 12, background: '#f59e0b', color: '#000', fontSize: 10 }}>Bestseller</span>}
                    {c.new && <span className="badge" style={{ position: 'absolute', top: 12, right: 12, background: 'var(--purple)', color: '#fff', fontSize: 10 }}>New</span>}
                  </div>
                  <div style={{ padding: 16 }}>
                    <span className={`badge ${c.tag}`} style={{ marginBottom: 8, fontSize: 11 }}>{c.category}</span>
                    <h3 style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{c.title}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--muted)', fontSize: 12 }}>
                      <span>{c.hours} Hours · {c.level}</span>
                      <span className="stars">★ {c.rating}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                      <span style={{ fontWeight: 700, color: 'var(--purple2)', fontSize: 16 }}>₹{c.price}</span>
                      <span style={{ fontSize: 12, color: 'var(--muted)' }}>{c.students.toLocaleString()} students</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="cta-box" style={{ background: 'linear-gradient(135deg, #7c3aed20, #06b6d420)', border: '1px solid #7c3aed30', borderRadius: 20, padding: '60px 40px', textAlign: 'center' }}>
            <h2 className="font-grotesk cta-title" style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>
              Start Your <span className="grad">Learning Journey</span> Today
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: 16, marginBottom: 32 }}>Join 50,000+ developers who are already learning on dev.learn.hub</p>
            <Link href="/auth/signup" className="btn-primary" style={{ textDecoration: 'none', fontSize: 16, padding: '14px 36px' }}>
              Get Started Free <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
