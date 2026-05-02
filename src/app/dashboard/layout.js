'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, FileText, Code2, Settings, LogOut, Download, Bookmark, Menu, X } from 'lucide-react';

const navItems = [
  { href: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { href: '/dashboard/courses', icon: <BookOpen size={18} />, label: 'My Courses' },
  { href: '/dashboard/notes', icon: <FileText size={18} />, label: 'My Notes' },
  { href: '/dashboard/projects', icon: <Code2 size={18} />, label: 'My Projects' },
  { href: '/dashboard/settings', icon: <Settings size={18} />, label: 'Settings' },
];

export default function DashboardLayout({ children }) {
  const path = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const SidebarContent = () => (
    <>
      <div style={{ marginBottom: 8 }}>
        <p style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 10px', marginBottom: 8 }}>Menu</p>
        {navItems.map(item => (
          <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} style={{ textDecoration: 'none' }}>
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
        {[{ icon: <Bookmark size={18} />, label: 'Bookmarks' }, { icon: <Download size={18} />, label: 'Downloads' }].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, marginBottom: 4, fontSize: 14, color: 'var(--muted)', cursor: 'pointer' }}>
            {item.icon} {item.label}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, fontSize: 14, color: '#ef4444', cursor: 'pointer' }}>
          <LogOut size={18} /> Logout
        </div>
      </div>
    </>
  );

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 60px)' }}>
      {/* Desktop Sidebar */}
      <aside className="dash-sidebar-desktop" style={{ width: 220, background: 'var(--bg2)', borderRight: '1px solid var(--border)', padding: '20px 12px', flexShrink: 0, position: 'sticky', top: 60, height: 'calc(100vh - 60px)', overflowY: 'auto' }}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex' }}>
          <div style={{ width: 240, background: 'var(--bg2)', borderRight: '1px solid var(--border)', padding: '20px 12px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, padding: '0 10px' }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>Menu</span>
              <button onClick={() => setSidebarOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <SidebarContent />
          </div>
          <div onClick={() => setSidebarOpen(false)} style={{ flex: 1, background: 'rgba(0,0,0,0.6)' }} />
        </div>
      )}

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Mobile header */}
        <div className="dash-mobile-header" style={{ display: 'none', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg2)', position: 'sticky', top: 0, zIndex: 10 }}>
          <button onClick={() => setSidebarOpen(true)} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px', display: 'flex', alignItems: 'center', color: 'var(--text)', cursor: 'pointer' }}>
            <Menu size={18} />
          </button>
          <span style={{ fontWeight: 700, fontSize: 15 }}>Dashboard</span>
        </div>
        <div className="dash-content" style={{ padding: '28px 28px' }}>
          {children}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .dash-sidebar-desktop { display: none !important; }
          .dash-mobile-header { display: flex !important; }
          .dash-content { padding: 20px 16px !important; }
        }
      `}</style>
    </div>
  );
}
