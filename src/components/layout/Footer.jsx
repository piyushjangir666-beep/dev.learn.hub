import Link from 'next/link';
import { Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#111118', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '60px 24px 30px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Code2 size={18} color="white" />
              </div>
              <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 16 }}>
                dev<span style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>.</span>learn<span style={{ color: '#a855f7' }}>.hub</span>
              </span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>Your complete platform to learn, build and grow together.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              {['🐙', '🐦', '💼', '▶️'].map((icon, i) => (
                <div key={i} style={{ width: 36, height: 36, background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 }}>{icon}</div>
              ))}
            </div>
          </div>
          {[
            { title: 'Learn', links: ['Courses', 'Notes', 'Tutorials', 'Projects'] },
            { title: 'Company', links: ['About', 'Blog', 'Contact', 'Careers'] },
            { title: 'Account', links: ['Login', 'Sign Up', 'Dashboard', 'Settings'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontWeight: 600, marginBottom: 16, fontSize: 14 }}>{col.title}</h4>
              {col.links.map(l => (
                <Link key={l} href={`/${l.toLowerCase().replace(' ', '-')}`} style={{ display: 'block', color: '#94a3b8', fontSize: 14, marginBottom: 10, textDecoration: 'none' }}>{l}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>© 2024 dev.learn.hub. All rights reserved.</p>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>Made with ❤️ for developers</p>
        </div>
      </div>
    </footer>
  );
}
