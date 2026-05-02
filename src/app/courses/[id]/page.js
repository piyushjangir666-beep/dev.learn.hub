import Link from 'next/link';
import { ArrowLeft, Clock, Users, Star, BookOpen, CheckCircle, Play } from 'lucide-react';
import { courses } from '@/data';

export default function CourseDetail({ params }) {
  const course = courses.find(c => c.id === parseInt(params.id)) || courses[0];

  const curriculum = [
    'Introduction & Setup', 'Core Concepts', 'Components & Props', 'State Management',
    'Hooks Deep Dive', 'API Integration', 'Authentication', 'Deployment & CI/CD',
  ];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <Link href="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--muted)', textDecoration: 'none', fontSize: 14, marginBottom: 32 }}>
        <ArrowLeft size={16} /> Back to Courses
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 40 }}>
        <div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
            <span className={`badge ${course.tag}`}>{course.category}</span>
            <span className={`badge diff-${course.level.toLowerCase()}`}>{course.level}</span>
          </div>
          <h1 className="font-grotesk" style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>{course.title}</h1>
          <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.7, marginBottom: 24 }}>
            Master {course.title} from scratch to advanced. Build real-world projects and get job-ready skills.
          </p>

          <div style={{ display: 'flex', gap: 24, marginBottom: 32, flexWrap: 'wrap' }}>
            {[
              { icon: <Star size={16} />, val: `${course.rating} Rating` },
              { icon: <Users size={16} />, val: `${course.students.toLocaleString()} Students` },
              { icon: <Clock size={16} />, val: `${course.hours} Hours` },
              { icon: <BookOpen size={16} />, val: '8 Sections' },
            ].map(item => (
              <div key={item.val} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--muted)', fontSize: 14 }}>
                <span style={{ color: 'var(--purple2)' }}>{item.icon}</span> {item.val}
              </div>
            ))}
          </div>

          {/* Curriculum */}
          <div className="glass" style={{ borderRadius: 14, padding: 24 }}>
            <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Course Curriculum</h2>
            {curriculum.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i < curriculum.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: 32, height: 32, background: '#7c3aed20', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Play size={14} color="var(--purple2)" />
                </div>
                <span style={{ fontSize: 14 }}>{item}</span>
                <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--muted)' }}>~{Math.floor(Math.random() * 60 + 30)} min</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Card */}
        <div>
          <div className="glass glow" style={{ borderRadius: 16, overflow: 'hidden', position: 'sticky', top: 80 }}>
            <div style={{ height: 160, background: `linear-gradient(135deg, ${course.color}30, ${course.color}10)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64 }}>
              {course.icon}
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--purple2)', marginBottom: 4 }}>₹{course.price}</div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: 12, padding: '14px' }}>Enroll Now</button>
              <button className="btn-outline" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>Try Free Preview</button>
              <div style={{ marginTop: 20 }}>
                {['Full lifetime access', 'Certificate of completion', 'Downloadable resources', '30-day money back'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontSize: 13, color: 'var(--muted)' }}>
                    <CheckCircle size={14} color="var(--green)" /> {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
