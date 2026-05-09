'use client';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const wrap = { maxWidth: 1280, margin: '0 auto', padding: '40px 24px' };
const glass = { background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)' };
const inputStyle = { background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', color: '#f1f5f9', padding: '10px 14px', borderRadius: 10, fontSize: 14, width: '100%', outline: 'none' };

export default function ContactPage() {
  return (
    <div style={wrap}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 8 }}>Contact Us</h1>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Have any questions or suggestions? We'd love to hear from you.</p>
      </div>

      <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        <div>
          {[
            { icon: <Mail size={18} />, label: 'Email', val: 'hello@devlearnhub.com' },
            { icon: <Phone size={18} />, label: 'Phone', val: '+91 12345567890' },
            { icon: <MapPin size={18} />, label: 'Location', val: 'India' },
          ].map(item => (
            <div key={item.label} style={{ ...glass, borderRadius: 14, padding: 18, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 40, height: 40, background: 'rgba(124,58,237,0.1)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7', flexShrink: 0 }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{item.val}</div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 24 }}>
            <h3 style={{ fontWeight: 600, marginBottom: 14, fontSize: 15 }}>Follow Us</h3>
            <div style={{ display: 'flex', gap: 10 }}>
              {['🐦', '🐙', '💼', '▶️'].map((icon, i) => (
                <div key={i} style={{ width: 42, height: 42, background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18 }}>{icon}</div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ ...glass, borderRadius: 16, padding: 'clamp(20px, 4vw, 32px)' }}>
          <div className="contact-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Your Name</label>
              <input style={inputStyle} placeholder="Enter your name" />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Your Email</label>
              <input style={inputStyle} placeholder="Enter your email" type="email" />
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Message</label>
            <textarea style={{ ...inputStyle, resize: 'vertical' }} placeholder="Write your message..." rows={5} />
          </div>
          <button style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', width: '100%', padding: 13, borderRadius: 10, fontWeight: 600, fontSize: 14, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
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
