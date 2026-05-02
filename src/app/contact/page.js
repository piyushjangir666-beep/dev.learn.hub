'use client';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="page-wrap" style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-grotesk" style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>Contact Us</h1>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Have any questions or suggestions? We'd love to hear from you.</p>
      </div>

      <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        {/* Info */}
        <div>
          {[
            { icon: <Mail size={18} />, label: 'Email', val: 'hello@devlearnhub.com' },
            { icon: <Phone size={18} />, label: 'Phone', val: '+91 12345567890' },
            { icon: <MapPin size={18} />, label: 'Location', val: 'India' },
          ].map(item => (
            <div key={item.label} className="glass" style={{ borderRadius: 14, padding: 18, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14, border: '1px solid var(--border)' }}>
              <div style={{ width: 40, height: 40, background: '#7c3aed20', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--purple2)', flexShrink: 0 }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{item.val}</div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 24 }}>
            <h3 style={{ fontWeight: 600, marginBottom: 14, fontSize: 15 }}>Follow Us</h3>
            <div style={{ display: 'flex', gap: 10 }}>
              {['🐦', '🐙', '💼', '▶️'].map((icon, i) => (
                <div key={i} style={{ width: 42, height: 42, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18 }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="glass" style={{ borderRadius: 16, padding: 'clamp(20px, 4vw, 32px)', border: '1px solid var(--border)' }}>
          <div className="contact-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Your Name</label>
              <input className="input" placeholder="Enter your name" />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Your Email</label>
              <input className="input" placeholder="Enter your email" type="email" />
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Message</label>
            <textarea className="input" placeholder="Write your message..." rows={5} style={{ resize: 'vertical' }} />
          </div>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
            <Send size={15} /> Send Message
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
