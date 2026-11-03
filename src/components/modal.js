// SiKampus — Modal System
import { icons } from './icons.js';
import { escapeHtml } from '../utils/helpers.js';

let currentModal = null;

export function openModal({ title, body, footer, size = '' }) {
  closeModal();

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;

  const sizeClass = size === 'lg' ? ' modal-lg' : '';

  modalRoot.innerHTML = `
    <div class="modal-overlay" id="modal-backdrop">
      <div class="modal${sizeClass}" role="dialog" id="modal-dialog">
        <div class="modal-header">
          <h3 class="modal-title">${title}</h3>
          <button class="modal-close" id="modal-close-btn" type="button">${icons.x}</button>
        </div>
        <div class="modal-body" id="modal-body">
          ${body}
        </div>
        ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
      </div>
    </div>
  `;

  currentModal = modalRoot;

  // Close handlers: only close if clicked on backdrop outside dialog
  document.getElementById('modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);

  document.addEventListener('keydown', handleEscape);
}

function handleEscape(e) {
  if (e.key === 'Escape') closeModal();
}

export function closeModal() {
  const modalRoot = document.getElementById('modal-root');
  if (modalRoot) modalRoot.innerHTML = '';
  currentModal = null;
  document.removeEventListener('keydown', handleEscape);
}

export function confirmDialog({ title, message, confirmText = 'Hapus', confirmClass = 'btn-danger', onConfirm }) {
  openModal({
    title: '',
    body: `
      <div class="confirm-body">
        <div class="confirm-icon danger">${icons.alertCircle}</div>
        <h3 class="confirm-title">${escapeHtml(title)}</h3>
        <p class="confirm-message">${escapeHtml(message)}</p>
      </div>
    `,
    footer: `
      <button class="btn btn-secondary" id="confirm-cancel">Batal</button>
      <button class="btn ${confirmClass}" id="confirm-ok">${confirmText}</button>
    `,
  });

  document.getElementById('confirm-cancel').addEventListener('click', closeModal);
  document.getElementById('confirm-ok').addEventListener('click', () => {
    closeModal();
    onConfirm();
  });
}
