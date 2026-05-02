import Link from 'next/link';
import { notes } from '@/data';

export default function DashboardNotes() {
  return (
    <div>
      <h1 className="font-grotesk" style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>My Notes</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {notes.map(n => (
          <div key={n.id} className="glass" style={{ borderRadius: 14, padding: 18, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 28 }}>{n.icon}</span>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontWeight: 600, fontSize: 14 }}>{n.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: 12 }}>{n.pages} Pages · {n.updated}</p>
            </div>
            <Link href={`/notes/${n.id}`} className="btn-outline" style={{ textDecoration: 'none', fontSize: 12, padding: '7px 14px' }}>Read</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
