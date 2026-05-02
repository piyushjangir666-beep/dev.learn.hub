import Link from 'next/link';
import { ArrowLeft, Download, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { notes } from '@/data';

export default function NoteDetail({ params }) {
  const note = notes.find(n => n.id === parseInt(params.id)) || notes[0];

  const toc = [
    '1. Introduction', '2. Variables & Data Types', '3. Operators',
    '4. Conditional Statements', '5. Loops', '6. Functions',
    '7. Arrays', '8. Objects', '9. DOM Manipulation', '10. Events', '11. ES6+ Features', '12. Projects',
  ];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <Link href="/notes" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--muted)', textDecoration: 'none', fontSize: 14, marginBottom: 32 }}>
        <ArrowLeft size={16} /> Back to Notes
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 40 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
            <h1 className="font-grotesk" style={{ fontSize: 30, fontWeight: 800 }}>{note.title}</h1>
            <span className={`badge diff-${note.level.toLowerCase()}`}>{note.level}</span>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 32 }}>
            📄 {note.pages} Pages · Last Updated: {note.updated}
          </p>

          <div style={{ display: 'flex', gap: 12, marginBottom: 40 }}>
            <button className="btn-primary"><Download size={16} /> Download PDF</button>
            <button className="btn-outline"><Share2 size={16} /> Share</button>
          </div>

          {/* Content Preview */}
          <div className="glass" style={{ borderRadius: 14, padding: 28 }}>
            <h2 style={{ fontWeight: 700, fontSize: 20, marginBottom: 20 }}>1. Introduction</h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: 20 }}>
              {note.topic} is a versatile programming language used to create dynamic and interactive web content.
              It runs in the browser and on the server (Node.js), making it one of the most popular languages in the world.
            </p>
            <div className="code-block" style={{ marginBottom: 20 }}>
              <span style={{ color: '#6a9955' }}>{'// This is a simple code example'}</span>{'\n'}
              <span style={{ color: '#9cdcfe' }}>let</span> <span style={{ color: '#4fc1ff' }}>message</span> = <span style={{ color: '#ce9178' }}>"Hello, DevLearnHub!"</span>;{'\n'}
              <span style={{ color: '#dcdcaa' }}>console</span>.<span style={{ color: '#dcdcaa' }}>log</span>(<span style={{ color: '#4fc1ff' }}>message</span>);
            </div>
            <div style={{ background: '#0d1117', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 16px' }}>
              <span style={{ color: 'var(--muted)', fontSize: 12 }}>Output:</span>
              <div className="font-code" style={{ color: '#10b981', fontSize: 13, marginTop: 4 }}>Hello, DevLearnHub! ✓</div>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
            <button className="btn-outline"><ChevronLeft size={16} /> Previous</button>
            <button className="btn-primary">Next <ChevronRight size={16} /></button>
          </div>
        </div>

        {/* TOC */}
        <div>
          <div className="glass" style={{ borderRadius: 14, padding: 20, position: 'sticky', top: 80 }}>
            <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Table of Contents</h3>
            {toc.map((item, i) => (
              <div key={i} style={{ padding: '7px 0', borderBottom: i < toc.length - 1 ? '1px solid var(--border)' : 'none', fontSize: 13, color: i === 0 ? 'var(--purple2)' : 'var(--muted)', cursor: 'pointer' }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
