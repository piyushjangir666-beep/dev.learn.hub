'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [show, setShow] = useState(false);
  const [tab, setTab] = useState('login');

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div className="login-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', maxWidth: 860, width: '100%', borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border)' }}>
        {/* Left */}
        <div className="login-left" style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', padding: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ fontSize: 72, marginBottom: 20 }}>🧑‍💻</div>
          <h2 className="font-grotesk" style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 10 }}>Welcome Back!</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 1.7 }}>Login to continue your learning journey.</p>
        </div>

        {/* Right */}
        <div className="glass" style={{ padding: 'clamp(24px, 5vw, 48px)' }}>
          <div style={{ display: 'flex', background: 'var(--card)', borderRadius: 10, padding: 4, marginBottom: 28 }}>
            {['login', 'signup'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: '9px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, textTransform: 'capitalize',
                background: tab === t ? 'var(--purple)' : 'transparent',
                color: tab === t ? '#fff' : 'var(--muted)',
              }}>{t === 'login' ? 'Login' : 'Sign Up'}</button>
            ))}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Email</label>
            <input className="input" placeholder="Enter your email" type="email" />
          </div>
          <div style={{ marginBottom: 8, position: 'relative' }}>
            <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Password</label>
            <input className="input" placeholder="Enter your password" type={show ? 'text' : 'password'} style={{ paddingRight: 44 }} />
            <button onClick={() => setShow(!show)} style={{ position: 'absolute', right: 12, bottom: 10, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }}>
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)', cursor: 'pointer' }}>
              <input type="checkbox" /> Remember me
            </label>
            <Link href="#" style={{ fontSize: 12, color: 'var(--purple2)', textDecoration: 'none' }}>Forgot Password?</Link>
          </div>

          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px', marginBottom: 14 }}>Login</button>
          <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 12, marginBottom: 14 }}>or continue with</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button className="btn-outline" style={{ justifyContent: 'center', fontSize: 13 }}>🌐 Google</button>
            <button className="btn-outline" style={{ justifyContent: 'center', fontSize: 13 }}>🐙 GitHub</button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .login-grid { grid-template-columns: 1fr !important; }
          .login-left { display: none !important; }
        }
      `}</style>
    </div>
  );
}
