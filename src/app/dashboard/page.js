import { BookOpen, FileText, Code2, Bookmark } from 'lucide-react';

const statCards = [
  { icon: <BookOpen size={20} />, label: 'My Courses', val: '12', sub: 'In Progress', color: '#7c3aed' },
  { icon: <FileText size={20} />, label: 'My Notes', val: '45', sub: 'Saved Notes', color: '#06b6d4' },
  { icon: <Code2 size={20} />, label: 'My Projects', val: '8', sub: 'Completed', color: '#10b981' },
  { icon: <Bookmark size={20} />, label: 'Bookmarks', val: '15', sub: 'Total', color: '#f59e0b' },
];

const recentCourses = [
  { icon: '⚛️', title: 'React - Complete Guide', progress: 75 },
  { icon: '▲', title: 'Next.js Complete', progress: 40 },
];

const recentNotes = [
  { icon: '🟨', title: 'JavaScript Complete Notes', date: 'May 20, 2024' },
  { icon: '⚛️', title: 'React Complete Notes', date: 'May 18, 2024' },
  { icon: '🟢', title: 'Node.js Complete Notes', date: 'May 15, 2024' },
];

export default function DashboardPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-grotesk" style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Welcome back, John Doe 👋</p>
      </div>

      {/* Stats */}
      <div className="dash-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {statCards.map(s => (
          <div key={s.label} className="glass" style={{ borderRadius: 14, padding: 18, border: '1px solid var(--border)' }}>
            <div style={{ width: 36, height: 36, background: `${s.color}20`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, marginBottom: 10 }}>
              {s.icon}
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 2 }}>{s.val}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{s.sub}</div>
            <div style={{ fontSize: 11, fontWeight: 600, marginTop: 3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="dash-bottom" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Continue Learning */}
        <div className="glass" style={{ borderRadius: 16, padding: 20, border: '1px solid var(--border)' }}>
          <h2 style={{ fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Continue Learning</h2>
          {recentCourses.map(c => (
            <div key={c.title} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 22 }}>{c.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{c.progress}% Complete</div>
                </div>
                <button className="btn-primary" style={{ padding: '5px 12px', fontSize: 11, flexShrink: 0 }}>Continue</button>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${c.progress}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Recent Notes */}
        <div className="glass" style={{ borderRadius: 16, padding: 20, border: '1px solid var(--border)' }}>
          <h2 style={{ fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Recent Notes</h2>
          {recentNotes.map(n => (
            <div key={n.title} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 20 }}>{n.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{n.title}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>{n.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .dash-stats { grid-template-columns: repeat(2, 1fr) !important; }
          .dash-bottom { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
