'use client';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 40 }}>
        <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Contact Us</h1>
        <p style={{ color: 'var(--muted)' }}>Have any questions or suggestions? We'd love to hear from you.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
        {/* Info */}
        <div>
          {[
            { icon: <Mail size={20} />, label: 'Email', val: 'hello@devlearnhub.com' },
            { icon: <Phone size={20} />, label: 'Phone', val: '+91 12345567890' },
            { icon: <MapPin size={20} />, label: 'Location', val: 'India' },
          ].map(item => (
            <div key={item.label} className="glass" style={{ borderRadius: 14, padding: 20, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 16, border: '1px solid var(--border)' }}>
              <div style={{ width: 44, height: 44, background: '#7c3aed20', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--purple2)', flexShrink: 0 }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontWeight: 500, fontSize: 15 }}>{item.val}</div>
              </div>
            </div>
          ))}

          <div style={{ marginTop: 32 }}>
            <h3 style={{ fontWeight: 600, marginBottom: 16 }}>Follow Us</h3>
            <div style={{ display: 'flex', gap: 12 }}>
              {['🐦', '🐙', '💼', '▶️'].map((icon, i) => (
                <div key={i} style={{ width: 44, height: 44, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18 }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="glass" style={{ borderRadius: 16, padding: 32, border: '1px solid var(--border)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Your Name</label>
              <input className="input" placeholder="Enter your name" />
            </div>
            <div>
              <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Your Email</label>
              <input className="input" placeholder="Enter your email" type="email" />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Message</label>
            <textarea className="input" placeholder="Write your message..." rows={5} style={{ resize: 'vertical' }} />
          </div>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
            <Send size={16} /> Send Message
          </button>
        </div>
      </div>
    </div>
  );
}
