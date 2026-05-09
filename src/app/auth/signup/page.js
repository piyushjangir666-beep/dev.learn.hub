'use client';
import Link from 'next/link';

const inputStyle = { background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', color: '#f1f5f9', padding: '10px 14px', borderRadius: 10, fontSize: 14, width: '100%', outline: 'none' };

export default function SignupPage() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: 48, maxWidth: 460, width: '100%' }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 28, fontWeight: 800, marginBottom: 8, textAlign: 'center' }}>Create Account</h1>
        <p style={{ color: '#94a3b8', fontSize: 14, textAlign: 'center', marginBottom: 32 }}>Join 50K+ developers on dev.learn.hub</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
          <div>
            <label style={{ fontSize: 13, color: '#94a3b8', display: 'block', marginBottom: 6 }}>First Name</label>
            <input style={inputStyle} placeholder="John" />
          </div>
          <div>
            <label style={{ fontSize: 13, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Last Name</label>
            <input style={inputStyle} placeholder="Doe" />
          </div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 13, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Email</label>
          <input style={inputStyle} placeholder="john@example.com" type="email" />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 13, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Password</label>
          <input style={inputStyle} placeholder="Create a password" type="password" />
        </div>

        <button style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', width: '100%', padding: 13, borderRadius: 10, fontWeight: 600, fontSize: 14, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>Create Account</button>

        <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: 13, marginBottom: 16 }}>or sign up with</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
          <button style={{ background: 'transparent', color: '#f1f5f9', padding: '10px', borderRadius: 10, fontWeight: 600, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🌐 Google</button>
          <button style={{ background: 'transparent', color: '#f1f5f9', padding: '10px', borderRadius: 10, fontWeight: 600, border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🐙 GitHub</button>
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: '#94a3b8' }}>
          Already have an account? <Link href="/auth/login" style={{ color: '#a855f7', textDecoration: 'none', fontWeight: 600 }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
