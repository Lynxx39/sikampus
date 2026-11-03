// SiKampus — Application Entry Point
import './styles/index.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/pages.css';

import { store, seedDemoData } from './store.js';
import { registerRoute, registerLayout, initRouter, navigate } from './router.js';
import { renderSidebar, initSidebar } from './components/sidebar.js';
import { renderTopbar, initTopbar } from './components/topbar.js';

// Pages
import loginPage from './pages/login.js';
import dashboardPage from './pages/dashboard.js';
import mahasiswaPage from './pages/mahasiswa.js';
import dosenPage from './pages/dosen.js';
import {
  matkulPage,
  semesterPage,
  jadwalPage,
  krsPage,
  nilaiPage,
  presensiPage,
  pengumumanPage,
  profilPage,
} from './pages/secondary.js';

// 1. Seed demo data if first run
seedDemoData();

// Page titles mapping for topbar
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
  '/profil': 'Profil Saya',
};

// 2. Register Layout Renderer for authenticated pages
registerLayout((app, path) => {
  const existingShell = app.querySelector('.app-shell');
  if (!existingShell) {
    app.innerHTML = `
      <div class="app-shell">
        ${renderSidebar(path)}
        <div class="sidebar-overlay" id="sidebar-overlay"></div>
        <div class="main-content">
          ${renderTopbar(path)}
          <main class="page-content" id="page-content"></main>
        </div>
      </div>
    `;
    initSidebar();
    initTopbar();
  } else {
    // Update active link in sidebar
    document.querySelectorAll('.sidebar-link').forEach(link => {
      const target = link.dataset.route || link.getAttribute('href')?.replace('#', '');
      if (target === path) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update breadcrumb title in topbar
    const activeBreadcrumb = document.querySelector('.breadcrumb-item.active');
    if (activeBreadcrumb) {
      activeBreadcrumb.textContent = PAGE_TITLES[path] || 'SiKampus';
    }

    // Auto close sidebar on mobile if open
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebar-overlay')?.classList.remove('open');
  }
});

// 3. Register Routes with Strict Role Controls
registerRoute('/login', loginPage);
registerRoute('/dashboard', dashboardPage, ['admin', 'dosen', 'mahasiswa']);
registerRoute('/mahasiswa', mahasiswaPage, ['admin']);
registerRoute('/dosen', dosenPage, ['admin']);
registerRoute('/matkul', matkulPage, ['admin']);
registerRoute('/semester', semesterPage, ['admin']);
registerRoute('/jadwal', jadwalPage, ['admin', 'dosen', 'mahasiswa']);
registerRoute('/krs', krsPage, ['admin', 'dosen', 'mahasiswa']);
registerRoute('/nilai', nilaiPage, ['admin', 'dosen', 'mahasiswa']);
registerRoute('/presensi', presensiPage, ['admin', 'dosen', 'mahasiswa']);
registerRoute('/pengumuman', pengumumanPage, ['admin', 'dosen', 'mahasiswa']);
registerRoute('/profil', profilPage, ['admin', 'dosen', 'mahasiswa']);

// 4. Initialize Router
initRouter();
