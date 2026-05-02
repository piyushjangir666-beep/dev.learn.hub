'use client';

export default function DashboardSettings() {
  return (
    <div>
      <h1 className="font-grotesk" style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Settings</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 600 }}>
        {/* Profile */}
        <div className="glass" style={{ borderRadius: 16, padding: 28, border: '1px solid var(--border)' }}>
          <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Profile Settings</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>First Name</label>
              <input className="input" defaultValue="John" />
            </div>
            <div>
              <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Last Name</label>
              <input className="input" defaultValue="Doe" />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Email</label>
            <input className="input" defaultValue="john@example.com" type="email" />
          </div>
          <button className="btn-primary">Save Changes</button>
        </div>

        {/* Password */}
        <div className="glass" style={{ borderRadius: 16, padding: 28, border: '1px solid var(--border)' }}>
          <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Change Password</h2>
          {['Current Password', 'New Password', 'Confirm Password'].map(label => (
            <div key={label} style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>{label}</label>
              <input className="input" type="password" placeholder={`Enter ${label.toLowerCase()}`} />
            </div>
          ))}
          <button className="btn-primary">Update Password</button>
        </div>
      </div>
    </div>
  );
}
