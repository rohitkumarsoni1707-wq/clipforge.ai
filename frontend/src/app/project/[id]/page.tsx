'use client';

import { useState, useEffect, use } from 'react';
import { api, getStatusBadge, formatDuration, ASPECT_RATIOS, QUALITY_OPTIONS, CAPTION_STYLES, CLIP_DURATIONS } from '@/lib/api';

interface Clip {
  id: string;
  clipIndex: number;
  startTime: number;
  endTime: number;
  duration: number;
  viralScore: number;
  hookTitle: string;
  hookSuggestions: string[];
  status: string;
  filePath: string | null;
  previewPath: string | null;
  settings: {
    aspectRatio: string;
    quality: string;
    captionStyle: string;
    fontSize: number;
    fontColor: string;
    captionPosition: string;
    captionBackground: boolean;
    captionAnimation: string;
    showHook: boolean;
  } | null;
  thumbnail: { filePath: string | null; titleText: string } | null;
  captions: { id: string; text: string; startTime: number; endTime: number }[];
}

interface ProjectData {
  id: string;
  title: string;
  status: string;
  clipCount: number;
  clipDuration: number;
  errorMessage?: string;
  sourceVideo: {
    sourceType: string;
    sourceUrl?: string;
    durationSeconds?: number;
    transcriptRaw?: string;
    metadata?: string;
  } | null;
  clips: Clip[];
}

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [project, setProject] = useState<ProjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeClip, setActiveClip] = useState<string | null>(null);
  const [editingClip, setEditingClip] = useState<string | null>(null);
  const [statusText, setStatusText] = useState('');

  useEffect(() => {
    loadProject();
    const interval = setInterval(() => {
      loadProject();
    }, 3000);
    return () => clearInterval(interval);
  }, [id]);

  async function loadProject() {
    try {
      const result = await api.getProject(id);
      if (result.success) {
        setProject(result.data);
        if (result.data.status === 'completed' || result.data.status === 'failed') {
          // No need to keep polling
        }
      }
    } catch {
      console.error('Failed to load project');
    } finally {
      setLoading(false);
    }
  }

  async function handleSelectHook(clipId: string, hook: string) {
    await api.selectHook(clipId, hook);
    loadProject();
  }

  async function handleUpdateSettings(clipId: string, settings: Record<string, unknown>) {
    await api.updateClipSettings(clipId, settings);
    loadProject();
  }

  async function handleDownload(clipId: string) {
    try {
      const url = api.downloadClip(clipId);
      const response = await fetch(url);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      // Extract filename from Content-Disposition header or use default
      const disposition = response.headers.get('Content-Disposition');
      let fileName = `clip_${clipId.slice(0, 8)}.mp4`;
      if (disposition) {
        const match = disposition.match(/filename="?([^";\n]+)"?/);
        if (match) fileName = match[1];
      }
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error('Download error:', err);
      alert('Download failed. Please try again.');
    }
  }

  async function handleExportAll() {
    const completedClipsList = project?.clips.filter(c => c.status === 'completed') || [];
    for (const clip of completedClipsList) {
      await handleDownload(clip.id);
    }
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 48, height: 48, margin: '0 auto 16px',
            border: '3px solid var(--border-color)',
            borderTopColor: 'var(--accent-violet)',
            borderRadius: '50%',
            animation: 'spin-slow 0.8s linear infinite',
          }} />
          <div style={{ color: 'var(--text-muted)' }}>Loading project...</div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 24px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>😕</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Project not found</h2>
        <a href="/dashboard" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Dashboard</a>
      </div>
    );
  }

  const completedClips = project.clips.filter(c => c.status === 'completed');
  const isProcessing = !['completed', 'failed'].includes(project.status);
  const badge = getStatusBadge(project.status);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px 80px' }}>
      {/* Header */}
      <div className="animate-fade-in" style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <a href="/dashboard" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: 14 }}>
            ← Dashboard
          </a>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span className={`badge ${badge.class}`}>{badge.text}</span>
        </div>
        <h1 style={{
          fontSize: 24,
          fontWeight: 800,
          fontFamily: "'Space Grotesk', sans-serif",
          letterSpacing: '-0.5px',
          marginBottom: 8,
        }}>
          {project.title}
        </h1>
        <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--text-muted)' }}>
          <span>🎬 {project.clipCount} clips × {project.clipDuration}s</span>
          {project.sourceVideo?.durationSeconds && (
            <span>⏱️ Source: {formatDuration(project.sourceVideo.durationSeconds)}</span>
          )}
          <span>{project.sourceVideo?.sourceType === 'youtube' ? '🔗 YouTube' : '📁 Upload'}</span>
        </div>
      </div>

      {/* Processing Status */}
      {isProcessing && (
        <div className="card animate-pulse-glow" style={{ marginBottom: 32, background: 'rgba(139, 92, 246, 0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
            <div style={{
              width: 40, height: 40,
              border: '3px solid var(--border-color)',
              borderTopColor: 'var(--accent-violet)',
              borderRadius: '50%',
              animation: 'spin-slow 1s linear infinite',
            }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Processing your video...</div>
              <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                AI is analyzing and generating clips. This may take a few minutes.
              </div>
            </div>
          </div>
          <div className="progress-track" style={{ height: 8, borderRadius: 4 }}>
            <div className="progress-fill animate-shimmer" style={{
              width: `${completedClips.length > 0 ? (completedClips.length / project.clipCount) * 100 : 15}%`,
              minWidth: '15%',
              borderRadius: 4,
            }} />
          </div>
        </div>
      )}

      {/* Failed Status */}
      {project.status === 'failed' && (
        <div style={{
          padding: '20px 24px',
          borderRadius: 'var(--radius-lg)',
          background: 'rgba(239, 68, 68, 0.08)',
          border: '1px solid rgba(239, 68, 68, 0.25)',
          marginBottom: 32,
        }}>
          <div style={{ fontWeight: 700, color: '#ef4444', marginBottom: 4 }}>Processing Failed</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            {project.errorMessage || 'An error occurred during processing. Please try again.'}
          </div>
        </div>
      )}

      {/* Action Bar */}
      {completedClips.length > 0 && (
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>
            Generated Clips ({completedClips.length})
          </div>
          <button className="btn btn-primary" onClick={handleExportAll}>
            📥 Download All ({completedClips.length})
          </button>
        </div>
      )}

      {/* Clips Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 20,
      }}>
        {project.clips.map((clip, i) => {
          const clipBadge = getStatusBadge(clip.status);
          const isEditing = editingClip === clip.id;

          return (
            <div
              key={clip.id}
              className="card animate-slide-up"
              style={{
                padding: 0,
                overflow: 'hidden',
                animationDelay: `${i * 0.08}s`,
                opacity: 0,
                borderColor: isEditing ? 'var(--accent-violet)' : undefined,
              }}
            >
              {/* Video Preview */}
              <div style={{
                position: 'relative',
                background: '#000',
                aspectRatio: '9/16',
                maxHeight: 360,
                overflow: 'hidden',
              }}>
                {clip.status === 'completed' && clip.previewPath ? (
                  <video
                    src={api.storageUrl(clip.previewPath)}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    controls
                    muted
                    preload="metadata"
                  />
                ) : clip.status === 'processing' ? (
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    height: '100%', flexDirection: 'column', gap: 12,
                  }}>
                    <div style={{
                      width: 32, height: 32,
                      border: '2px solid var(--border-color)',
                      borderTopColor: 'var(--accent-violet)',
                      borderRadius: '50%',
                      animation: 'spin-slow 0.8s linear infinite',
                    }} />
                    <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>Rendering...</span>
                  </div>
                ) : clip.status === 'failed' ? (
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    height: '100%', flexDirection: 'column', gap: 8,
                  }}>
                    <span style={{ fontSize: 32 }}>❌</span>
                    <span style={{ color: '#ef4444', fontSize: 13 }}>Failed</span>
                  </div>
                ) : (
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    height: '100%',
                  }}>
                    <span style={{ fontSize: 32, opacity: 0.3 }}>🎬</span>
                  </div>
                )}

                {/* Viral Score Badge */}
                <div style={{
                  position: 'absolute', top: 12, left: 12,
                  padding: '4px 10px',
                  borderRadius: 12,
                  background: clip.viralScore >= 60 ? 'rgba(16, 185, 129, 0.9)' : clip.viralScore >= 30 ? 'rgba(245, 158, 11, 0.9)' : 'rgba(100, 100, 120, 0.9)',
                  fontSize: 11,
                  fontWeight: 700,
                  color: 'white',
                }}>
                  🔥 {Math.round(clip.viralScore)}
                </div>

                <div style={{ position: 'absolute', top: 12, right: 12 }}>
                  <span className={`badge ${clipBadge.class}`} style={{ fontSize: 11 }}>
                    {clipBadge.text}
                  </span>
                </div>
              </div>

              {/* Clip Info */}
              <div style={{ padding: '16px 18px' }}>
                {/* Hook Title */}
                <div style={{
                  fontWeight: 700,
                  fontSize: 14,
                  marginBottom: 8,
                  lineHeight: 1.4,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>
                  {clip.hookTitle || `Clip ${clip.clipIndex + 1}`}
                </div>

                <div style={{
                  display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-muted)', marginBottom: 12,
                }}>
                  <span>⏱ {formatDuration(clip.duration)}</span>
                  <span>📍 {formatDuration(clip.startTime)} - {formatDuration(clip.endTime)}</span>
                </div>

                {/* Settings Preview */}
                {clip.settings && (
                  <div style={{
                    display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12,
                  }}>
                    <span className="badge badge-info">{clip.settings.aspectRatio}</span>
                    <span className="badge badge-info">{clip.settings.quality}</span>
                    <span className="badge badge-info">{clip.settings.captionStyle}</span>
                  </div>
                )}

                {/* Hook Suggestions (expandable) */}
                {isEditing && clip.hookSuggestions && clip.hookSuggestions.length > 0 && (
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                      Hook Suggestions:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {clip.hookSuggestions.slice(0, 5).map((hook, hi) => (
                        <button
                          key={hi}
                          onClick={() => handleSelectHook(clip.id, hook)}
                          style={{
                            textAlign: 'left',
                            padding: '6px 10px',
                            borderRadius: 'var(--radius-sm)',
                            border: `1px solid ${clip.hookTitle === hook ? 'var(--accent-violet)' : 'var(--border-color)'}`,
                            background: clip.hookTitle === hook ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
                            color: 'var(--text-secondary)',
                            fontSize: 12,
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                            transition: 'all 0.15s',
                          }}
                        >
                          {hook}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Settings Panel (expandable) */}
                {isEditing && clip.settings && (
                  <div style={{ marginTop: 12, padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    {/* Aspect Ratio */}
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>ASPECT RATIO</div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {ASPECT_RATIOS.map(ar => (
                          <button
                            key={ar.value}
                            onClick={() => handleUpdateSettings(clip.id, { aspectRatio: ar.value })}
                            title={ar.desc}
                            style={{
                              padding: '5px 10px',
                              borderRadius: 6,
                              border: `1px solid ${clip.settings!.aspectRatio === ar.value ? 'var(--accent-violet)' : 'var(--border-color)'}`,
                              background: clip.settings!.aspectRatio === ar.value ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                              color: clip.settings!.aspectRatio === ar.value ? 'var(--accent-violet)' : 'var(--text-muted)',
                              fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                            }}
                          >
                            {ar.icon} {ar.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quality */}
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>QUALITY</div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {QUALITY_OPTIONS.map(q => (
                          <button
                            key={q.value}
                            onClick={() => handleUpdateSettings(clip.id, { quality: q.value })}
                            style={{
                              padding: '5px 12px',
                              borderRadius: 6,
                              border: `1px solid ${clip.settings!.quality === q.value ? 'var(--accent-violet)' : 'var(--border-color)'}`,
                              background: clip.settings!.quality === q.value ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                              color: clip.settings!.quality === q.value ? 'var(--accent-violet)' : 'var(--text-muted)',
                              fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                            }}
                          >
                            {q.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Caption Style */}
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>CAPTION STYLE</div>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {CAPTION_STYLES.map(cs => (
                          <button
                            key={cs.value}
                            onClick={() => handleUpdateSettings(clip.id, { captionStyle: cs.value })}
                            style={{
                              padding: '5px 10px',
                              borderRadius: 6,
                              border: `1px solid ${clip.settings!.captionStyle === cs.value ? 'var(--accent-violet)' : 'var(--border-color)'}`,
                              background: clip.settings!.captionStyle === cs.value ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                              color: clip.settings!.captionStyle === cs.value ? 'var(--accent-violet)' : 'var(--text-muted)',
                              fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                            }}
                          >
                            {cs.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditingClip(isEditing ? null : clip.id)}
                    style={{ flex: 1, fontSize: 12 }}
                  >
                    {isEditing ? '✕ Close' : '⚙️ Edit'}
                  </button>
                  {clip.status === 'completed' && (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleDownload(clip.id)}
                      style={{ flex: 1, fontSize: 12 }}
                    >
                      📥 Download
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
