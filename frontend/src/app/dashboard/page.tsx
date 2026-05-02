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
    metadata?: { thumbnail?: string; channel?: string };
  };
}

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
    const interval = setInterval(loadProjects, 5000);
    return () => clearInterval(interval);
  }, []);

  async function loadProjects() {
    try {
      const result = await api.getProjects();
      if (result.success) setProjects(result.data);
    } catch {
      console.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this project and all its clips?')) return;
    await api.deleteProject(id);
    loadProjects();
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{
            fontSize: 28,
            fontWeight: 800,
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: '-0.5px',
          }}>
            Dashboard
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>
            {projects.length} project{projects.length !== 1 ? 's' : ''}
          </p>
        </div>
        <a href="/" className="btn btn-primary">+ New Project</a>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 80 }}>
          <div style={{
            width: 40, height: 40, margin: '0 auto 16px',
            border: '3px solid var(--border-color)',
            borderTopColor: 'var(--accent-violet)',
            borderRadius: '50%',
            animation: 'spin-slow 0.8s linear infinite',
          }} />
          <div style={{ color: 'var(--text-muted)' }}>Loading projects...</div>
        </div>
      ) : projects.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '80px 24px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎬</div>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>No projects yet</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
            Upload a video or paste a YouTube URL to get started
          </p>
          <a href="/" className="btn btn-primary">Create Your First Clip</a>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 20,
        }}>
          {projects.map((project, i) => {
            const badge = getStatusBadge(project.status);
            return (
              <a
                key={project.id}
                href={`/project/${project.id}`}
                className="card animate-slide-up"
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  padding: 0,
                  overflow: 'hidden',
                  animationDelay: `${i * 0.05}s`,
                  opacity: 0,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Thumbnail / Preview */}
                <div style={{
                  height: 160,
                  background: 'linear-gradient(135deg, var(--bg-tertiary), var(--bg-card))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {project.sourceVideo?.metadata?.thumbnail ? (
                    <img
                      src={project.sourceVideo.metadata.thumbnail}
                      alt=""
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{ fontSize: 48, opacity: 0.3 }}>🎬</div>
                  )}
                  <div style={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                  }}>
                    <span className={`badge ${badge.class}`}>{badge.text}</span>
                  </div>
                  {project.sourceVideo?.durationSeconds && (
                    <div style={{
                      position: 'absolute',
                      bottom: 12,
                      right: 12,
                      padding: '4px 8px',
                      background: 'rgba(0,0,0,0.7)',
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 600,
                    }}>
                      {formatDuration(project.sourceVideo.durationSeconds)}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div style={{ padding: '16px 20px', flex: 1 }}>
                  <h3 style={{
                    fontSize: 15,
                    fontWeight: 700,
                    marginBottom: 8,
                    lineHeight: 1.3,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>
                    {project.title}
                  </h3>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    color: 'var(--text-muted)',
                  }}>
                    <span>
                      {project.completedClips}/{project.clipCount} clips • {project.clipDuration}s
                    </span>
                    <span>{timeAgo(project.createdAt)}</span>
                  </div>

                  {/* Progress bar for processing projects */}
                  {(project.status === 'processing' || project.status === 'generating') && (
                    <div className="progress-track" style={{ marginTop: 12 }}>
                      <div
                        className="progress-fill"
                        style={{
                          width: `${project.clipCount > 0 ? (project.completedClips / project.clipCount) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div style={{
                  padding: '12px 20px',
                  borderTop: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {project.sourceVideo?.sourceType === 'youtube' ? '🔗 YouTube' : '📁 Upload'}
                  </span>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleDelete(project.id);
                    }}
                    style={{ color: 'var(--text-muted)', fontSize: 12 }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
