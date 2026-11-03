// SiKampus — Executive Collegiate Dashboard
import { getCurrentUser, hasRole, getUserProfile } from '../auth.js';
import { store } from '../store.js';
import { icons } from '../components/icons.js';
import { getTodayName, getDayName, formatTime, animateCountUp, formatDate, escapeHtml } from '../utils/helpers.js';

function adminDashboard() {
  const mahasiswa = store.getAll('mahasiswa');
  const dosen = store.getAll('dosen');
  const matkul = store.getAll('mata_kuliah');
  const prodi = store.getAll('prodi');
  const semester = store.getActiveSemester();
  const pengumuman = store.getAll('pengumuman').sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 3);

  const mhsAktif = mahasiswa.filter(m => m.status === 'aktif').length;
  const ratio = dosen.length > 0 ? Math.round(mhsAktif / dosen.length) : 0;

  // Distribution per prodi
  const prodiMap = {};
  prodi.forEach(p => { prodiMap[p.id] = { nama: p.nama, kode: p.kode, count: 0 }; });
  mahasiswa.forEach(m => { if (prodiMap[m.prodi_id]) prodiMap[m.prodi_id].count++; });

  const prodiStats = Object.values(prodiMap);
  const maxCount = Math.max(...prodiStats.map(p => p.count), 1);

  let prodiChartHtml = prodiStats.map(p => {
    const pct = Math.round((p.count / (mahasiswa.length || 1)) * 100);
    return `
      <div class="prodi-stat-row">
        <div class="prodi-stat-header">
          <span class="prodi-stat-title">${escapeHtml(p.nama)} (${escapeHtml(p.kode)})</span>
          <span class="prodi-stat-count"><strong>${p.count}</strong> mahasiswa <span class="text-tertiary">(${pct}%)</span></span>
        </div>
        <div class="prodi-stat-track">
          <div class="prodi-stat-fill" style="width: ${(p.count / maxCount) * 100}%"></div>
        </div>
      </div>
    `;
  }).join('');

  let pengumumanHtml = pengumuman.map(p => `
    <div class="notice-card ${p.is_pinned ? 'pinned' : ''}">
      <div class="notice-header">
        <span class="eyebrow-tag">${escapeHtml(p.kategori)}</span>
        ${p.is_pinned ? `<span class="badge badge-primary">${icons.pin} Disematkan</span>` : ''}
        <span class="notice-date">${formatDate(p.created_at)}</span>
      </div>
      <div class="notice-title">${escapeHtml(p.judul)}</div>
      <div class="notice-body">${escapeHtml(p.konten.substring(0, 130))}...</div>
    </div>
  `).join('');

  return `
    <!-- Academic Hero Banner -->
    <div class="campus-hero-banner animate-fade-in-up">
      <div class="hero-crest-backdrop">
        ${icons.academicCrest}
      </div>
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="eyebrow-tag">KONSOL ADMINISTRASI UTAMA</span>
          <span class="hero-semester-badge">Semester Ganjil 2024/2025 • Aktif</span>
        </div>
        <h1 class="hero-title">Pusat Kendali Akademik Terpadu</h1>
        <p class="hero-subtitle">
          Universitas Nusantara — Monitoring real-time seluruh civitas akademika, perkuliahan, dan administrasi kampus.
        </p>
      </div>
    </div>

    <!-- Executive Bento Metric Grid -->
    <div class="stat-cards stagger-children mt-6">
      <div class="stat-card">
        <div class="stat-card-icon blue">${icons.userGraduate}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Mahasiswa Terdaftar</div>
          <div class="stat-card-value" data-count="${mahasiswa.length}">0</div>
          <span class="stat-card-trend up">${icons.trendingUp} ${mhsAktif} Berstatus Aktif</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon green">${icons.briefcase}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Dosen Tetap</div>
          <div class="stat-card-value" data-count="${dosen.length}">0</div>
          <span class="stat-card-trend neutral">Rasio 1 : ${ratio} Mahasiswa</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon amber">${icons.book}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Kurikulum & Matkul</div>
          <div class="stat-card-value" data-count="${matkul.length}">0</div>
          <span class="stat-card-trend up">${icons.sparkles} Kurikulum Berbasis OBE</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon cyan">${icons.school}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Program Studi</div>
          <div class="stat-card-value" data-count="${prodi.length}">0</div>
          <span class="stat-card-trend up">Akreditasi Unggul</span>
        </div>
      </div>
    </div>

    <!-- Bento Secondary Panels -->
    <div class="dashboard-grid mt-6">
      <div class="card bezel-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Populasi Mahasiswa per Program Studi</h3>
            <p class="text-secondary" style="font-size:12px; margin-top:2px;">Sebaran pendaftaran aktif semester berjalan</p>
          </div>
          <span class="eyebrow-tag">TA 2024/2025</span>
        </div>
        <div class="prodi-stat-list">
          ${prodiChartHtml}
        </div>
      </div>

      <div class="card bezel-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Warta & Surat Edaran Kampus</h3>
            <p class="text-secondary" style="font-size:12px; margin-top:2px;">Informasi resmi dari BAAK dan Rektorat</p>
          </div>
          <a href="#/pengumuman" class="btn btn-sm btn-ghost">Lihat Semua</a>
        </div>
        <div class="notices-list">
          ${pengumumanHtml || '<p class="text-secondary">Belum ada pengumuman resmi.</p>'}
        </div>
      </div>
    </div>
  `;
}

function dosenDashboard() {
  const user = getCurrentUser();
  const dosen = store.getAll('dosen').find(d => d.user_id === user.id);
  if (!dosen) return '<p>Profil dosen tidak ditemukan.</p>';

  const today = getTodayName();
  const activeSem = store.getActiveSemester();
  const jadwal = store.getAll('jadwal').filter(j => j.dosen_id === dosen.id && j.semester_id === activeSem?.id);
  const todayJadwal = jadwal.filter(j => j.hari === today).sort((a, b) => a.jam_mulai.localeCompare(b.jam_mulai));
  const matkulMap = store.toMap('mata_kuliah');

  let scheduleHtml = todayJadwal.map(j => {
    const mk = matkulMap[j.mata_kuliah_id];
    return `
      <div class="schedule-item">
        <div class="schedule-time-box">
          <span class="schedule-start">${formatTime(j.jam_mulai)}</span>
          <span class="schedule-end">${formatTime(j.jam_selesai)}</span>
        </div>
        <div class="schedule-info">
          <div class="schedule-name">${escapeHtml(mk?.nama || '-')} <span class="badge badge-primary">Kelas ${escapeHtml(j.kelas || '-')}</span></div>
          <div class="schedule-detail">
            <span>${icons.mapPin} ${escapeHtml(j.ruangan || '-')}</span>
            <span>•</span>
            <span>${icons.users} Kapasitas ${j.kapasitas} mhs</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (!scheduleHtml) {
    scheduleHtml = `
      <div class="empty-schedule-card">
        ${icons.calendar}
        <div style="font-weight:600; margin-top:8px;">Tidak ada agenda perkuliahan hari ini</div>
        <div class="text-secondary" style="font-size:12px;">Gunakan waktu ini untuk riset dan bimbingan akademik.</div>
      </div>
    `;
  }

  return `
    <div class="campus-hero-banner animate-fade-in-up">
      <div class="hero-crest-backdrop">${icons.academicCrest}</div>
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="eyebrow-tag">PORTAL DOSEN PENGAJAR</span>
          <span class="hero-semester-badge">NIDN: ${escapeHtml(dosen.nidn)}</span>
        </div>
        <h1 class="hero-title">Selamat Berkarya, ${escapeHtml(user.full_name)}</h1>
        <p class="hero-subtitle">
          Fakultas Teknik • Jabatan: ${escapeHtml(dosen.jabatan_fungsional || '-')} • Bidang: ${escapeHtml(dosen.bidang_keahlian || 'Teknologi Informasi')}
        </p>
      </div>
    </div>

    <div class="stat-cards stagger-children mt-6">
      <div class="stat-card">
        <div class="stat-card-icon blue">${icons.book}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Mata Kuliah Diampu</div>
          <div class="stat-card-value" data-count="${jadwal.length}">0</div>
          <span class="stat-card-trend neutral">Semester ${escapeHtml(activeSem?.nama || '-')}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon green">${icons.calendar}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Sesi Hari Ini (${getDayName(today)})</div>
          <div class="stat-card-value" data-count="${todayJadwal.length}">0</div>
          <span class="stat-card-trend up">Sesuai Kalender Akademik</span>
        </div>
      </div>
    </div>

    <div class="dashboard-grid mt-6">
      <div class="card bezel-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Jadwal Kuliah Hari Ini</h3>
            <p class="text-secondary" style="font-size:12px; margin-top:2px;">Daftar kelas tatap muka hari ${getDayName(today)}</p>
          </div>
          <span class="eyebrow-tag">HARI INI</span>
        </div>
        ${scheduleHtml}
      </div>

      <div class="card bezel-card">
        <div class="card-header">
          <h3 class="card-title">Profil Akademik Pendidik</h3>
        </div>
        <div class="profil-summary-box">
          <div class="profil-summary-row">
            <span class="text-secondary">NIDN / NIP</span>
            <strong>${dosen.nidn} / ${dosen.nip || '-'}</strong>
          </div>
          <div class="profil-summary-row">
            <span class="text-secondary">Pendidikan Terakhir</span>
            <strong>${dosen.pendidikan_terakhir || 'S2'}</strong>
          </div>
          <div class="profil-summary-row">
            <span class="text-secondary">Status Kepegawaian</span>
            <span class="badge badge-success badge-dot">Dosen Tetap Aktif</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function mahasiswaDashboard() {
  const user = getCurrentUser();
  const mhs = store.getAll('mahasiswa').find(m => m.user_id === user.id);
  if (!mhs) return '<p>Profil mahasiswa tidak ditemukan.</p>';

  const activeSem = store.getActiveSemester();
  const prodiMap = store.toMap('prodi');
  const matkulMap = store.toMap('mata_kuliah');
  const jadwalMap = store.toMap('jadwal');

  // KRS
  const krs = store.getAll('krs').filter(k => k.mahasiswa_id === mhs.id && k.semester_id === activeSem?.id && k.status === 'disetujui');
  const totalSKS = krs.reduce((sum, k) => {
    const jdw = jadwalMap[k.jadwal_id];
    const mk = jdw ? matkulMap[jdw.mata_kuliah_id] : null;
    return sum + (mk?.sks || 0);
  }, 0);

  // Today schedule
  const today = getTodayName();
  const krsJadwalIds = new Set(krs.map(k => k.jadwal_id));
  const jadwalAll = store.getAll('jadwal').filter(j => krsJadwalIds.has(j.id) && j.hari === today)
    .sort((a, b) => a.jam_mulai.localeCompare(b.jam_mulai));

  let scheduleHtml = jadwalAll.map(j => {
    const mk = matkulMap[j.mata_kuliah_id];
    return `
      <div class="schedule-item">
        <div class="schedule-time-box">
          <span class="schedule-start">${formatTime(j.jam_mulai)}</span>
          <span class="schedule-end">${formatTime(j.jam_selesai)}</span>
        </div>
        <div class="schedule-info">
          <div class="schedule-name">${escapeHtml(mk?.nama || '-')} <span class="badge badge-primary">Kelas ${escapeHtml(j.kelas || '-')}</span></div>
          <div class="schedule-detail">
            <span>${icons.mapPin} ${escapeHtml(j.ruangan || '-')}</span>
            <span>•</span>
            <span>${mk?.sks || 3} SKS</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (!scheduleHtml) {
    scheduleHtml = `
      <div class="empty-schedule-card">
        ${icons.calendar}
        <div style="font-weight:600; margin-top:8px;">Tidak ada jadwal kuliah hari ${getDayName(today)}</div>
        <div class="text-secondary" style="font-size:12px;">Selamat belajar mandiri dan beristirahat!</div>
      </div>
    `;
  }

  // IPK
  const nilaiAll = store.getAll('nilai').filter(n => n.mahasiswa_id === mhs.id && n.huruf);
  let totalBobotSKS = 0, totalSKSNilai = 0;
  nilaiAll.forEach(n => {
    const jdw = jadwalMap[n.jadwal_id];
    const mk = jdw ? matkulMap[jdw.mata_kuliah_id] : null;
    if (mk) {
      totalBobotSKS += n.bobot * mk.sks;
      totalSKSNilai += mk.sks;
    }
  });
  const ipk = totalSKSNilai > 0 ? (totalBobotSKS / totalSKSNilai) : 0;
  const prodi = prodiMap[mhs.prodi_id];

  return `
    <div class="campus-hero-banner animate-fade-in-up">
      <div class="hero-crest-backdrop">${icons.academicCrest}</div>
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="eyebrow-tag">PORTAL MAHASISWA</span>
          <span class="hero-semester-badge">NIM: ${escapeHtml(mhs.nim)}</span>
        </div>
        <h1 class="hero-title">Halo, ${escapeHtml(user.full_name)}</h1>
        <p class="hero-subtitle">
          ${escapeHtml(prodi?.nama || '-')} • Angkatan ${escapeHtml(String(mhs.angkatan))} • Status: <strong style="color:#10B981; text-transform:capitalize;">${escapeHtml(mhs.status)}</strong>
        </p>
      </div>
    </div>

    <div class="stat-cards stagger-children mt-6">
      <div class="stat-card">
        <div class="stat-card-icon blue">${icons.award}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Indeks Prestasi Kumulatif</div>
          <div class="stat-card-value" data-count="${ipk.toFixed(2)}" data-float="true">0</div>
          <span class="stat-card-trend up">${ipk >= 3.5 ? 'Predikat Pujian (Cum Laude)' : 'Prestasi Memuaskan'}</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon green">${icons.clipboard}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Beban SKS Semester Ini</div>
          <div class="stat-card-value" data-count="${totalSKS}">0</div>
          <span class="stat-card-trend neutral">Maksimal Kuota: 24 SKS</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon amber">${icons.book}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Mata Kuliah Diambil</div>
          <div class="stat-card-value" data-count="${krs.length}">0</div>
          <span class="stat-card-trend up">KRS Terverifikasi BAAK</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card-icon cyan">${icons.calendar}</div>
        <div class="stat-card-info">
          <div class="stat-card-label">Sesi Hari Ini</div>
          <div class="stat-card-value" data-count="${jadwalAll.length}">0</div>
          <span class="stat-card-trend neutral">${getDayName(today)}</span>
        </div>
      </div>
    </div>

    <div class="dashboard-grid mt-6">
      <div class="card bezel-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Jadwal Kuliah Hari Ini — ${getDayName(today)}</h3>
            <p class="text-secondary" style="font-size:12px; margin-top:2px;">Pastikan presensi kehadiran Anda tercatat</p>
          </div>
          <span class="eyebrow-tag">KEHADIRAN</span>
        </div>
        ${scheduleHtml}
      </div>

      <div class="card bezel-card">
        <div class="card-header">
          <h3 class="card-title">Ringkasan Studi Akademik</h3>
        </div>
        <div class="academic-progress-card">
          <div class="progress-info-row">
            <span>Kemajuan SKS Kelulusan</span>
            <strong>${totalSKSNilai} / 144 SKS</strong>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width: ${Math.min(Math.round((totalSKSNilai / 144) * 100), 100)}%"></div>
          </div>
          <div class="progress-meta-text">
            <span>${Math.min(Math.round((totalSKSNilai / 144) * 100), 100)}% terselesaikan</span>
            <span>Target: 8 Semester</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

export default async function dashboardPage() {
  let html = '';
  if (hasRole('admin')) html = adminDashboard();
  else if (hasRole('dosen')) html = dosenDashboard();
  else html = mahasiswaDashboard();

  return {
    html,
    init() {
      // Count-up animation
      document.querySelectorAll('.stat-card-value[data-count]').forEach(el => {
        const target = parseFloat(el.dataset.count);
        if (!isNaN(target)) animateCountUp(el, target);
      });
    }
  };
}
