// SiKampus — Secondary Pages (Mata Kuliah, Semester, Jadwal, KRS, Nilai, Presensi, Pengumuman, Profil)
// Collegiate High-Craft & Robust Architecture

import { store } from '../store.js';
import { icons } from '../components/icons.js';
import { openModal, closeModal, confirmDialog } from '../components/modal.js';
import { toast } from '../components/toast.js';
import { getCurrentUser, hasRole, getUserProfile } from '../auth.js';
import {
  escapeHtml,
  getDayName,
  getDayOrder,
  formatTime,
  formatDate,
  formatDateShort,
  getInitials,
  avatarColor,
  computeNilaiAkhir,
  getGrade,
  animateCountUp,
  debounce,
  isTimeOverlapping
} from '../utils/helpers.js';
import { validateRecord } from '../utils/validator.js';

// ==========================================
// 1. MATA KULIAH
// ==========================================
export async function matkulPage() {
  const prodi = store.getAll('prodi');
  let filterProdi = '';

  function render() {
    let data = store.getAll('mata_kuliah');
    const prodiMap = store.toMap('prodi');
    if (filterProdi) data = data.filter(m => m.prodi_id === filterProdi);
    data.sort((a,b) => a.kode.localeCompare(b.kode));

    const rows = data.map(m => `
      <tr>
        <td><strong>${escapeHtml(m.kode)}</strong></td>
        <td>
          <div style="font-weight:600;">${escapeHtml(m.nama)}</div>
          ${m.deskripsi ? `<div class="text-secondary" style="font-size:12px;">${escapeHtml(m.deskripsi)}</div>` : ''}
        </td>
        <td class="text-center font-bold">${m.sks}</td>
        <td class="text-center">${m.semester_ke}</td>
        <td><span class="badge ${m.jenis==='wajib'?'badge-primary':'badge-gray'}">${m.jenis}</span></td>
        <td>${escapeHtml(prodiMap[m.prodi_id]?.nama || '-')}</td>
        ${hasRole('admin') ? `
          <td>
            <div class="table-actions">
              <button class="btn btn-ghost btn-icon btn-sm" data-action="edit-mk" data-id="${m.id}" title="Edit">${icons.edit}</button>
              <button class="btn btn-ghost btn-icon btn-sm" data-action="del-mk" data-id="${m.id}" title="Hapus">${icons.trash}</button>
            </div>
          </td>
        ` : ''}
      </tr>
    `).join('') || `<tr><td colspan="7"><div class="empty-state"><div class="empty-state-title">Tidak ada data mata kuliah</div></div></td></tr>`;

    return `
      <div class="table-container">
        <div class="table-toolbar">
          <div class="table-filters">
            <select class="select-filter" id="mk-filter-prodi">
              <option value="">Semua Program Studi</option>
              ${prodi.map(p => `<option value="${p.id}" ${filterProdi===p.id?'selected':''}>${escapeHtml(p.nama)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Mata Kuliah</th>
                <th class="text-center">SKS</th>
                <th class="text-center">Semester</th>
                <th>Jenis</th>
                <th>Program Studi</th>
                ${hasRole('admin') ? '<th style="width:90px;">Aksi</th>' : ''}
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function openMkModal(id = null) {
    if (!hasRole('admin')) {
      toast.error('Akses Ditolak', 'Hanya administrator yang diizinkan mengelola mata kuliah.');
      return;
    }
    const existing = id ? store.getById('mata_kuliah', id) : null;
    const body = `
      <form id="mk-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kode MK <span class="required">*</span></label>
            <input class="form-control" name="kode" value="${escapeHtml(existing?.kode || '')}" placeholder="Contoh: IF201" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nama Mata Kuliah <span class="required">*</span></label>
            <input class="form-control" name="nama" value="${escapeHtml(existing?.nama || '')}" placeholder="Contoh: Algoritma & Struktur Data" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">SKS <span class="required">*</span></label>
            <input class="form-control" name="sks" type="number" min="1" max="6" value="${existing?.sks || 3}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Semester Ke</label>
            <input class="form-control" name="semester_ke" type="number" min="1" max="8" value="${existing?.semester_ke || 1}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Program Studi <span class="required">*</span></label>
            <select class="form-control" name="prodi_id" required>
              <option value="">Pilih Program Studi</option>
              ${prodi.map(p => `<option value="${p.id}" ${existing?.prodi_id===p.id?'selected':''}>${escapeHtml(p.nama)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Jenis</label>
            <select class="form-control" name="jenis">
              <option value="wajib" ${existing?.jenis==='wajib'?'selected':''}>Wajib</option>
              <option value="pilihan" ${existing?.jenis==='pilihan'?'selected':''}>Pilihan</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Deskripsi Ringkas</label>
          <textarea class="form-control" name="deskripsi" rows="2">${escapeHtml(existing?.deskripsi || '')}</textarea>
        </div>
      </form>
    `;

    openModal({
      title: id ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah',
      body,
      size: 'lg',
      footer: `<button class="btn btn-secondary" id="mk-cancel">Batal</button><button class="btn btn-primary" id="mk-save">Simpan</button>`
    });

    document.getElementById('mk-cancel').addEventListener('click', closeModal);
    document.getElementById('mk-save').addEventListener('click', () => {
      const rawData = Object.fromEntries(new FormData(document.getElementById('mk-form')));
      const schema = {
        kode: { type: 'string', required: true, maxLength: 15, identifier: true, label: 'Kode Mata Kuliah', noInjection: true },
        nama: { type: 'string', required: true, maxLength: 100, label: 'Nama Mata Kuliah', noInjection: true },
        prodi_id: { type: 'string', required: true, maxLength: 50, label: 'Program Studi' },
        sks: { type: 'number', integer: true, min: 1, max: 8, default: 3, label: 'SKS' },
        semester_ke: { type: 'number', integer: true, min: 1, max: 8, default: 1, label: 'Semester' },
        jenis: { type: 'enum', allowed: ['wajib', 'pilihan'], default: 'wajib', label: 'Jenis Mata Kuliah' },
        deskripsi: { type: 'string', maxLength: 500, label: 'Deskripsi', noInjection: true },
      };

      const result = validateRecord(schema, rawData);
      if (!result.valid) {
        toast.error('Validasi Gagal', result.errors[0]);
        return;
      }
      const payload = { ...result.data, kode: result.data.kode.toUpperCase() };

      // Prevent duplicate kode
      const existingMks = store.getAll('mata_kuliah');
      const dup = existingMks.find(m => m.kode.toUpperCase() === payload.kode && m.id !== id);
      if (dup) {
        toast.error('Kode Duplikat', `Kode '${payload.kode}' sudah digunakan oleh mata kuliah lain.`);
        return;
      }

      if (id) {
        store.update('mata_kuliah', id, payload);
        toast.success('Diperbarui', 'Data mata kuliah berhasil diperbarui.');
      } else {
        store.create('mata_kuliah', payload);
        toast.success('Ditambahkan', 'Mata kuliah baru berhasil ditambahkan.');
      }
      closeModal();
      refreshMk();
    });
  }

  function refreshMk() {
    const el = document.getElementById('mk-content');
    if (el) { el.innerHTML = render(); bindMk(); }
  }

  function bindMk() {
    document.getElementById('mk-filter-prodi')?.addEventListener('change', e => {
      filterProdi = e.target.value;
      refreshMk();
    });
    document.querySelectorAll('[data-action="edit-mk"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak', 'Hanya administrator yang diizinkan mengedit mata kuliah.');
        return;
      }
      openMkModal(b.dataset.id);
    }));
    document.querySelectorAll('[data-action="del-mk"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak', 'Hanya administrator yang diizinkan menghapus mata kuliah.');
        return;
      }
      confirmDialog({
        title: 'Hapus Mata Kuliah?',
        message: 'Mata kuliah dan seluruh jadwal perkuliahan terkait akan dibersihkan.',
        onConfirm: () => {
          const mkId = b.dataset.id;
          store.remove('mata_kuliah', mkId);
          const affectedJadwalIds = new Set(store.getAll('jadwal').filter(j => j.mata_kuliah_id === mkId).map(j => j.id));
          store.removeWhere('jadwal', j => j.mata_kuliah_id === mkId);
          store.removeWhere('krs', k => affectedJadwalIds.has(k.jadwal_id));
          store.removeWhere('nilai', n => affectedJadwalIds.has(n.jadwal_id));
          store.removeWhere('presensi', p => affectedJadwalIds.has(p.jadwal_id));
          toast.success('Dihapus', 'Mata kuliah berhasil dihapus.');
          refreshMk();
        }
      });
    }));
  }

  return {
    html: `
      <div class="page-header">
        <div>
          <h1 class="page-title">Mata Kuliah</h1>
          <p class="page-subtitle">Kelola kurikulum & mata kuliah program studi</p>
        </div>
        ${hasRole('admin') ? `<button class="btn btn-primary" id="mk-add">${icons.plus} Tambah Mata Kuliah</button>` : ''}
      </div>
      <div id="mk-content">${render()}</div>
    `,
    init() {
      bindMk();
      document.getElementById('mk-add')?.addEventListener('click', () => openMkModal());
    }
  };
}

// ==========================================
// 2. SEMESTER
// ==========================================
export async function semesterPage() {
  function render() {
    const data = store.getAll('semester').sort((a,b) => b.kode.localeCompare(a.kode));
    const rows = data.map(s => `
      <tr>
        <td><strong>${escapeHtml(s.kode)}</strong></td>
        <td>${escapeHtml(s.nama)}</td>
        <td>${formatDateShort(s.tanggal_mulai)}</td>
        <td>${formatDateShort(s.tanggal_selesai)}</td>
        <td>${s.is_active ? '<span class="badge badge-success badge-dot">Aktif</span>' : '<span class="badge badge-gray">Tidak Aktif</span>'}</td>
        <td>
          <div class="table-actions">
            ${!s.is_active ? `<button class="btn btn-sm btn-secondary" data-action="activate-sem" data-id="${s.id}">Aktifkan</button>` : ''}
            <button class="btn btn-ghost btn-icon btn-sm" data-action="edit-sem" data-id="${s.id}" title="Edit">${icons.edit}</button>
            <button class="btn btn-ghost btn-icon btn-sm" data-action="del-sem" data-id="${s.id}" title="Hapus">${icons.trash}</button>
          </div>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="6"><div class="empty-state"><div class="empty-state-title">Tidak ada semester</div></div></td></tr>`;

    return `
      <div class="table-container">
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Semester</th>
                <th>Tanggal Mulai</th>
                <th>Tanggal Selesai</th>
                <th>Status</th>
                <th style="width:140px;">Aksi</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function openSemModal(id = null) {
    const existing = id ? store.getById('semester', id) : null;
    const body = `
      <form id="sem-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kode Semester <span class="required">*</span></label>
            <input class="form-control" name="kode" value="${escapeHtml(existing?.kode || '')}" placeholder="Contoh: 2024/2025-1" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nama Semester <span class="required">*</span></label>
            <input class="form-control" name="nama" value="${escapeHtml(existing?.nama || '')}" placeholder="Contoh: Ganjil 2024/2025" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Tanggal Mulai</label>
            <input class="form-control" name="tanggal_mulai" type="date" value="${existing?.tanggal_mulai || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">Tanggal Selesai</label>
            <input class="form-control" name="tanggal_selesai" type="date" value="${existing?.tanggal_selesai || ''}" />
          </div>
        </div>
      </form>
    `;

    openModal({
      title: id ? 'Edit Semester' : 'Tambah Semester',
      body,
      footer: `<button class="btn btn-secondary" id="sem-cancel">Batal</button><button class="btn btn-primary" id="sem-save">Simpan</button>`
    });

    document.getElementById('sem-cancel').addEventListener('click', closeModal);
    document.getElementById('sem-save').addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak', 'Hanya Administrator yang memiliki izin mengelola semester.');
        return;
      }
      const rawData = Object.fromEntries(new FormData(document.getElementById('sem-form')));
      const schema = {
        kode: { type: 'string', required: true, maxLength: 25, identifier: true, label: 'Kode Semester', noInjection: true },
        nama: { type: 'string', required: true, maxLength: 50, label: 'Nama Semester', noInjection: true },
        tanggal_mulai: { type: 'string', maxLength: 15, label: 'Tanggal Mulai' },
        tanggal_selesai: { type: 'string', maxLength: 15, label: 'Tanggal Selesai' },
      };

      const result = validateRecord(schema, rawData);
      if (!result.valid) {
        toast.error('Validasi Gagal', result.errors[0]);
        return;
      }
      const clean = result.data;

      // Duplicate check
      const dup = store.getAll('semester').find(s => s.kode.toLowerCase() === clean.kode.toLowerCase() && s.id !== id);
      if (dup) {
        toast.error('Kode Duplikat', `Kode semester '${clean.kode}' sudah digunakan.`);
        return;
      }

      if (id) store.update('semester', id, clean);
      else store.create('semester', { ...clean, is_active: false });
      closeModal();
      toast.success('Berhasil Disimpan', 'Data semester akademik telah diperbarui.');
      refreshSem();
    });
  }

  function refreshSem() {
    const el = document.getElementById('sem-content');
    if (el) { el.innerHTML = render(); bindSem(); }
  }

  function bindSem() {
    document.querySelectorAll('[data-action="activate-sem"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak', 'Hanya Administrator yang memiliki izin mengaktifkan semester.');
        return;
      }
      store.getAll('semester').forEach(s => store.update('semester', s.id, { is_active: false }));
      store.update('semester', b.dataset.id, { is_active: true });
      toast.success('Semester Diaktifkan', 'Semester aktif akademik telah diperbarui.');
      refreshSem();
    }));
    document.querySelectorAll('[data-action="edit-sem"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak');
        return;
      }
      openSemModal(b.dataset.id);
    }));
    document.querySelectorAll('[data-action="del-sem"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak');
        return;
      }
      const target = store.getById('semester', b.dataset.id);
      if (target?.is_active) {
        toast.error('Tidak Diizinkan', 'Tidak dapat menghapus semester aktif. Aktifkan semester lain terlebih dahulu.');
        return;
      }
      confirmDialog({
        title: 'Hapus Semester?',
        message: 'Data semester beserta jadwal dan KRS terkait akan dihapus permanen.',
        onConfirm: () => {
          const semId = b.dataset.id;
          store.remove('semester', semId);
          const affectedJadwalIds = new Set(store.getAll('jadwal').filter(j => j.semester_id === semId).map(j => j.id));
          store.removeWhere('jadwal', j => j.semester_id === semId);
          store.removeWhere('krs', k => k.semester_id === semId);
          store.removeWhere('presensi', p => affectedJadwalIds.has(p.jadwal_id));
          toast.success('Dihapus', 'Semester berhasil dihapus.');
          refreshSem();
        }
      });
    }));
  }

  return {
    html: `
      <div class="page-header">
        <div>
          <h1 class="page-title">Semester Akademik</h1>
          <p class="page-subtitle">Kelola kalender dan periode semester aktif</p>
        </div>
        <button class="btn btn-primary" id="sem-add">${icons.plus} Tambah Semester</button>
      </div>
      <div id="sem-content">${render()}</div>
    `,
    init() {
      bindSem();
      document.getElementById('sem-add')?.addEventListener('click', () => openSemModal());
    }
  };
}

// ==========================================
// 3. JADWAL
// ==========================================
export async function jadwalPage() {
  const activeSem = store.getActiveSemester();
  const user = getCurrentUser();
  const role = user?.role;
  let filterHari = '';
  let filterProdi = '';
  let searchQuery = '';

  function render() {
    const matkulMap = store.toMap('mata_kuliah');
    const dosenMap = store.toMap('dosen');
    const userMap = store.toMap('users');
    const prodiMap = store.toMap('prodi');
    const prodi = store.getAll('prodi');
    const allKrs = store.getAll('krs');

    let data = store.getAll('jadwal').filter(j => j.semester_id === activeSem?.id);

    if (role === 'dosen') {
      const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
      if (dsn) data = data.filter(j => j.dosen_id === dsn.id);
    } else if (role === 'mahasiswa') {
      const mhs = store.getAll('mahasiswa').find(m => m.user_id === user.id);
      if (mhs) {
        const krsJadwalIds = new Set(allKrs.filter(k => k.mahasiswa_id === mhs.id && k.semester_id === activeSem?.id && k.status === 'disetujui').map(k => k.jadwal_id));
        data = data.filter(j => krsJadwalIds.has(j.id));
      }
    }

    if (filterHari) data = data.filter(j => j.hari === filterHari);
    if (filterProdi) {
      data = data.filter(j => {
        const mk = matkulMap[j.mata_kuliah_id];
        return mk?.prodi_id === filterProdi;
      });
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter(j => {
        const mk = matkulMap[j.mata_kuliah_id];
        const dsn = dosenMap[j.dosen_id];
        const dsnUser = dsn ? userMap[dsn.user_id] : null;
        return (mk?.nama || '').toLowerCase().includes(q) ||
               (mk?.kode || '').toLowerCase().includes(q) ||
               (dsnUser?.full_name || '').toLowerCase().includes(q) ||
               (j.ruangan || '').toLowerCase().includes(q) ||
               (j.kelas || '').toLowerCase().includes(q);
      });
    }

    data.sort((a,b) => getDayOrder(a.hari) - getDayOrder(b.hari) || a.jam_mulai.localeCompare(b.jam_mulai));

    const rows = data.map(j => {
      const mk = matkulMap[j.mata_kuliah_id];
      const dsn = dosenMap[j.dosen_id];
      const dsnUser = dsn ? userMap[dsn.user_id] : null;
      const enrolledCount = allKrs.filter(k => k.jadwal_id === j.id && k.status === 'disetujui').length;
      const capPct = j.kapasitas ? Math.round((enrolledCount / j.kapasitas) * 100) : 0;
      const capBadge = capPct >= 100 ? 'badge-danger' : capPct >= 80 ? 'badge-warning' : 'badge-primary';

      return `
        <tr>
          <td>
            <div style="font-weight:700;color:var(--text-primary);">${escapeHtml(mk?.nama || '-')}</div>
            <div class="text-secondary" style="font-size:12px;">${mk?.kode || '-'} · ${mk?.sks || 0} SKS · ${prodiMap[mk?.prodi_id]?.nama || '-'}</div>
          </td>
          <td>${dsnUser ? escapeHtml(dsnUser.full_name) : '<span class="text-secondary">Belum Ditentukan</span>'}</td>
          <td><span class="badge badge-gray">${escapeHtml(j.kelas || '-')}</span></td>
          <td><strong>${getDayName(j.hari)}</strong>, ${formatTime(j.jam_mulai)} - ${formatTime(j.jam_selesai)}</td>
          <td>${escapeHtml(j.ruangan || '-')}</td>
          <td class="text-center">
            <span class="badge ${capBadge}">${enrolledCount} / ${j.kapasitas || 0}</span>
          </td>
          ${hasRole('admin') ? `
            <td>
              <div class="table-actions">
                <button class="btn btn-ghost btn-icon btn-sm" data-action="edit-jdw" data-id="${j.id}" title="Edit">${icons.edit}</button>
                <button class="btn btn-ghost btn-icon btn-sm" data-action="del-jdw" data-id="${j.id}" title="Hapus">${icons.trash}</button>
              </div>
            </td>
          ` : ''}
        </tr>
      `;
    }).join('') || `<tr><td colspan="8"><div class="empty-state"><div class="empty-state-title">Tidak ada jadwal kuliah ditemukan</div><div class="empty-state-desc">Sesuaikan filter atau tambahkan jadwal baru.</div></div></td></tr>`;

    return `
      <div class="table-container">
        <div class="table-toolbar">
          <div class="table-search">
            ${icons.search}
            <input type="text" id="jdw-search" placeholder="Cari matkul, dosen, ruangan..." value="${searchQuery}" />
          </div>
          <div class="table-filters">
            <select class="select-filter" id="jdw-filter-hari">
              <option value="">Semua Hari</option>
              <option value="senin" ${filterHari==='senin'?'selected':''}>Senin</option>
              <option value="selasa" ${filterHari==='selasa'?'selected':''}>Selasa</option>
              <option value="rabu" ${filterHari==='rabu'?'selected':''}>Rabu</option>
              <option value="kamis" ${filterHari==='kamis'?'selected':''}>Kamis</option>
              <option value="jumat" ${filterHari==='jumat'?'selected':''}>Jumat</option>
              <option value="sabtu" ${filterHari==='sabtu'?'selected':''}>Sabtu</option>
            </select>
            <select class="select-filter" id="jdw-filter-prodi">
              <option value="">Semua Prodi</option>
              ${prodi.map(p => `<option value="${p.id}" ${filterProdi===p.id?'selected':''}>${escapeHtml(p.nama)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mata Kuliah</th>
                <th>Dosen Pengampu</th>
                <th>Kelas</th>
                <th>Waktu</th>
                <th>Ruangan</th>
                <th class="text-center">Kapasitas</th>
                ${hasRole('admin') ? '<th style="width:90px;">Aksi</th>' : ''}
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function openJadwalModal(id = null) {
    if (!hasRole('admin')) {
      toast.error('Akses Dibatasi', 'Hanya Administrator yang memiliki izin mengelola jadwal perkuliahan.');
      return;
    }
    const matkuls = store.getAll('mata_kuliah').sort((a,b) => a.nama.localeCompare(b.nama));
    const dosens = store.getAll('dosen');
    const users = store.toMap('users');
    const existing = id ? store.getById('jadwal', id) : null;

    const body = `
      <form id="jdw-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Mata Kuliah <span class="required">*</span></label>
            <select class="form-control" name="mata_kuliah_id" required>
              <option value="">Pilih Mata Kuliah</option>
              ${matkuls.map(m => `<option value="${m.id}" ${existing?.mata_kuliah_id===m.id?'selected':''}>${m.kode} - ${escapeHtml(m.nama)} (${m.sks} SKS)</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Dosen Pengampu</label>
            <select class="form-control" name="dosen_id">
              <option value="">-- Belum Ditentukan --</option>
              ${dosens.map(d => `<option value="${d.id}" ${existing?.dosen_id===d.id?'selected':''}>${escapeHtml(users[d.user_id]?.full_name || d.nidn)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Hari <span class="required">*</span></label>
            <select class="form-control" name="hari" required>
              <option value="senin" ${existing?.hari==='senin'?'selected':''}>Senin</option>
              <option value="selasa" ${existing?.hari==='selasa'?'selected':''}>Selasa</option>
              <option value="rabu" ${existing?.hari==='rabu'?'selected':''}>Rabu</option>
              <option value="kamis" ${existing?.hari==='kamis'?'selected':''}>Kamis</option>
              <option value="jumat" ${existing?.hari==='jumat'?'selected':''}>Jumat</option>
              <option value="sabtu" ${existing?.hari==='sabtu'?'selected':''}>Sabtu</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Kelas <span class="required">*</span></label>
            <input class="form-control" name="kelas" value="${escapeHtml(existing?.kelas || 'A')}" placeholder="Contoh: TI-3A" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Jam Mulai <span class="required">*</span></label>
            <input class="form-control" name="jam_mulai" type="time" value="${existing?.jam_mulai || '08:00'}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Jam Selesai <span class="required">*</span></label>
            <input class="form-control" name="jam_selesai" type="time" value="${existing?.jam_selesai || '10:30'}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Ruangan <span class="required">*</span></label>
            <input class="form-control" name="ruangan" value="${escapeHtml(existing?.ruangan || '')}" placeholder="Contoh: R. 302 / Lab Komputer 1" required />
          </div>
          <div class="form-group">
            <label class="form-label">Kapasitas Mahasiswa</label>
            <input class="form-control" name="kapasitas" type="number" min="1" max="150" value="${existing?.kapasitas || 35}" required />
          </div>
        </div>
      </form>
    `;

    openModal({
      title: id ? 'Edit Jadwal Kuliah' : 'Tambah Jadwal Kuliah',
      body,
      size: 'lg',
      footer: `<button class="btn btn-secondary" id="jdw-cancel">Batal</button><button class="btn btn-primary" id="jdw-save">Simpan Jadwal</button>`
    });

    document.getElementById('jdw-cancel').addEventListener('click', closeModal);
    document.getElementById('jdw-save').addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Dibatasi', 'Hanya Administrator yang memiliki izin menyimpan jadwal perkuliahan.');
        return;
      }
      if (!activeSem) {
        toast.error('Semester Tidak Aktif', 'Belum ada semester aktif untuk mengelola jadwal perkuliahan.');
        return;
      }
      const rawData = Object.fromEntries(new FormData(document.getElementById('jdw-form')));
      const schema = {
        mata_kuliah_id: { type: 'string', required: true, maxLength: 50, label: 'Mata Kuliah' },
        dosen_id: { type: 'string', maxLength: 50, label: 'Dosen Pengampu' },
        hari: { type: 'enum', allowed: ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'], required: true, label: 'Hari' },
        jam_mulai: { type: 'time', required: true, label: 'Jam Mulai' },
        jam_selesai: { type: 'time', required: true, label: 'Jam Selesai' },
        ruangan: { type: 'string', required: true, maxLength: 50, label: 'Ruangan', noInjection: true },
        kelas: { type: 'string', required: true, maxLength: 10, identifier: true, label: 'Kelas', noInjection: true },
        kapasitas: { type: 'number', integer: true, min: 1, max: 200, default: 35, label: 'Kapasitas Mahasiswa' },
      };

      const result = validateRecord(schema, rawData);
      if (!result.valid) {
        toast.error('Validasi Gagal', result.errors[0]);
        return;
      }
      const clean = result.data;

      if (clean.jam_mulai >= clean.jam_selesai) {
        toast.error('Waktu Tidak Valid', 'Jam mulai harus lebih awal dari jam selesai.');
        return;
      }

      // Conflict checks against other schedules in same semester and day
      const otherSchedules = store.getAll('jadwal').filter(j => j.semester_id === activeSem.id && j.hari === clean.hari && j.id !== id);

      // Room conflict
      const roomConflict = otherSchedules.find(j =>
        (j.ruangan || '').trim().toLowerCase() === clean.ruangan.trim().toLowerCase() &&
        isTimeOverlapping(j.jam_mulai, j.jam_selesai, clean.jam_mulai, clean.jam_selesai)
      );
      if (roomConflict) {
        const cMk = store.getById('mata_kuliah', roomConflict.mata_kuliah_id);
        toast.error('Ruangan Bentrok', `Ruangan '${clean.ruangan}' sudah dipakai untuk '${cMk?.nama || 'MK Lain'}' (${formatTime(roomConflict.jam_mulai)}-${formatTime(roomConflict.jam_selesai)}).`);
        return;
      }

      // Lecturer conflict
      if (clean.dosen_id) {
        const lecturerConflict = otherSchedules.find(j =>
          j.dosen_id === clean.dosen_id &&
          isTimeOverlapping(j.jam_mulai, j.jam_selesai, clean.jam_mulai, clean.jam_selesai)
        );
        if (lecturerConflict) {
          const cMk = store.getById('mata_kuliah', lecturerConflict.mata_kuliah_id);
          toast.error('Dosen Bentrok', `Dosen pengampu sudah dijadwalkan mengajar '${cMk?.nama || 'MK Lain'}' pada jam tersebut.`);
          return;
        }
      }

      const payload = {
        mata_kuliah_id: clean.mata_kuliah_id,
        dosen_id: clean.dosen_id || null,
        semester_id: activeSem?.id,
        hari: clean.hari,
        jam_mulai: clean.jam_mulai,
        jam_selesai: clean.jam_selesai,
        kelas: clean.kelas.toUpperCase(),
        ruangan: clean.ruangan,
        kapasitas: clean.kapasitas,
      };

      if (id) {
        store.update('jadwal', id, payload);
        toast.success('Diperbarui', 'Jadwal kuliah berhasil diperbarui.');
      } else {
        store.create('jadwal', payload);
        toast.success('Berhasil Ditambahkan', 'Jadwal kuliah baru siap digunakan.');
      }
      closeModal();
      refreshJdw();
    });
  }

  function refreshJdw() {
    const el = document.getElementById('jdw-content');
    if (el) { el.innerHTML = render(); bindJdw(); }
  }

  function bindJdw() {
    document.getElementById('jdw-search')?.addEventListener('input', debounce(e => {
      searchQuery = e.target.value;
      refreshJdw();
    }));
    document.getElementById('jdw-filter-hari')?.addEventListener('change', e => {
      filterHari = e.target.value;
      refreshJdw();
    });
    document.getElementById('jdw-filter-prodi')?.addEventListener('change', e => {
      filterProdi = e.target.value;
      refreshJdw();
    });
    document.querySelectorAll('[data-action="edit-jdw"]').forEach(b => b.addEventListener('click', () => openJadwalModal(b.dataset.id)));
    document.querySelectorAll('[data-action="del-jdw"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Dibatasi', 'Hanya Administrator yang memiliki izin menghapus jadwal.');
        return;
      }
      confirmDialog({
        title: 'Hapus Jadwal?',
        message: 'Jadwal akan dihapus beserta pendaftaran KRS terkait.',
        onConfirm: () => {
          const jId = b.dataset.id;
          store.remove('jadwal', jId);
          store.removeWhere('krs', k => k.jadwal_id === jId);
          store.removeWhere('nilai', n => n.jadwal_id === jId);
          store.removeWhere('presensi', p => p.jadwal_id === jId);
          toast.success('Dihapus', 'Jadwal kuliah berhasil dihapus.');
          refreshJdw();
        }
      });
    }));
  }

  return {
    html: `
      <div class="page-header">
        <div>
          <h1 class="page-title">Jadwal Perkuliahan</h1>
          <p class="page-subtitle">${activeSem ? `Semester Aktif: ${activeSem.nama}` : 'Tidak ada semester aktif'}</p>
        </div>
        ${hasRole('admin') ? `<button class="btn btn-primary" id="jdw-add">${icons.plus} Tambah Jadwal</button>` : ''}
      </div>
      <div id="jdw-content">${render()}</div>
    `,
    init() {
      bindJdw();
      document.getElementById('jdw-add')?.addEventListener('click', () => openJadwalModal());
    }
  };
}

// ==========================================
// 4. KRS
// ==========================================
export async function krsPage() {
  const user = getCurrentUser();
  const role = user?.role;
  const activeSem = store.getActiveSemester();

  if (!activeSem) {
    return {
      html: '<div class="empty-state"><div class="empty-state-title">Semester Tidak Aktif</div><div class="empty-state-desc">Belum ada semester akademik yang diaktifkan oleh Administrator.</div></div>',
      init() {}
    };
  }

  // A. MAHASISWA VIEW
  if (role === 'mahasiswa') {
    const mhs = store.getAll('mahasiswa').find(m => m.user_id === user.id);
    if (!mhs) {
      return {
        html: '<div class="empty-state"><div class="empty-state-title">Profil Mahasiswa Tidak Ditemukan</div><div class="empty-state-desc">Akun ini belum memiliki relasi data mahasiswa aktif.</div></div>',
        init() {}
      };
    }

    function renderMhsKrs() {
      const matkulMap = store.toMap('mata_kuliah');
      const jadwalMap = store.toMap('jadwal');
      const dosenMap = store.toMap('dosen');
      const userMap = store.toMap('users');
      const allKrs = store.getAll('krs');

      const myKrs = allKrs.filter(k => k.mahasiswa_id === mhs.id && k.semester_id === activeSem.id);
      const enrolledJadwalIds = new Set(myKrs.map(k => k.jadwal_id));
      const totalSKS = myKrs.reduce((s, k) => {
        const j = jadwalMap[k.jadwal_id];
        const mk = j ? matkulMap[j.mata_kuliah_id] : null;
        return s + (mk?.sks || 0);
      }, 0);

      const enrolledRows = myKrs.map(k => {
        const j = jadwalMap[k.jadwal_id];
        const mk = j ? matkulMap[j.mata_kuliah_id] : null;
        const dsn = j ? dosenMap[j.dosen_id] : null;
        const dsnUser = dsn ? userMap[dsn.user_id] : null;
        const statusBadge = {
          disetujui: 'badge-success',
          diajukan: 'badge-warning',
          ditolak: 'badge-danger'
        }[k.status] || 'badge-gray';

        return `
          <tr>
            <td><strong>${mk?.kode || '-'}</strong></td>
            <td>
              <div style="font-weight:600;">${escapeHtml(mk?.nama || '-')}</div>
              <div class="text-secondary" style="font-size:12px;">Kelas ${j?.kelas || '-'} · ${j?.ruangan || '-'}</div>
            </td>
            <td class="text-center font-bold">${mk?.sks || '-'}</td>
            <td>${dsnUser ? escapeHtml(dsnUser.full_name) : '-'}</td>
            <td>${j ? getDayName(j.hari) + ' ' + formatTime(j.jam_mulai) + '-' + formatTime(j.jam_selesai) : '-'}</td>
            <td><span class="badge ${statusBadge} badge-dot">${k.status}</span></td>
            <td>
              <button class="btn btn-sm btn-danger" data-action="drop-krs" data-id="${k.id}">Drop</button>
            </td>
          </tr>
        `;
      }).join('') || `<tr><td colspan="7" class="text-center text-secondary" style="padding:28px;">Belum ada mata kuliah yang diambil semester ini.</td></tr>`;

      const availableJadwal = store.getAll('jadwal').filter(j => j.semester_id === activeSem.id && !enrolledJadwalIds.has(j.id));
      const availableRows = availableJadwal.map(j => {
        const mk = matkulMap[j.mata_kuliah_id];
        const dsn = dosenMap[j.dosen_id];
        const dsnUser = dsn ? userMap[dsn.user_id] : null;
        const currentEnrolled = allKrs.filter(x => x.jadwal_id === j.id && x.status === 'disetujui').length;
        const isFull = j.kapasitas && currentEnrolled >= j.kapasitas;

        return `
          <tr>
            <td><strong>${mk?.kode || '-'}</strong></td>
            <td>
              <div style="font-weight:600;">${escapeHtml(mk?.nama || '-')}</div>
              <div class="text-secondary" style="font-size:12px;">Kelas ${j.kelas} · ${j.ruangan}</div>
            </td>
            <td class="text-center">${mk?.sks || '-'}</td>
            <td>${dsnUser ? escapeHtml(dsnUser.full_name) : '-'}</td>
            <td>${getDayName(j.hari)} ${formatTime(j.jam_mulai)}-${formatTime(j.jam_selesai)}</td>
            <td class="text-center"><span class="badge ${isFull?'badge-danger':'badge-gray'}">${currentEnrolled} / ${j.kapasitas}</span></td>
            <td>
              <button class="btn btn-sm btn-primary" data-action="enroll-krs" data-jadwal="${j.id}" ${isFull ? 'disabled' : ''}>
                ${isFull ? 'Penuh' : 'Ambil'}
              </button>
            </td>
          </tr>
        `;
      }).join('') || `<tr><td colspan="7" class="text-center text-secondary" style="padding:28px;">Tidak ada jadwal tambahan tersedia.</td></tr>`;

      return `
        <div class="krs-summary">
          <div class="krs-summary-item">
            <div class="krs-summary-value">${totalSKS}</div>
            <div class="krs-summary-label">SKS Terambil</div>
          </div>
          <div class="krs-separator"></div>
          <div class="krs-summary-item">
            <div class="krs-summary-value">${myKrs.length}</div>
            <div class="krs-summary-label">Mata Kuliah</div>
          </div>
          <div class="krs-separator"></div>
          <div class="krs-summary-item">
            <div class="krs-summary-value" style="color: ${24 - totalSKS < 0 ? 'var(--danger)' : 'var(--gold)'};">${Math.max(0, 24 - totalSKS)}</div>
            <div class="krs-summary-label">Sisa Kuota SKS</div>
          </div>
        </div>

        <div class="card mb-6">
          <div class="card-header">
            <div>
              <h3 class="card-title">Mata Kuliah Rencana Studi Anda</h3>
              <p class="text-secondary" style="font-size:12px;margin-top:2px;">Mata kuliah berstatus diajukan akan ditinjau oleh Dosen Pembimbing Akademik / Admin.</p>
            </div>
          </div>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Mata Kuliah</th>
                  <th class="text-center">SKS</th>
                  <th>Dosen</th>
                  <th>Jadwal</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>${enrolledRows}</tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Katalog Mata Kuliah Dibuka (${activeSem.nama})</h3>
              <p class="text-secondary" style="font-size:12px;margin-top:2px;">Pilih kelas perkuliahan yang sesuai dengan rencana studi semester ini.</p>
            </div>
          </div>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Mata Kuliah</th>
                  <th class="text-center">SKS</th>
                  <th>Dosen</th>
                  <th>Jadwal</th>
                  <th class="text-center">Kapasitas</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>${availableRows}</tbody>
            </table>
          </div>
        </div>
      `;
    }

    function refreshMhsKrs() {
      const el = document.getElementById('krs-content');
      if (el) { el.innerHTML = renderMhsKrs(); bindMhsKrs(); }
    }

    function bindMhsKrs() {
      document.querySelectorAll('[data-action="enroll-krs"]').forEach(b => b.addEventListener('click', () => {
        const jId = b.dataset.jadwal;
        const j = store.getById('jadwal', jId);
        if (!j) {
          toast.error('Jadwal Tidak Ditemukan', 'Sesi jadwal perkuliahan tidak valid.');
          return;
        }

        const mk = store.getById('mata_kuliah', j.mata_kuliah_id);
        if (!mk) {
          toast.error('Mata Kuliah Tidak Ditemukan');
          return;
        }

        // 1. Quota / Capacity Check
        const enrolledCount = store.getAll('krs').filter(k => k.jadwal_id === jId && k.status !== 'ditolak').length;
        if (enrolledCount >= (j.kapasitas || 35)) {
          toast.error('Kapasitas Penuh', 'Kuota kelas perkuliahan ini telah habis.');
          return;
        }

        // 2. Duplicate Matkul Check (Cannot enroll twice in same matkul)
        const myActiveKrs = store.getAll('krs').filter(k => k.mahasiswa_id === mhs.id && k.semester_id === activeSem.id && k.status !== 'ditolak');
        const alreadyEnrolledSameMk = myActiveKrs.some(k => {
          const existingJdw = store.getById('jadwal', k.jadwal_id);
          return existingJdw && existingJdw.mata_kuliah_id === j.mata_kuliah_id;
        });
        if (alreadyEnrolledSameMk) {
          toast.error('Sudah Terdaftar', `Anda sudah mengambil mata kuliah '${mk.nama}' pada kelas lain.`);
          return;
        }

        // 3. Maximum SKS Check (24 SKS)
        const curSKS = myActiveKrs.reduce((s, k) => {
          const kj = store.getById('jadwal', k.jadwal_id);
          const kmk = kj ? store.getById('mata_kuliah', kj.mata_kuliah_id) : null;
          return s + (kmk?.sks || 0);
        }, 0);

        if (curSKS + (mk?.sks || 0) > 24) {
          toast.error('Batas SKS Terlampaui', 'Beban maksimal studi adalah 24 SKS per semester.');
          return;
        }

        // 4. Schedule Conflict Check (Overlap on same day)
        const conflictKrs = myActiveKrs.find(k => {
          const kj = store.getById('jadwal', k.jadwal_id);
          return kj && kj.hari === j.hari && isTimeOverlapping(kj.jam_mulai, kj.jam_selesai, j.jam_mulai, j.jam_selesai);
        });
        if (conflictKrs) {
          const kj = store.getById('jadwal', conflictKrs.jadwal_id);
          const kmk = kj ? store.getById('mata_kuliah', kj.mata_kuliah_id) : null;
          toast.error('Jadwal Bentrok', `Bentrok dengan jadwal '${kmk?.nama || 'Mata Kuliah'}' (${getDayName(kj.hari)} ${formatTime(kj.jam_mulai)}-${formatTime(kj.jam_selesai)}).`);
          return;
        }

        store.create('krs', {
          mahasiswa_id: mhs.id,
          jadwal_id: jId,
          semester_id: activeSem.id,
          status: 'diajukan',
          created_at: new Date().toISOString()
        });
        toast.success('KRS Diajukan', 'Mata kuliah berhasil dimasukkan ke rencana studi.');
        refreshMhsKrs();
      }));

      document.querySelectorAll('[data-action="drop-krs"]').forEach(b => b.addEventListener('click', () => {
        const kId = b.dataset.id;
        const targetKrs = store.getById('krs', kId);

        // Anti-IDOR: verify ownership
        if (!targetKrs || targetKrs.mahasiswa_id !== mhs.id) {
          toast.error('Akses Ilegal', 'Anda tidak memiliki hak membatalkan rencana studi mahasiswa lain.');
          return;
        }

        // Check if grade already published
        const hasNilai = store.getAll('nilai').some(n => n.jadwal_id === targetKrs.jadwal_id && n.mahasiswa_id === mhs.id);
        if (hasNilai) {
          toast.error('Aksi Ditolak', 'Mata kuliah yang telah memiliki nilai akhir tidak dapat dibatalkan.');
          return;
        }

        confirmDialog({
          title: 'Drop Mata Kuliah?',
          message: 'Mata kuliah ini akan dikeluarkan dari rencana studi Anda.',
          onConfirm: () => {
            store.remove('krs', kId);
            toast.info('Di-drop', 'Mata kuliah telah dibatalkan.');
            refreshMhsKrs();
          }
        });
      }));
    }

    return {
      html: `
        <div class="page-header">
          <div>
            <h1 class="page-title">Kartu Rencana Studi (KRS)</h1>
            <p class="page-subtitle">Periode Akademik: ${activeSem.nama}</p>
          </div>
        </div>
        <div id="krs-content">${renderMhsKrs()}</div>
      `,
      init() { bindMhsKrs(); }
    };
  }

  // B. ADMIN & DOSEN APPROVAL PANEL
  let krsStatusFilter = '';
  let krsProdiFilter = '';
  let krsSearch = '';

  function renderStaffKrs() {
    const matkulMap = store.toMap('mata_kuliah');
    const jadwalMap = store.toMap('jadwal');
    const dosenMap = store.toMap('dosen');
    const userMap = store.toMap('users');
    const mhsMap = store.toMap('mahasiswa');
    const prodiMap = store.toMap('prodi');
    const prodis = store.getAll('prodi');

    let allKrs = store.getAll('krs').filter(k => k.semester_id === activeSem.id);

    // If Dosen, show KRS for schedules taught by this lecturer or students in their prodi
    if (role === 'dosen') {
      const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
      if (dsn) {
        allKrs = allKrs.filter(k => {
          const j = jadwalMap[k.jadwal_id];
          return j?.dosen_id === dsn.id || mhsMap[k.mahasiswa_id]?.prodi_id === dsn.prodi_id;
        });
      }
    }

    const totalSubmissions = allKrs.length;
    const countPending = allKrs.filter(k => k.status === 'diajukan').length;
    const countApproved = allKrs.filter(k => k.status === 'disetujui').length;
    const countRejected = allKrs.filter(k => k.status === 'ditolak').length;

    let filtered = allKrs;
    if (krsStatusFilter) filtered = filtered.filter(k => k.status === krsStatusFilter);
    if (krsProdiFilter) filtered = filtered.filter(k => mhsMap[k.mahasiswa_id]?.prodi_id === krsProdiFilter);
    if (krsSearch) {
      const q = krsSearch.toLowerCase();
      filtered = filtered.filter(k => {
        const m = mhsMap[k.mahasiswa_id];
        const mUser = m ? userMap[m.user_id] : null;
        const j = jadwalMap[k.jadwal_id];
        const mk = j ? matkulMap[j.mata_kuliah_id] : null;
        return (mUser?.full_name || '').toLowerCase().includes(q) ||
               (m?.nim || '').toLowerCase().includes(q) ||
               (mk?.nama || '').toLowerCase().includes(q);
      });
    }

    filtered.sort((a,b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));

    const rows = filtered.map(k => {
      const m = mhsMap[k.mahasiswa_id];
      const mUser = m ? userMap[m.user_id] : null;
      const mName = mUser?.full_name || '-';
      const j = jadwalMap[k.jadwal_id];
      const mk = j ? matkulMap[j.mata_kuliah_id] : null;
      const dsn = j ? dosenMap[j.dosen_id] : null;
      const dsnUser = dsn ? userMap[dsn.user_id] : null;
      const statusBadge = {
        disetujui: 'badge-success',
        diajukan: 'badge-warning',
        ditolak: 'badge-danger'
      }[k.status] || 'badge-gray';

      return `
        <tr>
          <td>
            <div class="flex items-center gap-3">
              <div class="avatar" style="background:${avatarColor(mName)}">${getInitials(mName)}</div>
              <div>
                <div style="font-weight:600;">${escapeHtml(mName)}</div>
                <div class="text-secondary" style="font-size:12px;">NIM: ${m?.nim || '-'} · ${prodiMap[m?.prodi_id]?.nama || '-'}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:600;">${escapeHtml(mk?.nama || '-')}</div>
            <div class="text-secondary" style="font-size:12px;">${mk?.kode || '-'} · Kelas ${j?.kelas || '-'} (${mk?.sks || 0} SKS)</div>
          </td>
          <td>${dsnUser ? escapeHtml(dsnUser.full_name) : '-'}</td>
          <td>${formatDate(k.created_at)}</td>
          <td><span class="badge ${statusBadge} badge-dot">${k.status}</span></td>
          <td>
            <div class="table-actions">
              ${k.status !== 'disetujui' ? `<button class="btn btn-sm btn-primary" data-action="approve-krs" data-id="${k.id}">Setujui</button>` : ''}
              ${k.status !== 'ditolak' ? `<button class="btn btn-sm btn-danger" data-action="reject-krs" data-id="${k.id}">Tolak</button>` : ''}
            </div>
          </td>
        </tr>
      `;
    }).join('') || `<tr><td colspan="6"><div class="empty-state"><div class="empty-state-title">Tidak ada pengajuan KRS</div><div class="empty-state-desc">Belum ada pengajuan mahasiswa sesuai filter saat ini.</div></div></td></tr>`;

    return `
      <div class="krs-summary mb-6">
        <div class="krs-summary-item">
          <div class="krs-summary-value" style="color:var(--text-primary);">${totalSubmissions}</div>
          <div class="krs-summary-label">Total Pengajuan</div>
        </div>
        <div class="krs-separator"></div>
        <div class="krs-summary-item">
          <div class="krs-summary-value" style="color:var(--warning);">${countPending}</div>
          <div class="krs-summary-label">Menunggu Verifikasi</div>
        </div>
        <div class="krs-separator"></div>
        <div class="krs-summary-item">
          <div class="krs-summary-value" style="color:var(--success);">${countApproved}</div>
          <div class="krs-summary-label">Telah Disetujui</div>
        </div>
        <div class="krs-separator"></div>
        <div class="krs-summary-item">
          <div class="krs-summary-value" style="color:var(--danger);">${countRejected}</div>
          <div class="krs-summary-label">Ditolak</div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-toolbar">
          <div class="table-search">
            ${icons.search}
            <input type="text" id="staff-krs-search" placeholder="Cari nama, NIM, atau matkul..." value="${krsSearch}" />
          </div>
          <div class="table-filters">
            <select class="select-filter" id="staff-krs-filter-status">
              <option value="">Semua Status</option>
              <option value="diajukan" ${krsStatusFilter==='diajukan'?'selected':''}>Menunggu Verifikasi</option>
              <option value="disetujui" ${krsStatusFilter==='disetujui'?'selected':''}>Disetujui</option>
              <option value="ditolak" ${krsStatusFilter==='ditolak'?'selected':''}>Ditolak</option>
            </select>
            <select class="select-filter" id="staff-krs-filter-prodi">
              <option value="">Semua Program Studi</option>
              ${prodis.map(p => `<option value="${p.id}" ${krsProdiFilter===p.id?'selected':''}>${escapeHtml(p.nama)}</option>`).join('')}
            </select>
            ${countPending > 0 ? `<button class="btn btn-secondary btn-sm" id="btn-approve-all">${icons.check} Setujui Semua Menunggu (${countPending})</button>` : ''}
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mahasiswa</th>
                <th>Mata Kuliah Diajukan</th>
                <th>Dosen Pengampu</th>
                <th>Waktu Pengajuan</th>
                <th>Status</th>
                <th style="width:160px;">Aksi Verifikasi</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function refreshStaffKrs() {
    const el = document.getElementById('krs-content');
    if (el) { el.innerHTML = renderStaffKrs(); bindStaffKrs(); }
  }

  function bindStaffKrs() {
    document.getElementById('staff-krs-search')?.addEventListener('input', debounce(e => {
      krsSearch = e.target.value;
      refreshStaffKrs();
    }));
    document.getElementById('staff-krs-filter-status')?.addEventListener('change', e => {
      krsStatusFilter = e.target.value;
      refreshStaffKrs();
    });
    document.getElementById('staff-krs-filter-prodi')?.addEventListener('change', e => {
      krsProdiFilter = e.target.value;
      refreshStaffKrs();
    });

    document.getElementById('btn-approve-all')?.addEventListener('click', () => {
      if (!hasRole('admin', 'dosen')) {
        toast.error('Akses Dibatasi', 'Hanya Pengajar atau Administrator yang berwenang memverifikasi KRS.');
        return;
      }
      confirmDialog({
        title: 'Setujui Semua KRS Menunggu?',
        message: 'Semua pengajuan KRS yang masih dalam status menunggu verifikasi akan disetujui.',
        onConfirm: () => {
          let pending = store.getAll('krs').filter(k => k.semester_id === activeSem.id && k.status === 'diajukan');
          if (role === 'dosen') {
            const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
            const myJadwals = new Set(store.getAll('jadwal').filter(j => j.dosen_id === dsn?.id).map(j => j.id));
            pending = pending.filter(k => myJadwals.has(k.jadwal_id));
          }
          pending.forEach(k => store.update('krs', k.id, { status: 'disetujui' }));
          toast.success('Persetujuan Masal Berhasil', `${pending.length} KRS mahasiswa telah disetujui.`);
          refreshStaffKrs();
        }
      });
    });

    document.querySelectorAll('[data-action="approve-krs"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin', 'dosen')) {
        toast.error('Akses Dibatasi', 'Hanya Pengajar atau Administrator yang berwenang memverifikasi KRS.');
        return;
      }
      const kId = b.dataset.id;
      const targetK = store.getById('krs', kId);
      if (role === 'dosen') {
        const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
        const j = store.getById('jadwal', targetK?.jadwal_id);
        if (j && j.dosen_id && j.dosen_id !== dsn?.id) {
          toast.error('Akses Dibatasi', 'Anda hanya memiliki izin memverifikasi kelas yang Anda ampu.');
          return;
        }
      }
      store.update('krs', kId, { status: 'disetujui' });
      toast.success('KRS Disetujui', 'Mahasiswa resmi terdaftar di kelas perkuliahan ini.');
      refreshStaffKrs();
    }));

    document.querySelectorAll('[data-action="reject-krs"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin', 'dosen')) {
        toast.error('Akses Dibatasi', 'Hanya Pengajar atau Administrator yang berwenang memverifikasi KRS.');
        return;
      }
      const kId = b.dataset.id;
      const targetK = store.getById('krs', kId);
      if (role === 'dosen') {
        const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
        const j = store.getById('jadwal', targetK?.jadwal_id);
        if (j && j.dosen_id && j.dosen_id !== dsn?.id) {
          toast.error('Akses Dibatasi', 'Anda hanya memiliki izin menolak kelas yang Anda ampu.');
          return;
        }
      }
      store.update('krs', kId, { status: 'ditolak' });
      toast.info('KRS Ditolak', 'Status pengajuan telah diubah menjadi ditolak.');
      refreshStaffKrs();
    }));
  }

  return {
    html: `
      <div class="page-header">
        <div>
          <h1 class="page-title">Verifikasi Kartu Rencana Studi (KRS)</h1>
          <p class="page-subtitle">Periode Akademik: ${activeSem.nama}</p>
        </div>
      </div>
      <div id="krs-content">${renderStaffKrs()}</div>
    `,
    init() { bindStaffKrs(); }
  };
}

// ==========================================
// 5. NILAI
// ==========================================
export async function nilaiPage() {
  const user = getCurrentUser();
  const role = user.role;
  const activeSem = store.getActiveSemester();

  // A. MAHASISWA TRANSKRIP VIEW
  if (role === 'mahasiswa') {
    const mhs = store.getAll('mahasiswa').find(m => m.user_id === user.id);
    if (!mhs) {
      return {
        html: '<div class="empty-state"><div class="empty-state-title">Profil Mahasiswa Tidak Ditemukan</div></div>',
        init() {}
      };
    }

    function renderMhsNilai() {
      const matkulMap = store.toMap('mata_kuliah');
      const jadwalMap = store.toMap('jadwal');
      const semesterMap = store.toMap('semester');
      const nilaiAll = store.getAll('nilai').filter(n => n.mahasiswa_id === mhs.id);

      let totalBobot = 0, totalSKS = 0;
      nilaiAll.forEach(n => {
        const j = jadwalMap[n.jadwal_id];
        const mk = j ? matkulMap[j.mata_kuliah_id] : null;
        if (mk && n.huruf) {
          totalBobot += (n.bobot || 0) * mk.sks;
          totalSKS += mk.sks;
        }
      });
      const ipk = totalSKS > 0 ? (totalBobot / totalSKS) : 0;

      const rows = nilaiAll.map(n => {
        const j = jadwalMap[n.jadwal_id];
        const mk = j ? matkulMap[j.mata_kuliah_id] : null;
        const sem = j ? semesterMap[j.semester_id] : null;
        return `
          <tr>
            <td>${escapeHtml(sem?.nama || '-')}</td>
            <td><strong>${mk?.kode || '-'}</strong></td>
            <td>${escapeHtml(mk?.nama || '-')}</td>
            <td class="text-center font-bold">${mk?.sks || '-'}</td>
            <td class="text-center">${n.tugas ?? '-'}</td>
            <td class="text-center">${n.uts ?? '-'}</td>
            <td class="text-center">${n.uas ?? '-'}</td>
            <td class="text-center font-bold">${n.nilai_akhir !== undefined ? n.nilai_akhir.toFixed(1) : '-'}</td>
            <td class="text-center"><span class="grade-${n.huruf}">${n.huruf || '-'}</span></td>
            <td class="text-center font-bold">${n.bobot !== undefined ? n.bobot.toFixed(1) : '-'}</td>
          </tr>
        `;
      }).join('') || `<tr><td colspan="10" class="text-center text-secondary" style="padding:28px;">Belum ada riwayat nilai akademik.</td></tr>`;

      return `
        <div class="transkrip-header">
          <div class="transkrip-stat">
            <div class="transkrip-stat-value ipk" data-count="${ipk.toFixed(2)}" data-float="true">0</div>
            <div class="transkrip-stat-label">Indeks Prestasi Kumulatif (IPK)</div>
          </div>
          <div class="transkrip-stat">
            <div class="transkrip-stat-value" data-count="${totalSKS}">0</div>
            <div class="transkrip-stat-label">Total SKS Diperoleh</div>
          </div>
          <div class="transkrip-stat">
            <div class="transkrip-stat-value" data-count="${nilaiAll.length}">0</div>
            <div class="transkrip-stat-label">Mata Kuliah Selesai</div>
          </div>
        </div>
        <div class="table-container">
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Semester</th>
                  <th>Kode</th>
                  <th>Mata Kuliah</th>
                  <th class="text-center">SKS</th>
                  <th class="text-center">Tugas (30%)</th>
                  <th class="text-center">UTS (30%)</th>
                  <th class="text-center">UAS (40%)</th>
                  <th class="text-center">Nilai Akhir</th>
                  <th class="text-center">Huruf</th>
                  <th class="text-center">Bobot</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>
      `;
    }

    return {
      html: `
        <div class="page-header">
          <div>
            <h1 class="page-title">Transkrip & Rekap Nilai</h1>
            <p class="page-subtitle">Rekam jejak evaluasi akademik mahasiswa</p>
          </div>
        </div>
        <div id="nilai-content">${renderMhsNilai()}</div>
      `,
      init() {
        document.querySelectorAll('[data-count]').forEach(el => {
          const t = parseFloat(el.dataset.count);
          if (!isNaN(t)) animateCountUp(el, t);
        });
      }
    };
  }

  // B. DOSEN & ADMIN GRADING MANAGEMENT
  let filterJadwalId = '';
  let searchStudent = '';

  function renderStaffNilai() {
    const matkulMap = store.toMap('mata_kuliah');
    const jadwalMap = store.toMap('jadwal');
    const userMap = store.toMap('users');
    const mhsMap = store.toMap('mahasiswa');
    const prodiMap = store.toMap('prodi');

    let jadwals = store.getAll('jadwal').filter(j => j.semester_id === activeSem?.id);
    if (role === 'dosen') {
      const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
      if (dsn) jadwals = jadwals.filter(j => j.dosen_id === dsn.id);
    }

    let nilaiList = store.getAll('nilai');
    if (filterJadwalId) {
      nilaiList = nilaiList.filter(n => n.jadwal_id === filterJadwalId);
    } else if (role === 'dosen') {
      const allowedJadwalIds = new Set(jadwals.map(j => j.id));
      nilaiList = nilaiList.filter(n => allowedJadwalIds.has(n.jadwal_id));
    }

    if (searchStudent) {
      const q = searchStudent.toLowerCase();
      nilaiList = nilaiList.filter(n => {
        const m = mhsMap[n.mahasiswa_id];
        const mUser = m ? userMap[m.user_id] : null;
        return (mUser?.full_name || '').toLowerCase().includes(q) || (m?.nim || '').toLowerCase().includes(q);
      });
    }

    const rows = nilaiList.map(n => {
      const m = mhsMap[n.mahasiswa_id];
      const mUser = m ? userMap[m.user_id] : null;
      const mName = mUser?.full_name || '-';
      const j = jadwalMap[n.jadwal_id];
      const mk = j ? matkulMap[j.mata_kuliah_id] : null;

      return `
        <tr>
          <td>
            <div class="flex items-center gap-3">
              <div class="avatar" style="background:${avatarColor(mName)}">${getInitials(mName)}</div>
              <div>
                <div style="font-weight:600;">${escapeHtml(mName)}</div>
                <div class="text-secondary" style="font-size:12px;">NIM: ${m?.nim || '-'} · ${prodiMap[m?.prodi_id]?.nama || '-'}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:600;">${escapeHtml(mk?.nama || '-')}</div>
            <div class="text-secondary" style="font-size:12px;">${mk?.kode || '-'} · Kelas ${j?.kelas || '-'}</div>
          </td>
          <td class="text-center">${n.tugas ?? '-'}</td>
          <td class="text-center">${n.uts ?? '-'}</td>
          <td class="text-center">${n.uas ?? '-'}</td>
          <td class="text-center font-bold">${n.nilai_akhir !== undefined ? n.nilai_akhir.toFixed(1) : '-'}</td>
          <td class="text-center"><span class="grade-${n.huruf}">${n.huruf || '-'}</span></td>
          <td class="text-center font-bold">${n.bobot !== undefined ? n.bobot.toFixed(1) : '-'}</td>
          <td>
            <div class="table-actions">
              <button class="btn btn-ghost btn-icon btn-sm" data-action="edit-nilai" data-id="${n.id}" title="Edit">${icons.edit}</button>
              <button class="btn btn-ghost btn-icon btn-sm" data-action="del-nilai" data-id="${n.id}" title="Hapus">${icons.trash}</button>
            </div>
          </td>
        </tr>
      `;
    }).join('') || `<tr><td colspan="9"><div class="empty-state"><div class="empty-state-title">Belum ada input nilai</div><div class="empty-state-desc">Pilih kelas perkuliahan lalu klik "Input Nilai Baru".</div></div></td></tr>`;

    return `
      <div class="table-container">
        <div class="table-toolbar">
          <div class="table-search">
            ${icons.search}
            <input type="text" id="staff-nilai-search" placeholder="Cari nama atau NIM mahasiswa..." value="${searchStudent}" />
          </div>
          <div class="table-filters">
            <select class="select-filter" id="staff-nilai-filter-jadwal">
              <option value="">Semua Mata Kuliah / Kelas</option>
              ${jadwals.map(j => {
                const mk = matkulMap[j.mata_kuliah_id];
                return `<option value="${j.id}" ${filterJadwalId===j.id?'selected':''}>${mk?.kode || ''} - ${escapeHtml(mk?.nama || '')} (Kls ${j.kelas})</option>`;
              }).join('')}
            </select>
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mahasiswa</th>
                <th>Mata Kuliah & Kelas</th>
                <th class="text-center">Tugas (30%)</th>
                <th class="text-center">UTS (30%)</th>
                <th class="text-center">UAS (40%)</th>
                <th class="text-center">Nilai Akhir</th>
                <th class="text-center">Huruf</th>
                <th class="text-center">Bobot</th>
                <th style="width:90px;">Aksi</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function openNilaiModal(nilaiId = null) {
    const existing = nilaiId ? store.getById('nilai', nilaiId) : null;
    const matkulMap = store.toMap('mata_kuliah');
    const userMap = store.toMap('users');
    let jadwals = store.getAll('jadwal').filter(j => j.semester_id === activeSem?.id);

    if (role === 'dosen') {
      const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
      if (dsn) jadwals = jadwals.filter(j => j.dosen_id === dsn.id);
    }

    const allStudents = store.getAll('mahasiswa').map(m => ({
      id: m.id,
      name: userMap[m.user_id]?.full_name || m.nim,
      nim: m.nim
    })).sort((a,b) => a.name.localeCompare(b.name));

    const initialTugas = existing?.tugas ?? 80;
    const initialUts = existing?.uts ?? 80;
    const initialUas = existing?.uas ?? 80;
    const initialNa = computeNilaiAkhir(initialTugas, initialUts, initialUas);
    const initialGrade = getGrade(initialNa);

    const body = `
      <form id="nilai-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kelas / Mata Kuliah <span class="required">*</span></label>
            <select class="form-control" name="jadwal_id" id="modal-nilai-jadwal" ${existing ? 'disabled' : ''} required>
              <option value="">Pilih Jadwal Perkuliahan</option>
              ${jadwals.map(j => {
                const mk = matkulMap[j.mata_kuliah_id];
                const sel = (existing?.jadwal_id === j.id || (!existing && filterJadwalId === j.id)) ? 'selected' : '';
                return `<option value="${j.id}" ${sel}>${mk?.kode || ''} - ${escapeHtml(mk?.nama || '')} (Kls ${j.kelas})</option>`;
              }).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Mahasiswa <span class="required">*</span></label>
            <select class="form-control" name="mahasiswa_id" id="modal-nilai-mhs" ${existing ? 'disabled' : ''} required>
              <option value="">Pilih Mahasiswa</option>
              ${allStudents.map(m => `<option value="${m.id}" ${existing?.mahasiswa_id===m.id?'selected':''}>${escapeHtml(m.name)} (${m.nim})</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Nilai Tugas (30%)</label>
            <input class="form-control" id="val-tugas" name="tugas" type="number" min="0" max="100" step="0.5" value="${initialTugas}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nilai UTS (30%)</label>
            <input class="form-control" id="val-uts" name="uts" type="number" min="0" max="100" step="0.5" value="${initialUts}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Nilai UAS (40%)</label>
            <input class="form-control" id="val-uas" name="uas" type="number" min="0" max="100" step="0.5" value="${initialUas}" required />
          </div>
        </div>
        <div class="grade-preview-card">
          <div class="grade-preview-item">
            <div class="val" id="prev-na">${initialNa.toFixed(1)}</div>
            <div class="lbl">Nilai Akhir</div>
          </div>
          <div class="grade-preview-item">
            <div class="val" id="prev-huruf" style="color:var(--success);">${initialGrade.huruf}</div>
            <div class="lbl">Grade Huruf</div>
          </div>
          <div class="grade-preview-item">
            <div class="val" id="prev-bobot">${initialGrade.bobot.toFixed(1)}</div>
            <div class="lbl">Bobot SKS</div>
          </div>
        </div>
      </form>
    `;

    openModal({
      title: existing ? 'Edit Nilai Mahasiswa' : 'Input Nilai Mahasiswa',
      body,
      size: 'lg',
      footer: `<button class="btn btn-secondary" id="modal-nilai-cancel">Batal</button><button class="btn btn-primary" id="modal-nilai-save">Simpan Nilai</button>`
    });

    function updateLivePreview() {
      const t = parseFloat(document.getElementById('val-tugas')?.value || 0);
      const u = parseFloat(document.getElementById('val-uts')?.value || 0);
      const s = parseFloat(document.getElementById('val-uas')?.value || 0);
      const na = computeNilaiAkhir(t, u, s);
      const gr = getGrade(na);
      const elNa = document.getElementById('prev-na');
      const elHr = document.getElementById('prev-huruf');
      const elBb = document.getElementById('prev-bobot');
      if (elNa) elNa.textContent = na.toFixed(1);
      if (elHr) elHr.textContent = gr.huruf;
      if (elBb) elBb.textContent = gr.bobot.toFixed(1);
    }

    ['val-tugas', 'val-uts', 'val-uas'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', updateLivePreview);
    });

    document.getElementById('modal-nilai-cancel').addEventListener('click', closeModal);
    document.getElementById('modal-nilai-save').addEventListener('click', () => {
      const rawData = {
        jadwal_id: existing ? existing.jadwal_id : document.getElementById('modal-nilai-jadwal')?.value,
        mahasiswa_id: existing ? existing.mahasiswa_id : document.getElementById('modal-nilai-mhs')?.value,
        tugas: document.getElementById('val-tugas')?.value,
        uts: document.getElementById('val-uts')?.value,
        uas: document.getElementById('val-uas')?.value,
      };

      const schema = {
        jadwal_id: { type: 'string', required: true, maxLength: 50, label: 'Mata Kuliah' },
        mahasiswa_id: { type: 'string', required: true, maxLength: 50, label: 'Mahasiswa' },
        tugas: { type: 'number', min: 0, max: 100, default: 0, label: 'Nilai Tugas' },
        uts: { type: 'number', min: 0, max: 100, default: 0, label: 'Nilai UTS' },
        uas: { type: 'number', min: 0, max: 100, default: 0, label: 'Nilai UAS' },
      };

      const result = validateRecord(schema, rawData);
      if (!result.valid) {
        toast.error('Validasi Gagal', result.errors[0]);
        return;
      }
      const { jadwal_id: jadwalId, mahasiswa_id: mahasiswaId, tugas: t, uts: u, uas: s } = result.data;

      // Authorization guard: Admin or Assigned Lecturer only
      if (!hasRole('admin', 'dosen')) {
        toast.error('Akses Dibatasi', 'Hanya Pengajar atau Administrator yang berwenang mengelola nilai.');
        return;
      }
      if (hasRole('dosen') && !hasRole('admin')) {
        const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
        const jdw = store.getById('jadwal', jadwalId);
        if (jdw && jdw.dosen_id && jdw.dosen_id !== dsn?.id) {
          toast.error('Akses Dibatasi', 'Anda hanya memiliki izin menginput nilai untuk kelas yang Anda ampu.');
          return;
        }
      }

      const na = computeNilaiAkhir(t, u, s);
      const gr = getGrade(na);

      if (existing) {
        store.update('nilai', existing.id, {
          tugas: t,
          uts: u,
          uas: s,
          nilai_akhir: Math.round(na * 10) / 10,
          huruf: gr.huruf,
          bobot: gr.bobot,
          updated_at: new Date().toISOString()
        });
        toast.success('Nilai Diperbarui', 'Nilai mahasiswa berhasil diupdate.');
      } else {
        const found = store.getAll('nilai').find(n => n.jadwal_id === jadwalId && n.mahasiswa_id === mahasiswaId);
        if (found) {
          store.update('nilai', found.id, {
            tugas: t,
            uts: u,
            uas: s,
            nilai_akhir: Math.round(na * 10) / 10,
            huruf: gr.huruf,
            bobot: gr.bobot,
            updated_at: new Date().toISOString()
          });
          toast.success('Nilai Diperbarui', 'Nilai mahasiswa yang sudah ada berhasil diperbarui.');
        } else {
          store.create('nilai', {
            jadwal_id: jadwalId,
            mahasiswa_id: mahasiswaId,
            tugas: t,
            uts: u,
            uas: s,
            nilai_akhir: Math.round(na * 10) / 10,
            huruf: gr.huruf,
            bobot: gr.bobot,
            created_at: new Date().toISOString()
          });
          toast.success('Nilai Disimpan', 'Nilai baru mahasiswa berhasil ditambahkan.');
        }
      }

      closeModal();
      refreshStaffNilai();
    });
  }

  function refreshStaffNilai() {
    const el = document.getElementById('nilai-content');
    if (el) { el.innerHTML = renderStaffNilai(); bindStaffNilai(); }
  }

  function bindStaffNilai() {
    document.getElementById('staff-nilai-search')?.addEventListener('input', debounce(e => {
      searchStudent = e.target.value;
      refreshStaffNilai();
    }));
    document.getElementById('staff-nilai-filter-jadwal')?.addEventListener('change', e => {
      filterJadwalId = e.target.value;
      refreshStaffNilai();
    });
    document.querySelectorAll('[data-action="edit-nilai"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin', 'dosen')) {
        toast.error('Akses Dibatasi');
        return;
      }
      openNilaiModal(b.dataset.id);
    }));
    document.querySelectorAll('[data-action="del-nilai"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin', 'dosen')) {
        toast.error('Akses Dibatasi', 'Hanya Pengajar atau Administrator yang berwenang menghapus nilai.');
        return;
      }
      const nId = b.dataset.id;
      const targetNilai = store.getById('nilai', nId);
      if (hasRole('dosen') && !hasRole('admin')) {
        const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
        const jdw = store.getById('jadwal', targetNilai?.jadwal_id);
        if (jdw && jdw.dosen_id && jdw.dosen_id !== dsn?.id) {
          toast.error('Akses Dibatasi', 'Anda hanya memiliki izin menghapus nilai untuk kelas yang Anda ampu.');
          return;
        }
      }
      confirmDialog({
        title: 'Hapus Nilai?',
        message: 'Rekaman nilai mahasiswa ini akan dihapus permanen.',
        onConfirm: () => {
          store.remove('nilai', nId);
          toast.success('Dihapus', 'Rekaman nilai berhasil dihapus.');
          refreshStaffNilai();
        }
      });
    }));
  }

  return {
    html: `
      <div class="page-header">
        <div>
          <h1 class="page-title">Pengelolaan Nilai Mahasiswa</h1>
          <p class="page-subtitle">${activeSem ? `Semester: ${activeSem.nama}` : 'Manajemen evaluasi akademik'}</p>
        </div>
        <button class="btn btn-primary" id="btn-add-nilai">${icons.plus} Input Nilai Baru</button>
      </div>
      <div id="nilai-content">${renderStaffNilai()}</div>
    `,
    init() {
      bindStaffNilai();
      document.getElementById('btn-add-nilai')?.addEventListener('click', () => openNilaiModal());
    }
  };
}

// ==========================================
// 6. PRESENSI
// ==========================================
export async function presensiPage() {
  const user = getCurrentUser();
  const role = user.role;
  const activeSem = store.getActiveSemester();

  // A. MAHASISWA PRESENSI VIEW
  if (role === 'mahasiswa') {
    const mhs = store.getAll('mahasiswa').find(m => m.user_id === user.id);
    if (!mhs) {
      return {
        html: '<div class="empty-state"><div class="empty-state-title">Profil Mahasiswa Tidak Ditemukan</div></div>',
        init() {}
      };
    }

    function renderMhsPresensi() {
      const matkulMap = store.toMap('mata_kuliah');
      const jadwalMap = store.toMap('jadwal');
      const krs = store.getAll('krs').filter(k => k.mahasiswa_id === mhs.id && k.semester_id === activeSem?.id && k.status === 'disetujui');
      const presensiAll = store.getAll('presensi').filter(p => p.mahasiswa_id === mhs.id);

      const cards = krs.map(k => {
        const j = jadwalMap[k.jadwal_id];
        const mk = j ? matkulMap[j.mata_kuliah_id] : null;
        const presForJadwal = presensiAll.filter(p => p.jadwal_id === k.jadwal_id);
        const hadir = presForJadwal.filter(p => p.status === 'hadir').length;
        const total = presForJadwal.length || 1;
        const pct = Math.round((hadir / total) * 100);

        let cells = '';
        for (let i = 1; i <= 16; i++) {
          const p = presForJadwal.find(x => x.pertemuan_ke === i);
          const cls = p ? p.status : 'empty';
          cells += `<div class="presensi-cell ${cls}" title="Pertemuan ${i}: ${p ? p.status.toUpperCase() : 'Belum Terlaksana'}">${i}</div>`;
        }

        return `
          <div class="card mb-4">
            <div class="card-header">
              <div>
                <h3 class="card-title">${escapeHtml(mk?.nama || '-')}</h3>
                <p class="text-secondary" style="font-size:12px;margin-top:2px;">Kelas ${j?.kelas || '-'} · ${mk?.kode || '-'} · Hadir ${hadir} dari ${presForJadwal.length} Pertemuan</p>
              </div>
              <span class="badge ${pct>=75?'badge-success':'badge-danger'} badge-dot">${pct}% Kehadiran</span>
            </div>
            <div class="presensi-grid">${cells}</div>
          </div>
        `;
      }).join('') || '<div class="empty-state"><div class="empty-state-title">Belum Ada Kelas Aktif</div><div class="empty-state-desc">Presensi akan muncul setelah KRS Anda disetujui.</div></div>';

      return cards;
    }

    return {
      html: `
        <div class="page-header">
          <div>
            <h1 class="page-title">Presensi & Kehadiran Perkuliahan</h1>
            <p class="page-subtitle">${activeSem ? `Semester: ${activeSem.nama}` : 'Rekap Kehadiran'}</p>
          </div>
        </div>
        <div id="presensi-content">${renderMhsPresensi()}</div>
      `,
      init() {}
    };
  }

  // B. DOSEN & ADMIN PRESENSI SESSION MANAGER
  let jadwals = store.getAll('jadwal').filter(j => j.semester_id === activeSem?.id);
  if (role === 'dosen') {
    const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
    if (dsn) jadwals = jadwals.filter(j => j.dosen_id === dsn.id);
  }

  let selectedJadwalId = jadwals[0]?.id || '';
  let selectedPertemuan = 1;
  let selectedTanggal = new Date().toISOString().split('T')[0];

  function renderStaffPresensi() {
    const matkulMap = store.toMap('mata_kuliah');
    const userMap = store.toMap('users');
    const mhsMap = store.toMap('mahasiswa');
    const prodiMap = store.toMap('prodi');

    if (!selectedJadwalId && jadwals.length > 0) {
      selectedJadwalId = jadwals[0].id;
    }

    const curJadwal = store.getById('jadwal', selectedJadwalId);
    const curMk = curJadwal ? matkulMap[curJadwal.mata_kuliah_id] : null;

    // Enrolled students in this class with approved KRS
    const approvedKrs = store.getAll('krs').filter(k => k.jadwal_id === selectedJadwalId && k.status === 'disetujui');
    const enrolledStudents = approvedKrs.map(k => mhsMap[k.mahasiswa_id]).filter(Boolean);

    // Existing attendance records for this meeting
    const existingPresensi = store.getAll('presensi').filter(p => p.jadwal_id === selectedJadwalId && p.pertemuan_ke === selectedPertemuan);
    const presensiMap = {};
    existingPresensi.forEach(p => { presensiMap[p.mahasiswa_id] = p.status; });

    const studentRows = enrolledStudents.map(m => {
      const u = userMap[m.user_id];
      const mName = u?.full_name || m.nim;
      const currentStatus = presensiMap[m.id] || 'hadir';

      // Historical attendance stats for this student in this course
      const allHist = store.getAll('presensi').filter(p => p.jadwal_id === selectedJadwalId && p.mahasiswa_id === m.id);
      const attended = allHist.filter(p => p.status === 'hadir').length;

      return `
        <tr>
          <td>
            <div class="flex items-center gap-3">
              <div class="avatar" style="background:${avatarColor(mName)}">${getInitials(mName)}</div>
              <div>
                <div style="font-weight:600;">${escapeHtml(mName)}</div>
                <div class="text-secondary" style="font-size:12px;">NIM: ${m.nim} · ${prodiMap[m.prodi_id]?.nama || '-'}</div>
              </div>
            </div>
          </td>
          <td>
            <div class="attendance-toggle-group" data-mhs="${m.id}">
              <button type="button" class="attendance-chip ${currentStatus==='hadir'?'selected-hadir':''}" data-status="hadir">Hadir</button>
              <button type="button" class="attendance-chip ${currentStatus==='izin'?'selected-izin':''}" data-status="izin">Izin</button>
              <button type="button" class="attendance-chip ${currentStatus==='sakit'?'selected-sakit':''}" data-status="sakit">Sakit</button>
              <button type="button" class="attendance-chip ${currentStatus==='alpa'?'selected-alpa':''}" data-status="alpa">Alpa</button>
            </div>
          </td>
          <td class="text-center font-bold">
            <span class="badge badge-gray">${attended} / ${allHist.length || 0} Pertemuan</span>
          </td>
        </tr>
      `;
    }).join('') || `<tr><td colspan="3"><div class="empty-state"><div class="empty-state-title">Belum Ada Mahasiswa Terdaftar</div><div class="empty-state-desc">Pastikan KRS mahasiswa untuk kelas ini sudah disetujui.</div></div></td></tr>`;

    let pertemuanOptions = '';
    for (let i = 1; i <= 16; i++) {
      pertemuanOptions += `<option value="${i}" ${selectedPertemuan===i?'selected':''}>Pertemuan ke-${i}</option>`;
    }

    return `
      <div class="card mb-6">
        <div class="card-header">
          <div>
            <h3 class="card-title">Sesi Perkuliahan</h3>
            <p class="text-secondary" style="font-size:12px;margin-top:2px;">Pilih mata kuliah, kelas, dan nomor pertemuan untuk mencatat presensi.</p>
          </div>
          ${enrolledStudents.length > 0 ? `<button class="btn btn-secondary btn-sm" id="btn-mark-all-hadir">${icons.check} Tandai Semua Hadir</button>` : ''}
        </div>
        <div class="form-row" style="margin-bottom:0;">
          <div class="form-group" style="flex:2;">
            <label class="form-label">Kelas / Mata Kuliah</label>
            <select class="form-control" id="staff-presensi-jadwal">
              ${jadwals.map(j => {
                const mk = matkulMap[j.mata_kuliah_id];
                return `<option value="${j.id}" ${selectedJadwalId===j.id?'selected':''}>${mk?.kode || ''} - ${escapeHtml(mk?.nama || '')} (Kls ${j.kelas}) · ${getDayName(j.hari)}</option>`;
              }).join('')}
            </select>
          </div>
          <div class="form-group" style="flex:1;">
            <label class="form-label">Pertemuan Ke</label>
            <select class="form-control" id="staff-presensi-pertemuan">
              ${pertemuanOptions}
            </select>
          </div>
          <div class="form-group" style="flex:1;">
            <label class="form-label">Tanggal Kuliah</label>
            <input class="form-control" id="staff-presensi-tanggal" type="date" value="${selectedTanggal}" />
          </div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Mahasiswa Terdaftar (${enrolledStudents.length})</th>
                <th>Status Kehadiran</th>
                <th class="text-center">Riwayat Kehadiran</th>
              </tr>
            </thead>
            <tbody>${studentRows}</tbody>
          </table>
        </div>
        ${enrolledStudents.length > 0 ? `
          <div style="padding:var(--space-4);background:#f8fafc;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
            <button class="btn btn-primary btn-lg" id="btn-save-presensi">
              ${icons.check} Simpan Presensi Pertemuan ke-${selectedPertemuan}
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function refreshStaffPresensi() {
    const el = document.getElementById('presensi-content');
    if (el) { el.innerHTML = renderStaffPresensi(); bindStaffPresensi(); }
  }

  function bindStaffPresensi() {
    document.getElementById('staff-presensi-jadwal')?.addEventListener('change', e => {
      selectedJadwalId = e.target.value;
      refreshStaffPresensi();
    });
    document.getElementById('staff-presensi-pertemuan')?.addEventListener('change', e => {
      selectedPertemuan = parseInt(e.target.value);
      refreshStaffPresensi();
    });
    document.getElementById('staff-presensi-tanggal')?.addEventListener('change', e => {
      selectedTanggal = e.target.value;
    });

    document.getElementById('btn-mark-all-hadir')?.addEventListener('click', () => {
      document.querySelectorAll('.attendance-toggle-group').forEach(grp => {
        grp.querySelectorAll('.attendance-chip').forEach(c => {
          c.className = 'attendance-chip' + (c.dataset.status === 'hadir' ? ' selected-hadir' : '');
        });
      });
      toast.info('Semua Hadir', 'Status seluruh mahasiswa diubah ke Hadir.');
    });

    document.querySelectorAll('.attendance-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const parent = btn.parentElement;
        const status = btn.dataset.status;
        parent.querySelectorAll('.attendance-chip').forEach(c => {
          c.className = 'attendance-chip' + (c.dataset.status === status ? ` selected-${status}` : '');
        });
      });
    });

    document.getElementById('btn-save-presensi')?.addEventListener('click', () => {
      if (!selectedJadwalId) return;

      if (!hasRole('admin', 'dosen')) {
        toast.error('Akses Dibatasi', 'Hanya Pengajar atau Administrator yang berwenang mencatat presensi.');
        return;
      }
      if (hasRole('dosen') && !hasRole('admin')) {
        const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
        const jdw = store.getById('jadwal', selectedJadwalId);
        if (jdw && jdw.dosen_id && jdw.dosen_id !== dsn?.id) {
          toast.error('Akses Dibatasi', 'Anda hanya memiliki izin mencatat presensi untuk kelas yang Anda ampu.');
          return;
        }
      }

      const validStatuses = new Set(['hadir', 'izin', 'sakit', 'alpa']);
      const groups = document.querySelectorAll('.attendance-toggle-group');
      let savedCount = 0;

      groups.forEach(grp => {
        const mhsId = grp.dataset.mhs;
        const activeChip = grp.querySelector('.attendance-chip[class*="selected-"]');
        const rawStatus = activeChip ? activeChip.dataset.status : 'hadir';
        const st = validStatuses.has(rawStatus) ? rawStatus : 'hadir';

        const existing = store.getAll('presensi').find(p =>
          p.jadwal_id === selectedJadwalId &&
          p.mahasiswa_id === mhsId &&
          p.pertemuan_ke === selectedPertemuan
        );

        if (existing) {
          store.update('presensi', existing.id, {
            status: st,
            tanggal: selectedTanggal,
            updated_at: new Date().toISOString()
          });
        } else {
          store.create('presensi', {
            jadwal_id: selectedJadwalId,
            mahasiswa_id: mhsId,
            pertemuan_ke: selectedPertemuan,
            tanggal: selectedTanggal,
            status: st,
            created_at: new Date().toISOString()
          });
        }
        savedCount++;
      });

      toast.success('Presensi Disimpan', `Presensi pertemuan ke-${selectedPertemuan} berhasil disimpan (${savedCount} mahasiswa).`);
      refreshStaffPresensi();
    });
  }

  return {
    html: `
      <div class="page-header">
        <div>
          <h1 class="page-title">Presensi Kelas Perkuliahan</h1>
          <p class="page-subtitle">${activeSem ? `Semester: ${activeSem.nama}` : 'Manajemen Kehadiran Mahasiswa'}</p>
        </div>
      </div>
      <div id="presensi-content">${renderStaffPresensi()}</div>
    `,
    init() { bindStaffPresensi(); }
  };
}

// ==========================================
// 7. PENGUMUMAN
// ==========================================
export async function pengumumanPage() {
  function render() {
    const data = store.getAll('pengumuman').sort((a,b) => {
      if (a.is_pinned !== b.is_pinned) return a.is_pinned ? -1 : 1;
      return new Date(b.created_at) - new Date(a.created_at);
    });

    return data.map(p => `
      <div class="announcement-card ${p.is_pinned?'pinned':''}" style="margin-bottom: 16px;">
        <div class="announcement-meta">
          ${p.is_pinned ? `<span class="badge badge-primary">${icons.pin} Disematkan</span>` : ''}
          <span class="badge badge-gray">${escapeHtml(p.kategori)}</span>
          <span class="text-tertiary" style="font-size:12px;">${formatDate(p.created_at)}</span>
        </div>
        <div class="announcement-title">${escapeHtml(p.judul)}</div>
        <div class="announcement-excerpt" style="-webkit-line-clamp:4;">${escapeHtml(p.konten).replace(/\n/g, '<br>')}</div>
        ${hasRole('admin') ? `<div class="mt-3"><button class="btn btn-ghost btn-sm" data-action="del-peng" data-id="${p.id}">${icons.trash} Hapus</button></div>` : ''}
      </div>
    `).join('') || '<div class="empty-state"><div class="empty-state-title">Belum ada pengumuman</div></div>';
  }

  function refreshPeng() {
    const el = document.getElementById('peng-content');
    if (el) { el.innerHTML = render(); bindPeng(); }
  }

  function bindPeng() {
    document.querySelectorAll('[data-action="del-peng"]').forEach(b => b.addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak', 'Hanya administrator yang diizinkan menghapus pengumuman.');
        return;
      }
      confirmDialog({
        title: 'Hapus Pengumuman?',
        message: 'Akan dihapus permanen.',
        onConfirm: () => {
          store.remove('pengumuman', b.dataset.id);
          toast.success('Dihapus');
          refreshPeng();
        }
      });
    }));
  }

  function openPengModal() {
    if (!hasRole('admin')) {
      toast.error('Akses Ditolak', 'Hanya administrator yang diizinkan membuat pengumuman.');
      return;
    }
    const body = `
      <form id="peng-form">
        <div class="form-group">
          <label class="form-label">Judul <span class="required">*</span></label>
          <input class="form-control" name="judul" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Kategori</label>
            <select class="form-control" name="kategori">
              <option value="umum">Umum</option>
              <option value="akademik">Akademik</option>
              <option value="kemahasiswaan">Kemahasiswaan</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Sematkan?</label>
            <select class="form-control" name="is_pinned">
              <option value="false">Tidak</option>
              <option value="true">Ya</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Konten <span class="required">*</span></label>
          <textarea class="form-control" name="konten" rows="6" required></textarea>
        </div>
      </form>
    `;

    openModal({
      title: 'Buat Pengumuman',
      body,
      size: 'lg',
      footer: `<button class="btn btn-secondary" id="peng-cancel">Batal</button><button class="btn btn-primary" id="peng-save">Publish</button>`
    });

    document.getElementById('peng-cancel').addEventListener('click', closeModal);
    document.getElementById('peng-save').addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak', 'Hanya administrator yang diizinkan mempublikasikan pengumuman.');
        return;
      }
      const rawData = Object.fromEntries(new FormData(document.getElementById('peng-form')));
      const schema = {
        judul: { type: 'string', required: true, maxLength: 150, label: 'Judul Warta', noInjection: true },
        kategori: { type: 'enum', allowed: ['umum', 'akademik', 'kemahasiswaan'], default: 'umum', label: 'Kategori' },
        konten: { type: 'string', required: true, maxLength: 3000, label: 'Isi Konten' },
      };

      const result = validateRecord(schema, rawData);
      if (!result.valid) {
        toast.error('Validasi Gagal', result.errors[0]);
        return;
      }
      const clean = result.data;

      store.create('pengumuman', {
        judul: clean.judul,
        konten: clean.konten,
        kategori: clean.kategori,
        is_pinned: rawData.is_pinned === 'true',
        created_by: getCurrentUser().id,
        created_at: new Date().toISOString()
      });
      closeModal();
      toast.success('Pengumuman dipublish');
      refreshPeng();
    });
  }

  return {
    html: `
      <div class="page-header">
        <div>
          <h1 class="page-title">Pengumuman Kampus</h1>
          <p class="page-subtitle">Pusat informasi & berita akademik resmi</p>
        </div>
        ${hasRole('admin') ? `<button class="btn btn-primary" id="peng-add">${icons.plus} Buat Pengumuman</button>` : ''}
      </div>
      <div id="peng-content">${render()}</div>
    `,
    init() {
      bindPeng();
      document.getElementById('peng-add')?.addEventListener('click', openPengModal);
    }
  };
}

// ==========================================
// 8. PROFIL
// ==========================================
export async function profilPage() {
  const user = getCurrentUser();
  const role = user.role;
  let profileHtml = '';

  const initials = getInitials(user.full_name);
  const bg = avatarColor(user.full_name);

  if (role === 'mahasiswa') {
    const mhs = store.getAll('mahasiswa').find(m => m.user_id === user.id);
    const prodiMap = store.toMap('prodi');
    const prodi = mhs ? prodiMap[mhs.prodi_id] : null;
    const fakultasMap = store.toMap('fakultas');
    const fakultas = prodi ? fakultasMap[prodi.fakultas_id] : null;

    profileHtml = `
      <div class="profil-details">
        <div class="profil-detail-group">
          <h3 class="profil-detail-title">Data Akademik Mahasiswa</h3>
          <div class="profil-field"><span class="profil-field-label">NIM</span><span class="profil-field-value">${mhs?.nim || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Program Studi</span><span class="profil-field-value">${prodi?.nama || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Fakultas</span><span class="profil-field-value">${fakultas?.nama || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Angkatan</span><span class="profil-field-value">${mhs?.angkatan || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Status Akademik</span><span class="profil-field-value" style="text-transform:capitalize;">${mhs?.status || '-'}</span></div>
        </div>
        <div class="profil-detail-group">
          <h3 class="profil-detail-title">Data Pribadi</h3>
          <div class="profil-field"><span class="profil-field-label">Jenis Kelamin</span><span class="profil-field-value">${mhs?.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Tempat, Tgl Lahir</span><span class="profil-field-value">${mhs?.tempat_lahir || '-'}, ${formatDate(mhs?.tanggal_lahir)}</span></div>
          <div class="profil-field"><span class="profil-field-label">Email Kampus</span><span class="profil-field-value">${user.email}</span></div>
          <div class="profil-field"><span class="profil-field-label">Nomor Telepon</span><span class="profil-field-value">${mhs?.no_hp || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Alamat Tinggal</span><span class="profil-field-value">${mhs?.alamat || '-'}</span></div>
        </div>
      </div>
    `;
  } else if (role === 'dosen') {
    const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
    const prodiMap = store.toMap('prodi');
    const prodi = dsn ? prodiMap[dsn.prodi_id] : null;

    profileHtml = `
      <div class="profil-details">
        <div class="profil-detail-group">
          <h3 class="profil-detail-title">Data Kepegawaian Dosen</h3>
          <div class="profil-field"><span class="profil-field-label">NIDN</span><span class="profil-field-value">${dsn?.nidn || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">NIP</span><span class="profil-field-value">${dsn?.nip || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Program Studi</span><span class="profil-field-value">${prodi?.nama || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Jabatan Fungsional</span><span class="profil-field-value">${dsn?.jabatan_fungsional || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Pendidikan Terakhir</span><span class="profil-field-value">${dsn?.pendidikan_terakhir || '-'}</span></div>
          <div class="profil-field"><span class="profil-field-label">Bidang Keahlian</span><span class="profil-field-value">${dsn?.bidang_keahlian || '-'}</span></div>
        </div>
        <div class="profil-detail-group">
          <h3 class="profil-detail-title">Kontak Resmi</h3>
          <div class="profil-field"><span class="profil-field-label">Email Kampus</span><span class="profil-field-value">${user.email}</span></div>
          <div class="profil-field"><span class="profil-field-label">Nomor HP / WhatsApp</span><span class="profil-field-value">${dsn?.no_hp || '-'}</span></div>
        </div>
      </div>
    `;
  } else {
    profileHtml = `
      <div class="profil-detail-group" style="max-width:540px;">
        <h3 class="profil-detail-title">Informasi Administrator</h3>
        <div class="profil-field"><span class="profil-field-label">Email Resmi</span><span class="profil-field-value">${user.email}</span></div>
        <div class="profil-field"><span class="profil-field-label">Role Akses</span><span class="profil-field-value">Administrator Sistem</span></div>
        <div class="profil-field"><span class="profil-field-label">Status Akses</span><span class="profil-field-value" style="color:var(--success);">Superuser (Full Control)</span></div>
      </div>
    `;
  }

  return {
    html: `
      <div class="profil-header animate-fade-in-up">
        <div class="profil-avatar" style="background: ${bg}">${initials}</div>
        <div class="profil-info">
          <h2>${escapeHtml(user.full_name)}</h2>
          <p style="text-transform: capitalize;">${role} · ${user.email}</p>
        </div>
      </div>
      ${profileHtml}
    `,
    init() {}
  };
}
