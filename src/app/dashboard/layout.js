'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, FileText, Code2, Settings, LogOut, Download, Bookmark, Code } from 'lucide-react';

const navItems = [
  { href: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { href: '/dashboard/courses', icon: <BookOpen size={18} />, label: 'My Courses' },
  { href: '/dashboard/notes', icon: <FileText size={18} />, label: 'My Notes' },
  { href: '/dashboard/projects', icon: <Code2 size={18} />, label: 'My Projects' },
  { href: '/dashboard/settings', icon: <Settings size={18} />, label: 'Settings' },
];

export default function DashboardLayout({ children }) {
  const path = usePathname();

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <aside style={{ width: 220, background: 'var(--bg2)', borderRight: '1px solid var(--border)', padding: '24px 12px', flexShrink: 0, position: 'sticky', top: 64, height: 'calc(100vh - 64px)', overflowY: 'auto' }}>
        <div style={{ marginBottom: 8 }}>
          <p style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 10px', marginBottom: 8 }}>Menu</p>
          {navItems.map(item => (
            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, marginBottom: 4, fontSize: 14, fontWeight: 500,
                background: path === item.href ? '#7c3aed20' : 'transparent',
                color: path === item.href ? 'var(--purple2)' : 'var(--muted)',
                borderLeft: path === item.href ? '3px solid var(--purple)' : '3px solid transparent',
              }}>
                {item.icon} {item.label}
              </div>
            </Link>
          ))}
        </div>

        <div style={{ marginTop: 16 }}>
          <p style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 10px', marginBottom: 8 }}>Other</p>
          {[
            { icon: <Bookmark size={18} />, label: 'Bookmarks' },
            { icon: <Download size={18} />, label: 'Downloads' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, marginBottom: 4, fontSize: 14, color: 'var(--muted)', cursor: 'pointer' }}>
              {item.icon} {item.label}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, fontSize: 14, color: '#ef4444', cursor: 'pointer' }}>
            <LogOut size={18} /> Logout
          </div>
        </div>
      </aside>

      {/* Content */}
      <div style={{ flex: 1, padding: '32px 32px', overflowY: 'auto' }}>
        {children}
      </div>
    </div>
  );
}
