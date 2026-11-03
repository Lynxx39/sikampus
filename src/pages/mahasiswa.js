// SiKampus — Mahasiswa Management Page
import { store } from '../store.js';
import { icons } from '../components/icons.js';
import { openModal, closeModal, confirmDialog } from '../components/modal.js';
import { toast } from '../components/toast.js';
import { getCurrentUser, hasRole } from '../auth.js';
import { getInitials, avatarColor, escapeHtml, debounce } from '../utils/helpers.js';
import { validateRecord } from '../utils/validator.js';

let filters = { search: '', prodi: '', angkatan: '', status: '', page: 1 };
const PER_PAGE = 10;

function getFiltered() {
  let data = store.getAll('mahasiswa');
  const prodiMap = store.toMap('prodi');
  const userMap = store.toMap('users');

  if (filters.search) {
    const q = filters.search.toLowerCase().trim();
    data = data.filter(m => {
      const user = userMap[m.user_id];
      return (m.nim || '').toLowerCase().includes(q) || (user?.full_name || '').toLowerCase().includes(q);
    });
  }
  if (filters.prodi) data = data.filter(m => m.prodi_id === filters.prodi);
  if (filters.angkatan) data = data.filter(m => m.angkatan === parseInt(filters.angkatan));
  if (filters.status) data = data.filter(m => m.status === filters.status);

  const total = data.length;
  const totalPages = Math.ceil(total / PER_PAGE) || 1;
  const page = Math.min(filters.page, totalPages);
  const items = data.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return { items, total, totalPages, page, prodiMap, userMap };
}

function renderTable() {
  const { items, total, totalPages, page, prodiMap, userMap } = getFiltered();
  const prodi = store.getAll('prodi');
  const angkatans = [...new Set(store.getAll('mahasiswa').map(m => m.angkatan))].sort();

  let rows = items.map(m => {
    const user = userMap[m.user_id];
    const name = user?.full_name || '-';
    const p = prodiMap[m.prodi_id];
    const initials = getInitials(name);
    const bg = avatarColor(name);
    const statusBadge = {
      aktif: 'badge-success', cuti: 'badge-warning', lulus: 'badge-info', DO: 'badge-danger'
    }[m.status] || 'badge-gray';

    return `
      <tr>
        <td>
          <div class="flex items-center gap-3">
            <div class="avatar" style="background: ${bg}">${initials}</div>
            <div>
              <div style="font-weight: 600;">${escapeHtml(name)}</div>
              <div class="text-secondary" style="font-size: 12px;">${m.nim}</div>
            </div>
          </div>
        </td>
        <td>${escapeHtml(p?.nama || '-')}</td>
        <td>${m.angkatan}</td>
        <td><span class="badge badge-dot ${statusBadge}">${m.status}</span></td>
        <td>${m.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn-ghost btn-icon btn-sm" data-action="edit" data-id="${m.id}" title="Edit">${icons.edit}</button>
            <button class="btn btn-ghost btn-icon btn-sm" data-action="delete" data-id="${m.id}" title="Hapus">${icons.trash}</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  if (!rows) {
    rows = `<tr><td colspan="6"><div class="empty-state"><div class="empty-state-icon">${icons.userGraduate}</div><div class="empty-state-title">Tidak ada data</div><div class="empty-state-desc">Belum ada data mahasiswa yang sesuai filter.</div></div></td></tr>`;
  }

  // Pagination
  let paginationHtml = '';
  if (totalPages > 1) {
    let pages = '';
    for (let i = 1; i <= totalPages; i++) {
      pages += `<button class="pagination-btn ${i === page ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    paginationHtml = `
      <div class="table-pagination">
        <span>Menampilkan ${((page - 1) * PER_PAGE) + 1}-${Math.min(page * PER_PAGE, total)} dari ${total} data</span>
        <div class="pagination-pages">
          <button class="pagination-btn" data-page="${Math.max(1, page - 1)}" ${page === 1 ? 'disabled' : ''}>${icons.chevronLeft}</button>
          ${pages}
          <button class="pagination-btn" data-page="${Math.min(totalPages, page + 1)}" ${page === totalPages ? 'disabled' : ''}>${icons.chevronRight}</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="table-container">
      <div class="table-toolbar">
        <div class="table-search">
          ${icons.search}
          <input type="text" id="mhs-search" placeholder="Cari NIM atau nama..." value="${filters.search}" />
        </div>
        <div class="table-filters">
          <select class="select-filter" id="mhs-filter-prodi">
            <option value="">Semua Prodi</option>
            ${prodi.map(p => `<option value="${p.id}" ${filters.prodi === p.id ? 'selected' : ''}>${escapeHtml(p.nama)}</option>`).join('')}
          </select>
          <select class="select-filter" id="mhs-filter-angkatan">
            <option value="">Semua Angkatan</option>
            ${angkatans.map(a => `<option value="${a}" ${filters.angkatan === String(a) ? 'selected' : ''}>${a}</option>`).join('')}
          </select>
          <select class="select-filter" id="mhs-filter-status">
            <option value="">Semua Status</option>
            <option value="aktif" ${filters.status === 'aktif' ? 'selected' : ''}>Aktif</option>
            <option value="cuti" ${filters.status === 'cuti' ? 'selected' : ''}>Cuti</option>
            <option value="lulus" ${filters.status === 'lulus' ? 'selected' : ''}>Lulus</option>
            <option value="DO" ${filters.status === 'DO' ? 'selected' : ''}>DO</option>
          </select>
        </div>
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Mahasiswa</th>
              <th>Program Studi</th>
              <th>Angkatan</th>
              <th>Status</th>
              <th>Jenis Kelamin</th>
              <th style="width: 100px;">Aksi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      ${paginationHtml}
    </div>
  `;
}

function openFormModal(mhsId = null) {
  const prodi = store.getAll('prodi');
  const existing = mhsId ? store.getById('mahasiswa', mhsId) : null;
  const existingUser = existing ? store.getAll('users').find(u => u.id === existing.user_id) : null;
  const isEdit = !!existing;
  const title = isEdit ? 'Edit Mahasiswa' : 'Tambah Mahasiswa';

  const body = `
    <form id="mhs-form">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Nama Lengkap <span class="required">*</span></label>
          <input class="form-control" name="full_name" value="${escapeHtml(existingUser?.full_name || '')}" required />
        </div>
        <div class="form-group">
          <label class="form-label">NIM <span class="required">*</span></label>
          <input class="form-control" name="nim" value="${escapeHtml(existing?.nim || '')}" required />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-control" name="email" type="email" value="${escapeHtml(existingUser?.email || '')}" />
        </div>
        <div class="form-group">
          <label class="form-label">Program Studi <span class="required">*</span></label>
          <select class="form-control" name="prodi_id" required>
            <option value="">Pilih Prodi</option>
            ${prodi.map(p => `<option value="${p.id}" ${existing?.prodi_id === p.id ? 'selected' : ''}>${escapeHtml(p.nama)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Angkatan</label>
          <input class="form-control" name="angkatan" type="number" min="2015" max="2030" value="${existing?.angkatan || new Date().getFullYear()}" />
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="form-control" name="status">
            ${['aktif', 'cuti', 'lulus', 'DO'].map(s => `<option value="${s}" ${existing?.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Jenis Kelamin</label>
          <select class="form-control" name="jenis_kelamin">
            <option value="L" ${existing?.jenis_kelamin === 'L' ? 'selected' : ''}>Laki-laki</option>
            <option value="P" ${existing?.jenis_kelamin === 'P' ? 'selected' : ''}>Perempuan</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">No. HP</label>
          <input class="form-control" name="no_hp" value="${escapeHtml(existing?.no_hp || '')}" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Tempat Lahir</label>
          <input class="form-control" name="tempat_lahir" value="${escapeHtml(existing?.tempat_lahir || '')}" />
        </div>
        <div class="form-group">
          <label class="form-label">Tanggal Lahir</label>
          <input class="form-control" name="tanggal_lahir" type="date" value="${escapeHtml(existing?.tanggal_lahir || '')}" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Alamat</label>
        <textarea class="form-control" name="alamat" rows="2">${escapeHtml(existing?.alamat || '')}</textarea>
      </div>
    </form>
  `;

  openModal({
    title,
    body,
    size: 'lg',
    footer: `
      <button class="btn btn-secondary" id="mhs-cancel">Batal</button>
      <button class="btn btn-primary" id="mhs-save">${isEdit ? 'Simpan' : 'Tambah'}</button>
    `,
  });

  document.getElementById('mhs-cancel').addEventListener('click', closeModal);
  document.getElementById('mhs-save').addEventListener('click', () => {
    const form = document.getElementById('mhs-form');
    const fd = new FormData(form);
    const rawData = Object.fromEntries(fd);

    const schema = {
      full_name: { type: 'string', required: true, maxLength: 100, label: 'Nama Lengkap', noInjection: true },
      nim: { type: 'string', required: true, maxLength: 20, identifier: true, label: 'NIM', noInjection: true },
      email: { type: 'email', label: 'Email' },
      prodi_id: { type: 'string', required: true, maxLength: 50, label: 'Program Studi' },
      angkatan: { type: 'number', integer: true, min: 2000, max: 2099, default: new Date().getFullYear(), label: 'Angkatan' },
      status: { type: 'enum', allowed: ['aktif', 'cuti', 'lulus', 'DO'], default: 'aktif', label: 'Status' },
      jenis_kelamin: { type: 'enum', allowed: ['L', 'P'], default: 'L', label: 'Jenis Kelamin' },
      no_hp: { type: 'string', maxLength: 20, label: 'No. HP', noInjection: true },
      tempat_lahir: { type: 'string', maxLength: 50, label: 'Tempat Lahir', noInjection: true },
      tanggal_lahir: { type: 'string', maxLength: 15, label: 'Tanggal Lahir' },
      alamat: { type: 'string', maxLength: 255, label: 'Alamat', noInjection: true },
    };

    const result = validateRecord(schema, rawData);
    if (!result.valid) {
      toast.error('Validasi Gagal', result.errors[0]);
      return;
    }
    const clean = result.data;

    // Check duplicate NIM on new entries
    const existingMhs = store.getAll('mahasiswa');
    const duplicateNim = existingMhs.find(m => m.nim.toLowerCase() === clean.nim.toLowerCase() && m.id !== mhsId);
    if (duplicateNim) {
      toast.error('NIM Duplikat', `NIM '${clean.nim}' sudah digunakan oleh mahasiswa lain.`);
      return;
    }

    if (isEdit) {
      store.update('mahasiswa', mhsId, {
        nim: clean.nim, prodi_id: clean.prodi_id, angkatan: clean.angkatan,
        status: clean.status, jenis_kelamin: clean.jenis_kelamin, no_hp: clean.no_hp,
        tempat_lahir: clean.tempat_lahir, tanggal_lahir: clean.tanggal_lahir, alamat: clean.alamat,
      });
      if (existingUser) {
        store.update('users', existingUser.id, { full_name: clean.full_name, email: clean.email || existingUser.email });
      }
      toast.success('Berhasil', 'Data mahasiswa berhasil diperbarui.');
    } else {
      const userId = 'user-' + Date.now();
      store.create('users', {
        id: userId, email: clean.email || `${clean.nim.toLowerCase()}@student.sikampus.ac.id`,
        password: 'mhs123', role: 'mahasiswa', full_name: clean.full_name,
        created_at: new Date().toISOString()
      });
      store.create('mahasiswa', {
        user_id: userId, nim: clean.nim, prodi_id: clean.prodi_id,
        angkatan: clean.angkatan, status: clean.status,
        jenis_kelamin: clean.jenis_kelamin, tempat_lahir: clean.tempat_lahir,
        tanggal_lahir: clean.tanggal_lahir, alamat: clean.alamat, no_hp: clean.no_hp,
      });
      toast.success('Berhasil', 'Mahasiswa baru berhasil ditambahkan.');
    }

    closeModal();
    refresh();
  });
}

function refresh() {
  const content = document.getElementById('mhs-content');
  if (content) {
    content.innerHTML = renderTable();
    bindEvents();
  }
}

function bindEvents() {
  const searchInput = document.getElementById('mhs-search');
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      filters.search = e.target.value;
      filters.page = 1;
      refresh();
    }));
  }

  ['mhs-filter-prodi', 'mhs-filter-angkatan', 'mhs-filter-status'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', (e) => {
        const key = id.replace('mhs-filter-', '');
        filters[key] = e.target.value;
        filters.page = 1;
        refresh();
      });
    }
  });

  // Row actions
  document.querySelectorAll('[data-action="edit"]').forEach(btn => {
    btn.addEventListener('click', () => openFormModal(btn.dataset.id));
  });

  document.querySelectorAll('[data-action="delete"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!hasRole('admin')) {
        toast.error('Akses Ditolak', 'Hanya administrator yang diizinkan menghapus data mahasiswa.');
        return;
      }
      const mhs = store.getById('mahasiswa', btn.dataset.id);
      const currentUser = getCurrentUser();
      if (mhs?.user_id && mhs.user_id === currentUser?.id) {
        toast.error('Operasi Ditolak', 'Anda tidak dapat menghapus akun Anda sendiri.');
        return;
      }
      const user = mhs ? store.getAll('users').find(u => u.id === mhs.user_id) : null;
      confirmDialog({
        title: 'Hapus Mahasiswa?',
        onConfirm: () => {
          const mhsId = btn.dataset.id;
          store.remove('mahasiswa', mhsId);
          if (mhs?.user_id) store.remove('users', mhs.user_id);
          store.removeWhere('krs', k => k.mahasiswa_id === mhsId);
          store.removeWhere('nilai', n => n.mahasiswa_id === mhsId);
          store.removeWhere('presensi', p => p.mahasiswa_id === mhsId);
          toast.success('Dihapus', 'Data mahasiswa beserta riwayat KRS, nilai, dan presensi telah dibersihkan.');
          refresh();
        }
      });
    });
  });

  // Pagination
  document.querySelectorAll('.pagination-btn[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      filters.page = parseInt(btn.dataset.page);
      refresh();
    });
  });
}

export default async function mahasiswaPage() {
  filters = { search: '', prodi: '', angkatan: '', status: '', page: 1 };

  const html = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Mahasiswa</h1>
        <p class="page-subtitle">Kelola data mahasiswa</p>
      </div>
      <button class="btn btn-primary" id="mhs-add">
        ${icons.plus} Tambah Mahasiswa
      </button>
    </div>
    <div id="mhs-content">
      ${renderTable()}
    </div>
  `;

  return {
    html,
    init() {
      bindEvents();
      document.getElementById('mhs-add')?.addEventListener('click', () => openFormModal());
    }
  };
}
