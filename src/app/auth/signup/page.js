'use client';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div className="glass" style={{ borderRadius: 20, padding: 48, maxWidth: 460, width: '100%', border: '1px solid var(--border)' }}>
        <h1 className="font-grotesk" style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, textAlign: 'center' }}>Create Account</h1>
        <p style={{ color: 'var(--muted)', fontSize: 14, textAlign: 'center', marginBottom: 32 }}>Join 50K+ developers on dev.learn.hub</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
          <div>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>First Name</label>
            <input className="input" placeholder="John" />
          </div>
          <div>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Last Name</label>
            <input className="input" placeholder="Doe" />
          </div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Email</label>
          <input className="input" placeholder="john@example.com" type="email" />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Password</label>
          <input className="input" placeholder="Create a password" type="password" />
        </div>

        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px', marginBottom: 16 }}>Create Account</button>

        <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 13, marginBottom: 16 }}>or sign up with</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
          <button className="btn-outline" style={{ justifyContent: 'center' }}>🌐 Google</button>
          <button className="btn-outline" style={{ justifyContent: 'center' }}>🐙 GitHub</button>
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--muted)' }}>
          Already have an account? <Link href="/auth/login" style={{ color: 'var(--purple2)', textDecoration: 'none', fontWeight: 600 }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
