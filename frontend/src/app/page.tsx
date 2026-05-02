'use client';

import { useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { api, CLIP_DURATIONS, ASPECT_RATIOS } from '@/lib/api';

export default function HomePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<'youtube' | 'upload'>('youtube');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [clipCount, setClipCount] = useState(3);
  const [clipDuration, setClipDuration] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleSubmit = async () => {
    setError('');
    setIsLoading(true);

    try {
      if (mode === 'youtube') {
        if (!youtubeUrl.trim()) {
          setError('Please enter a YouTube URL');
          setIsLoading(false);
          return;
        }
        const result = await api.submitYouTube({
          url: youtubeUrl.trim(),
          clipCount,
          clipDuration,
        });
        if (result.success) {
          router.push(`/project/${result.data.projectId}`);
        } else {
          setError(result.error || 'Failed to submit URL');
        }
      } else {
        if (!selectedFile) {
          setError('Please select a video file');
          setIsLoading(false);
          return;
        }
        const formData = new FormData();
        formData.append('video', selectedFile);
        formData.append('clipCount', String(clipCount));
        formData.append('clipDuration', String(clipDuration));
        formData.append('title', selectedFile.name.replace(/\.[^.]+$/, ''));

        const result = await api.uploadVideo(formData);
        if (result.success) {
          router.push(`/project/${result.data.projectId}`);
        } else {
          setError(result.error || 'Failed to upload');
        }
      }
    } catch (err) {
      setError('Connection error. Make sure the backend is running on port 5000.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
      setMode('upload');
    } else {
      setError('Please drop a valid video file');
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setMode('upload');
    }
  };

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '60px 24px 100px' }}>
      {/* Hero */}
      <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: 48 }}>
        <div style={{
          display: 'inline-flex',
          padding: '6px 16px',
          borderRadius: 20,
          background: 'rgba(139, 92, 246, 0.1)',
          border: '1px solid rgba(139, 92, 246, 0.25)',
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--accent-violet)',
          marginBottom: 20,
        }}>
          ✨ AI-Powered Video Clipping
        </div>
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1.5px',
          fontFamily: "'Space Grotesk', sans-serif",
          marginBottom: 16,
        }}>
          Turn long videos into{' '}
          <span className="gradient-text">viral clips</span>
        </h1>
        <p style={{
          fontSize: 18,
          color: 'var(--text-secondary)',
          maxWidth: 520,
          margin: '0 auto',
          lineHeight: 1.6,
        }}>
          Paste a YouTube URL or upload a video. Our AI finds the best moments, 
          adds captions, generates hooks, and creates scroll-stopping clips.
        </p>
      </div>

      {/* Input Card */}
      <div className="card animate-slide-up" style={{
        padding: 0,
        overflow: 'hidden',
        background: 'var(--gradient-card)',
        backdropFilter: 'blur(12px)',
      }}>
        {/* Mode Toggle */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-color)',
        }}>
          <button
            onClick={() => setMode('youtube')}
            style={{
              flex: 1,
              padding: '16px',
              background: mode === 'youtube' ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
              border: 'none',
              borderBottom: mode === 'youtube' ? '2px solid var(--accent-violet)' : '2px solid transparent',
              color: mode === 'youtube' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'inherit',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 18 }}>🔗</span>
            YouTube URL
          </button>
          <button
            onClick={() => setMode('upload')}
            style={{
              flex: 1,
              padding: '16px',
              background: mode === 'upload' ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
              border: 'none',
              borderBottom: mode === 'upload' ? '2px solid var(--accent-violet)' : '2px solid transparent',
              color: mode === 'upload' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'inherit',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 18 }}>📁</span>
            Upload Video
          </button>
        </div>

        <div style={{ padding: 32 }}>
          {/* YouTube URL Input */}
          {mode === 'youtube' && (
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>
                YouTube Video URL
              </label>
              <div style={{ display: 'flex', gap: 12 }}>
                <input
                  type="url"
                  className="input"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  style={{ flex: 1, fontSize: 15, padding: '14px 18px' }}
                  id="youtube-url-input"
                />
              </div>
            </div>
          )}

          {/* Upload Zone */}
          {mode === 'upload' && (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: `2px dashed ${dragActive ? 'var(--accent-violet)' : 'var(--border-color)'}`,
                borderRadius: 'var(--radius-lg)',
                padding: '48px 24px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                background: dragActive ? 'rgba(139, 92, 246, 0.08)' : 'rgba(0,0,0,0.15)',
                marginBottom: 28,
              }}
              id="upload-dropzone"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              {selectedFile ? (
                <>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🎬</div>
                  <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{selectedFile.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                    {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB • Click to change
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 40, marginBottom: 12 }} className={dragActive ? 'animate-float' : ''}>
                    {dragActive ? '📥' : '☁️'}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>
                    {dragActive ? 'Drop your video here' : 'Drag & drop your video'}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                    or click to browse • MP4, WebM, MOV, AVI • Max 500MB
                  </div>
                </>
              )}
            </div>
          )}

          {/* Clip Settings */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            marginBottom: 28,
          }}>
            {/* Clip Count */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10 }}>
                Number of Clips
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={clipCount}
                  onChange={(e) => setClipCount(parseInt(e.target.value))}
                  id="clip-count-slider"
                  style={{
                    flex: 1,
                    height: 6,
                    appearance: 'none',
                    background: `linear-gradient(to right, var(--accent-violet) 0%, var(--accent-violet) ${((clipCount - 1) / 11) * 100}%, var(--bg-tertiary) ${((clipCount - 1) / 11) * 100}%, var(--bg-tertiary) 100%)`,
                    borderRadius: 3,
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                />
                <div style={{
                  minWidth: 42,
                  height: 42,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 16,
                  color: 'var(--accent-violet)',
                }}>
                  {clipCount}
                </div>
              </div>
            </div>

            {/* Clip Duration */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10 }}>
                Clip Duration
              </label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {CLIP_DURATIONS.map(d => (
                  <button
                    key={d.value}
                    onClick={() => setClipDuration(d.value)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${clipDuration === d.value ? 'var(--accent-violet)' : 'var(--border-color)'}`,
                      background: clipDuration === d.value ? 'rgba(139, 92, 246, 0.15)' : 'var(--bg-tertiary)',
                      color: clipDuration === d.value ? 'var(--accent-violet)' : 'var(--text-secondary)',
                      fontWeight: 600,
                      fontSize: 13,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'inherit',
                    }}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#ef4444',
              fontSize: 14,
              marginBottom: 20,
            }}>
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            className="btn btn-primary btn-lg"
            onClick={handleSubmit}
            disabled={isLoading}
            id="generate-clips-btn"
            style={{
              width: '100%',
              fontSize: 16,
              padding: '16px',
              position: 'relative',
              overflow: 'hidden',
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? (
              <>
                <span style={{
                  display: 'inline-block',
                  width: 18,
                  height: 18,
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: 'white',
                  borderRadius: '50%',
                  animation: 'spin-slow 0.8s linear infinite',
                }} />
                Processing...
              </>
            ) : (
              <>⚡ Generate {clipCount} Clip{clipCount !== 1 ? 's' : ''}</>
            )}
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: 16,
        marginTop: 48,
      }}>
        {[
          { icon: '🤖', title: 'AI Clip Detection', desc: 'Automatically finds the most engaging moments' },
          { icon: '💬', title: 'Smart Captions', desc: '5 caption styles with word-level sync' },
          { icon: '🎯', title: 'Viral Hooks', desc: 'AI-generated attention-grabbing titles' },
          { icon: '🖼️', title: 'Thumbnails', desc: 'Auto-generated eye-catching thumbnails' },
          { icon: '📐', title: 'Multi-Format', desc: '9:16, 1:1, 4:5, and 16:9 aspect ratios' },
          { icon: '🆓', title: '100% Free', desc: 'Open source, no watermarks, no limits' },
        ].map((f, i) => (
          <div
            key={i}
            className="card animate-slide-up"
            style={{
              padding: 20,
              animationDelay: `${i * 0.08}s`,
              opacity: 0,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 10 }}>{f.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{f.title}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.5 }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
