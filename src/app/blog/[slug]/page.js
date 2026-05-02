import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, Share2 } from 'lucide-react';
import { blogs } from '@/data';

export default function BlogDetail({ params }) {
  const blog = blogs.find(b => b.slug === params.slug) || blogs[0];

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '40px 24px' }}>
      <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--muted)', textDecoration: 'none', fontSize: 14, marginBottom: 32 }}>
        <ArrowLeft size={16} /> Back to Blog
      </Link>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <span className="badge" style={{ background: '#7c3aed20', color: 'var(--purple2)', border: '1px solid #7c3aed30' }}>{blog.category}</span>
        <span style={{ color: 'var(--muted)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={13} /> {blog.date}</span>
        <span style={{ color: 'var(--muted)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} /> {blog.readTime}</span>
      </div>

      <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 24 }}>{blog.title}</h1>

      <div style={{ height: 200, background: `linear-gradient(135deg, ${blog.color}20, ${blog.color}05)`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, marginBottom: 40 }}>
        {blog.icon}
      </div>

      <div className="glass" style={{ borderRadius: 14, padding: 32 }}>
        <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>{blog.desc}</p>
        <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>
          In this article, we will explore the key differences, use cases, and when to choose one over the other.
          Both are powerful tools in the modern web development ecosystem, and understanding them deeply will make you a better developer.
        </p>
        <div className="code-block" style={{ marginBottom: 24 }}>
          <span style={{ color: '#6a9955' }}>{'// Example comparison'}</span>{'\n'}
          <span style={{ color: '#9cdcfe' }}>const</span> <span style={{ color: '#4fc1ff' }}>framework</span> = <span style={{ color: '#ce9178' }}>'Next.js'</span>;{'\n'}
          <span style={{ color: '#dcdcaa' }}>console</span>.<span style={{ color: '#dcdcaa' }}>log</span>(<span style={{ color: '#ce9178' }}>`Using ${'{'}framework{'}'} for SSR`</span>);
        </div>
        <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.9 }}>
          The choice ultimately depends on your project requirements, team expertise, and performance needs.
          We recommend starting with React for learning and moving to Next.js for production applications.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
        <button className="btn-outline"><Share2 size={16} /> Share Article</button>
      </div>
    </div>
  );
}
