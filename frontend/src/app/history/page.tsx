'use client';

import { useState, useEffect } from 'react';
import { api, getStatusBadge, formatDuration, timeAgo } from '@/lib/api';

interface Project {
  id: string;
  title: string;
  status: string;
  clipCount: number;
  clipDuration: number;
  completedClips: number;
  createdAt: string;
  sourceVideo?: {
    sourceType: string;
    durationSeconds?: number;
  };
}

export default function HistoryPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const result = await api.getProjects();
        if (result.success) setProjects(result.data);
      } catch {} finally { setLoading(false); }
    }
    load();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{
        fontSize: 28,
        fontWeight: 800,
        fontFamily: "'Space Grotesk', sans-serif",
        letterSpacing: '-0.5px',
        marginBottom: 8,
      }}>
        History
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 32 }}>
        All your past projects
      </p>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <div style={{
            width: 36, height: 36, margin: '0 auto 12px',
            border: '2px solid var(--border-color)',
            borderTopColor: 'var(--accent-violet)',
            borderRadius: '50%',
            animation: 'spin-slow 0.8s linear infinite',
          }} />
        </div>
      ) : projects.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px 24px' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📂</div>
          <p style={{ color: 'var(--text-muted)' }}>No projects yet</p>
          <a href="/" className="btn btn-primary" style={{ marginTop: 16 }}>Create First Project</a>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {projects.map((p, i) => {
            const badge = getStatusBadge(p.status);
            return (
              <a
                key={p.id}
                href={`/project/${p.id}`}
                className="animate-slide-up"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '16px 20px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'all 0.2s',
                  animationDelay: `${i * 0.04}s`,
                  opacity: 0,
                }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.borderColor = 'var(--border-glow)';
                  (e.target as HTMLElement).style.transform = 'translateX(4px)';
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.borderColor = 'var(--border-color)';
                  (e.target as HTMLElement).style.transform = 'translateX(0)';
                }}
              >
                <div style={{
                  width: 44, height: 44,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  flexShrink: 0,
                }}>
                  {p.sourceVideo?.sourceType === 'youtube' ? '🔗' : '📁'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontWeight: 600, fontSize: 14,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}>
                    {p.title}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    {p.completedClips}/{p.clipCount} clips • {p.clipDuration}s
                    {p.sourceVideo?.durationSeconds && ` • Source: ${formatDuration(p.sourceVideo.durationSeconds)}`}
                  </div>
                </div>
                <span className={`badge ${badge.class}`}>{badge.text}</span>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {timeAgo(p.createdAt)}
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
