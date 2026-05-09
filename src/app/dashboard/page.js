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

const glass = { background: 'rgba(22,22,31,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.07)' };

export default function DashboardPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 800, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Welcome back, John Doe 👋</p>
      </div>

      <div className="dash-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {statCards.map(s => (
          <div key={s.label} style={{ ...glass, borderRadius: 14, padding: 18 }}>
            <div style={{ width: 36, height: 36, background: `${s.color}20`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 2 }}>{s.val}</div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>{s.sub}</div>
            <div style={{ fontSize: 11, fontWeight: 600, marginTop: 3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="dash-bottom" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={{ ...glass, borderRadius: 16, padding: 20 }}>
          <h2 style={{ fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Continue Learning</h2>
          {recentCourses.map(c => (
            <div key={c.title} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 22 }}>{c.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>{c.progress}% Complete</div>
                </div>
                <button style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', padding: '5px 12px', borderRadius: 8, fontWeight: 600, fontSize: 11, border: 'none', cursor: 'pointer', flexShrink: 0 }}>Continue</button>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', background: 'linear-gradient(90deg, #7c3aed, #06b6d4)', borderRadius: 3, width: `${c.progress}%`, transition: 'width 1s ease' }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...glass, borderRadius: 16, padding: 20 }}>
          <h2 style={{ fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Recent Notes</h2>
          {recentNotes.map(n => (
            <div key={n.title} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <span style={{ fontSize: 20 }}>{n.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{n.title}</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>{n.date}</div>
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
