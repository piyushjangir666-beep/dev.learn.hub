import { BookOpen, FileText, Code2, Bookmark } from 'lucide-react';

const statCards = [
  { icon: <BookOpen size={20} />, label: 'My Courses', val: '12', sub: 'In Progress', color: '#7c3aed' },
  { icon: <FileText size={20} />, label: 'My Notes', val: '45', sub: 'Saved Notes', color: '#06b6d4' },
  { icon: <Code2 size={20} />, label: 'My Projects', val: '8', sub: 'Completed', color: '#10b981' },
  { icon: <Bookmark size={20} />, label: 'Bookmarks', val: '15', sub: 'Total', color: '#f59e0b' },
];

const recentCourses = [
  { icon: '⚛️', title: 'React - Complete Guide', progress: 75, color: '#61dafb' },
  { icon: '▲', title: 'Next.js Complete', progress: 40, color: '#fff' },
];

const recentNotes = [
  { icon: '🟨', title: 'JavaScript Complete Notes', date: 'May 20, 2024' },
  { icon: '⚛️', title: 'React Complete Notes', date: 'May 18, 2024' },
  { icon: '🟢', title: 'Node.js Complete Notes', date: 'May 15, 2024' },
];

export default function DashboardPage() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 className="font-grotesk" style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: 'var(--muted)', fontSize: 15 }}>Welcome back, John Doe 👋</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {statCards.map(s => (
          <div key={s.label} className="glass" style={{ borderRadius: 14, padding: 20, border: '1px solid var(--border)' }}>
            <div style={{ width: 40, height: 40, background: `${s.color}20`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, marginBottom: 12 }}>
              {s.icon}
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 2 }}>{s.val}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>{s.sub}</div>
            <div style={{ fontSize: 12, fontWeight: 600, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Continue Learning */}
        <div className="glass" style={{ borderRadius: 16, padding: 24, border: '1px solid var(--border)' }}>
          <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Continue Learning</h2>
          {recentCourses.map(c => (
            <div key={c.title} style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 24 }}>{c.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{c.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{c.progress}% Complete</div>
                </div>
                <button className="btn-primary" style={{ padding: '6px 14px', fontSize: 12 }}>Continue</button>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${c.progress}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Recent Notes */}
        <div className="glass" style={{ borderRadius: 16, padding: 24, border: '1px solid var(--border)' }}>
          <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Recent Notes</h2>
          {recentNotes.map(n => (
            <div key={n.title} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 22 }}>{n.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{n.title}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>{n.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
