import { getCurrentUser, logout } from '../auth.js';
import { getInitials, avatarColor, escapeHtml } from '../utils/helpers.js';
import { icons } from './icons.js';

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/mahasiswa': 'Mahasiswa',
  '/dosen': 'Dosen',
  '/matkul': 'Mata Kuliah',
  '/jadwal': 'Jadwal Kuliah',
  '/krs': 'KRS',
  '/nilai': 'Nilai',
  '/presensi': 'Presensi',
  '/semester': 'Semester',
  '/pengumuman': 'Pengumuman',
  '/profil': 'Profil',
};

export function renderTopbar(activePath) {
  const user = getCurrentUser();
  if (!user) return '';

  const pageTitle = PAGE_TITLES[activePath] || 'SiKampus';
  const initials = getInitials(user.full_name);
  const bgColor = avatarColor(user.full_name);

  return `
    <header class="topbar">
      <div class="topbar-left">
        <button class="topbar-hamburger" id="topbar-hamburger">
          ${icons.menu}
        </button>
        <nav class="breadcrumb">
          <a class="breadcrumb-item" href="#/dashboard">${icons.home}</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">${pageTitle}</span>
        </nav>
      </div>
      <div class="topbar-right">
        <div class="topbar-semester-pill">
          <span class="topbar-semester-dot"></span>
          <span>Semester Ganjil 2024/2025</span>
        </div>
        <button class="topbar-btn" title="Pemberitahuan Sistem">
          ${icons.bell}
          <span class="notification-dot"></span>
        </button>
        <div class="topbar-avatar" style="background: ${bgColor}" title="${escapeHtml(user.full_name)} (${escapeHtml(user.role)})">
          ${initials}
        </div>
        <button class="topbar-btn" id="topbar-logout-btn" title="Keluar / Logout" style="color: #ef4444;">
          ${icons.logout}
        </button>
      </div>
    </header>
  `;
}

export function initTopbar() {
  const hamburger = document.getElementById('topbar-hamburger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay?.classList.toggle('open');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar?.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  const logoutBtn = document.getElementById('topbar-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  }
}
