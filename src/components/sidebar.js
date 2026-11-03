// SiKampus — Sidebar Component
import { getCurrentUser, hasRole, logout } from '../auth.js';
import { getInitials, avatarColor, escapeHtml } from '../utils/helpers.js';
import { icons } from './icons.js';

function getMenuItems() {
  const items = [
    { section: 'Menu Utama' },
    { path: '/dashboard', label: 'Dashboard', icon: icons.dashboard, roles: ['admin', 'dosen', 'mahasiswa'] },
  ];

  if (hasRole('admin')) {
    items.push(
      { section: 'Manajemen' },
      { path: '/mahasiswa', label: 'Mahasiswa', icon: icons.userGraduate, roles: ['admin'] },
      { path: '/dosen', label: 'Dosen', icon: icons.briefcase, roles: ['admin'] },
      { path: '/matkul', label: 'Mata Kuliah', icon: icons.book, roles: ['admin'] },
      { path: '/semester', label: 'Semester', icon: icons.folderOpen, roles: ['admin'] },
    );
  }

  items.push(
    { section: 'Akademik' },
    { path: '/jadwal', label: 'Jadwal Kuliah', icon: icons.calendar, roles: ['admin', 'dosen', 'mahasiswa'] },
  );

  items.push({ path: '/krs', label: 'KRS', icon: icons.clipboard, roles: ['admin', 'dosen', 'mahasiswa'] });

  items.push(
    { path: '/nilai', label: 'Nilai', icon: icons.award, roles: ['admin', 'dosen', 'mahasiswa'] },
    { path: '/presensi', label: 'Presensi', icon: icons.checkSquare, roles: ['admin', 'dosen', 'mahasiswa'] },
  );

  items.push(
    { section: 'Lainnya' },
    { path: '/pengumuman', label: 'Pengumuman', icon: icons.megaphone, roles: ['admin', 'dosen', 'mahasiswa'] },
    { path: '/profil', label: 'Profil Saya', icon: icons.user, roles: ['admin', 'dosen', 'mahasiswa'] },
  );

  return items;
}

export function renderSidebar(activePath) {
  const user = getCurrentUser();
  if (!user) return '';

  const items = getMenuItems();
  const initials = getInitials(user.full_name);
  const bgColor = avatarColor(user.full_name);

  let navHtml = '';
  for (const item of items) {
    if (item.section) {
      navHtml += `<div class="sidebar-section-label">${item.section}</div>`;
      continue;
    }
    if (!item.roles.includes(user.role)) continue;
    const isActive = activePath === item.path;
    navHtml += `
      <a class="sidebar-link${isActive ? ' active' : ''}" data-route="${item.path}" href="#${item.path}">
        ${item.icon}
        <span>${item.label}</span>
      </a>
    `;
  }

  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-brand">
        <div class="sidebar-brand-icon">
          ${icons.academicCrest}
        </div>
        <div>
          <div class="sidebar-brand-text">SiKampus</div>
          <div class="sidebar-brand-sub">Univ. Nusantara</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        ${navHtml}
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-user">
          <div class="sidebar-avatar" style="background: ${bgColor}">${initials}</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">${escapeHtml(user.full_name)}</div>
            <div class="sidebar-user-role">${escapeHtml(user.role)}</div>
          </div>
        </div>
        <a class="sidebar-link" id="sidebar-logout" style="margin-top: 8px; color: #ef4444;">
          ${icons.logout}
          <span>Keluar</span>
        </a>
      </div>
    </aside>
  `;
}

export function initSidebar() {
  const logoutBtn = document.getElementById('sidebar-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  }
}
