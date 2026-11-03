// SiKampus — Toast Notification System
import { icons } from './icons.js';
import { escapeHtml } from '../utils/helpers.js';

const ICON_MAP = {
  success: icons.check,
  error: icons.alertCircle,
  warning: icons.alertCircle,
  info: icons.alertCircle,
};

let toastContainer = null;

function ensureContainer() {
  if (!toastContainer) {
    toastContainer = document.getElementById('toast-root');
    if (toastContainer) {
      toastContainer.className = 'toast-container';
    }
  }
  return toastContainer;
}

export function showToast(type, title, message = '', duration = 3500) {
  const container = ensureContainer();
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${ICON_MAP[type] || ICON_MAP.info}</div>
    <div class="toast-content">
      <div class="toast-title">${escapeHtml(title)}</div>
      ${message ? `<div class="toast-message">${escapeHtml(message)}</div>` : ''}
    </div>
  `;

  container.appendChild(toast);

  toast.addEventListener('click', () => dismissToast(toast));

  setTimeout(() => dismissToast(toast), duration);
}

function dismissToast(toast) {
  toast.classList.add('exiting');
  setTimeout(() => toast.remove(), 200);
}

// Convenience
export const toast = {
  success: (title, msg) => showToast('success', title, msg),
  error: (title, msg) => showToast('error', title, msg),
  warning: (title, msg) => showToast('warning', title, msg),
  info: (title, msg) => showToast('info', title, msg),
};
