const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const api = {
  // Projects
  getProjects: () => fetch(`${API_BASE}/api/projects`).then(r => r.json()),
  getProject: (id: string) => fetch(`${API_BASE}/api/projects/${id}`).then(r => r.json()),
  deleteProject: (id: string) => fetch(`${API_BASE}/api/projects/${id}`, { method: 'DELETE' }).then(r => r.json()),
  getProjectStatus: (id: string) => fetch(`${API_BASE}/api/projects/${id}/status`).then(r => r.json()),

  // Upload
  uploadVideo: (formData: FormData) =>
    fetch(`${API_BASE}/api/upload`, { method: 'POST', body: formData }).then(r => r.json()),
  submitYouTube: (data: { url: string; title?: string; clipCount?: number; clipDuration?: number }) =>
    fetch(`${API_BASE}/api/youtube`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  // Clips
  getClip: (id: string) => fetch(`${API_BASE}/api/clips/${id}`).then(r => r.json()),
  updateClipSettings: (id: string, settings: Record<string, unknown>) =>
    fetch(`${API_BASE}/api/clips/${id}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    }).then(r => r.json()),
  trimClip: (id: string, startTime: number, endTime: number) =>
    fetch(`${API_BASE}/api/clips/${id}/trim`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ startTime, endTime }),
    }).then(r => r.json()),
  getHooks: (id: string) => fetch(`${API_BASE}/api/clips/${id}/hooks`).then(r => r.json()),
  selectHook: (id: string, hookTitle: string) =>
    fetch(`${API_BASE}/api/clips/${id}/hook`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hookTitle }),
    }).then(r => r.json()),
  getCaptions: (id: string) => fetch(`${API_BASE}/api/clips/${id}/captions`).then(r => r.json()),
  updateCaptionStyle: (id: string, style: Record<string, unknown>) =>
    fetch(`${API_BASE}/api/clips/${id}/captions/style`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(style),
    }).then(r => r.json()),
  regenerateClip: (id: string) =>
    fetch(`${API_BASE}/api/clips/${id}/regenerate`, { method: 'POST' }).then(r => r.json()),

  // Export
  exportClip: (id: string) =>
    fetch(`${API_BASE}/api/clips/${id}/export`, { method: 'POST' }).then(r => r.json()),
  downloadClip: (id: string) => `${API_BASE}/api/clips/${id}/download/clip.mp4`,
  exportAll: (projectId: string) =>
    fetch(`${API_BASE}/api/projects/${projectId}/export-all`, { method: 'POST' }).then(r => r.json()),

  // Static files
  storageUrl: (path: string) => path?.startsWith('http') ? path : `${API_BASE}${path}`,
};

export const CLIP_DURATIONS = [
  { value: 30, label: '30s' },
  { value: 60, label: '60s' },
  { value: 90, label: '90s' },
  { value: 120, label: '2min' },
  { value: 180, label: '3min' },
];

export const ASPECT_RATIOS = [
  { value: '9:16', label: '9:16', desc: 'TikTok / Reels / Shorts', icon: '📱' },
  { value: '1:1', label: '1:1', desc: 'Square', icon: '⬜' },
  { value: '4:5', label: '4:5', desc: 'Instagram Post', icon: '📷' },
  { value: '16:9', label: '16:9', desc: 'YouTube / Landscape', icon: '🖥️' },
];

export const QUALITY_OPTIONS = [
  { value: '480p', label: '480p', desc: 'SD' },
  { value: '720p', label: '720p', desc: 'HD' },
  { value: '1080p', label: '1080p', desc: 'Full HD' },
  { value: '1440p', label: '1440p', desc: '2K QHD' },
  { value: '4k', label: '4K', desc: 'Ultra HD' },
];

export const CAPTION_STYLES = [
  { value: 'clean', label: 'Clean', desc: 'Simple white text', preview: 'Aa' },
  { value: 'bold', label: 'Bold', desc: 'Impact-style heavy text', preview: 'Aa' },
  { value: 'karaoke', label: 'Karaoke', desc: 'Highlight words as spoken', preview: 'Aa' },
  { value: 'modern', label: 'Modern', desc: 'Social media style', preview: 'Aa' },
  { value: 'minimal', label: 'Minimal', desc: 'Subtle, clean look', preview: 'Aa' },
  { value: 'neon', label: 'Neon', desc: 'Glowing bright text', preview: 'Aa' },
  { value: 'pop', label: 'Pop', desc: 'Pop-art contrasting text', preview: 'Aa' },
  { value: 'cinematic', label: 'Cinematic', desc: 'Elegant and elegant', preview: 'Aa' },
  { value: 'tiktok', label: 'TikTok', desc: 'Classic TikTok style', preview: 'Aa' },
];

export type ProjectStatus = 'pending' | 'downloading' | 'analyzing' | 'generating' | 'completed' | 'failed';

export function getStatusBadge(status: string) {
  switch (status) {
    case 'completed': return { class: 'badge-success', text: 'Completed' };
    case 'failed': return { class: 'badge-error', text: 'Failed' };
    case 'pending': return { class: 'badge-warning', text: 'Pending' };
    case 'processing':
    case 'downloading':
    case 'analyzing':
    case 'generating':
      return { class: 'badge-processing', text: status.charAt(0).toUpperCase() + status.slice(1) };
    default: return { class: 'badge-info', text: status };
  }
}

export function formatDuration(seconds: number) {
  if (!seconds) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function formatFileSize(bytes: number) {
  if (!bytes) return '0 B';
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

export function timeAgo(dateStr: string) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
