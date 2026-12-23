import { POS_GROUPS, POS_LABELS_CZ } from '../data/leagues.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderCrest(club, size = 34) {
  const p = club?.primary || '#10b981';
  const s = club?.secondary || '#ffffff';
  const short = escapeHtml((club?.short || 'FC').slice(0, 3));
  return `
    <span class="crest" style="width:${size}px;height:${size}px;">
      <svg viewBox="0 0 64 64" width="${size}" height="${size}">
        <path d="M32 4 L56 13 V33 C56 47 45 56 32 60 C19 56 8 47 8 33 V13 Z" fill="${p}" stroke="${s}" stroke-width="3.5"/>
        <path d="M32 6 V58" stroke="${s}" stroke-opacity="0.18" stroke-width="18"/>
        <text x="32" y="38" font-family="system-ui,sans-serif" font-size="16" font-weight="900" fill="${getContrastColor(p)}" text-anchor="middle">${short}</text>
      </svg>
    </span>
  `;
}

function getContrastColor(hex) {
  if (!hex || !hex.startsWith('#') || hex.length < 7) return '#ffffff';
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.65 ? '#0f172a' : '#ffffff';
}

export function renderOvrBadge(ovr) {
  let cls = 'ovr-bronze';
  if (ovr >= 85) cls = 'ovr-elite';
  else if (ovr >= 75) cls = 'ovr-gold';
  else if (ovr >= 66) cls = 'ovr-silver';
  return `<span class="ovr-badge ${cls}">${ovr}</span>`;
}

export function renderPosTag(pos) {
  const grp = POS_GROUPS[pos] || 'ZÁL';
  const lbl = POS_LABELS_CZ[pos] || pos;
  return `<span class="pos-tag pos-${grp}">${lbl}</span>`;
}

export function renderStaminaBar(stamina) {
  const val = Math.max(0, Math.min(100, Math.round(stamina)));
  const color = val >= 75 ? '#10b981' : val >= 55 ? '#facc15' : '#ef4444';
  return `
    <div class="stamina-bar" title="Kondice ${val}%">
      <div class="stamina-fill" style="width:${val}%;background:${color};"></div>
    </div>
  `;
}

export function showToast(msg) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

export function openModal(html, onBind) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.innerHTML = `
    <div class="modal-backdrop" id="active-modal-backdrop">
      <div class="modal-sheet">${html}</div>
    </div>
  `;
  const backdrop = document.getElementById('active-modal-backdrop');
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  if (onBind) onBind(backdrop);
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
}
