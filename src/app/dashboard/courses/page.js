import Link from 'next/link';
import { courses } from '@/data';

export default function DashboardCourses() {
  return (
    <div>
      <h1 className="font-grotesk" style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>My Courses</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
        {courses.map(c => (
          <div key={c.id} className="glass card-hover" style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
            <div style={{ height: 90, background: `linear-gradient(135deg, ${c.color}25, ${c.color}08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>{c.icon}</div>
            <div style={{ padding: 16 }}>
              <h3 style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>{c.title}</h3>
              <div className="progress-bar" style={{ marginBottom: 8 }}>
                <div className="progress-fill" style={{ width: `${Math.floor(Math.random() * 80 + 10)}%` }} />
              </div>
              <Link href={`/courses/${c.id}`} className="btn-primary" style={{ textDecoration: 'none', fontSize: 12, padding: '7px 14px', display: 'inline-flex' }}>Continue</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
