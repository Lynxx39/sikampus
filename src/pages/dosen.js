// SiKampus — Dosen Management Page
import { store } from '../store.js';
import { icons } from '../components/icons.js';
import { openModal, closeModal, confirmDialog } from '../components/modal.js';
import { toast } from '../components/toast.js';
import { getCurrentUser, hasRole } from '../auth.js';
import { getInitials, avatarColor, escapeHtml, debounce } from '../utils/helpers.js';
import { validateRecord } from '../utils/validator.js';

let filters = { search: '', prodi: '', page: 1 };
const PER_PAGE = 10;

function getFiltered() {
  let data = store.getAll('dosen');
  const prodiMap = store.toMap('prodi');
  const userMap = store.toMap('users');

  if (filters.search) {
    const q = filters.search.toLowerCase().trim();
    data = data.filter(d => {
      const user = userMap[d.user_id];
      return (d.nidn || '').toLowerCase().includes(q) || (user?.full_name || '').toLowerCase().includes(q);
    });
  }
  if (filters.prodi) data = data.filter(d => d.prodi_id === filters.prodi);

  const total = data.length;
  const totalPages = Math.ceil(total / PER_PAGE) || 1;
  const page = Math.min(filters.page, totalPages);
  const items = data.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return { items, total, totalPages, page, prodiMap, userMap };
}

function renderTable() {
  const { items, total, totalPages, page, prodiMap, userMap } = getFiltered();
  const prodi = store.getAll('prodi');

  let rows = items.map(d => {
    const user = userMap[d.user_id];
    const name = user?.full_name || '-';
    const p = prodiMap[d.prodi_id];
    const initials = getInitials(name);
    const bg = avatarColor(name);

    return `
      <tr>
        <td>
          <div class="flex items-center gap-3">
            <div class="avatar" style="background: ${bg}">${initials}</div>
            <div>
              <div style="font-weight: 600;">${escapeHtml(name)}</div>
              <div class="text-secondary" style="font-size: 12px;">NIDN: ${d.nidn}</div>
            </div>
          </div>
        </td>
        <td>${escapeHtml(p?.nama || '-')}</td>
        <td>${escapeHtml(d.jabatan_fungsional || '-')}</td>
        <td>${escapeHtml(d.pendidikan_terakhir || '-')}</td>
        <td>${escapeHtml(d.bidang_keahlian || '-')}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn-ghost btn-icon btn-sm" data-action="edit" data-id="${d.id}" title="Edit">${icons.edit}</button>
            <button class="btn btn-ghost btn-icon btn-sm" data-action="delete" data-id="${d.id}" title="Hapus">${icons.trash}</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  if (!rows) rows = `<tr><td colspan="6"><div class="empty-state"><div class="empty-state-icon">${icons.briefcase}</div><div class="empty-state-title">Tidak ada data</div></div></td></tr>`;

  let paginationHtml = '';
  if (totalPages > 1) {
    let pages = '';
    for (let i = 1; i <= totalPages; i++) pages += `<button class="pagination-btn ${i === page ? 'active' : ''}" data-page="${i}">${i}</button>`;
    paginationHtml = `<div class="table-pagination"><span>${((page-1)*PER_PAGE)+1}-${Math.min(page*PER_PAGE, total)} dari ${total}</span><div class="pagination-pages"><button class="pagination-btn" data-page="${Math.max(1,page-1)}" ${page===1?'disabled':''}>${icons.chevronLeft}</button>${pages}<button class="pagination-btn" data-page="${Math.min(totalPages,page+1)}" ${page===totalPages?'disabled':''}>${icons.chevronRight}</button></div></div>`;
  }

  return `
    <div class="table-container">
      <div class="table-toolbar">
        <div class="table-search">${icons.search}<input type="text" id="dsn-search" placeholder="Cari NIDN atau nama..." value="${filters.search}" /></div>
        <div class="table-filters">
          <select class="select-filter" id="dsn-filter-prodi">
            <option value="">Semua Prodi</option>
            ${prodi.map(p => `<option value="${p.id}" ${filters.prodi===p.id?'selected':''}>${escapeHtml(p.nama)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Dosen</th><th>Prodi</th><th>Jabatan</th><th>Pendidikan</th><th>Keahlian</th><th style="width:100px;">Aksi</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      ${paginationHtml}
    </div>
  `;
}

function openFormModal(dosenId = null) {
  const prodi = store.getAll('prodi');
  const existing = dosenId ? store.getById('dosen', dosenId) : null;
  const existingUser = existing ? store.getAll('users').find(u => u.id === existing.user_id) : null;
  const isEdit = !!existing;

  const body = `
    <form id="dsn-form">
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama Lengkap <span class="required">*</span></label><input class="form-control" name="full_name" value="${escapeHtml(existingUser?.full_name||'')}" required /></div>
        <div class="form-group"><label class="form-label">NIDN <span class="required">*</span></label><input class="form-control" name="nidn" value="${escapeHtml(existing?.nidn||'')}" required /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">NIP</label><input class="form-control" name="nip" value="${escapeHtml(existing?.nip||'')}" /></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-control" name="email" type="email" value="${escapeHtml(existingUser?.email||'')}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Program Studi <span class="required">*</span></label><select class="form-control" name="prodi_id" required><option value="">Pilih</option>${prodi.map(p=>`<option value="${p.id}" ${existing?.prodi_id===p.id?'selected':''}>${escapeHtml(p.nama)}</option>`).join('')}</select></div>
        <div class="form-group"><label class="form-label">Jabatan Fungsional</label><input class="form-control" name="jabatan_fungsional" value="${escapeHtml(existing?.jabatan_fungsional||'')}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Jenis Kelamin</label><select class="form-control" name="jenis_kelamin"><option value="L" ${existing?.jenis_kelamin==='L'?'selected':''}>Laki-laki</option><option value="P" ${existing?.jenis_kelamin==='P'?'selected':''}>Perempuan</option></select></div>
        <div class="form-group"><label class="form-label">Pendidikan Terakhir</label><input class="form-control" name="pendidikan_terakhir" value="${escapeHtml(existing?.pendidikan_terakhir||'')}" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Bidang Keahlian</label><input class="form-control" name="bidang_keahlian" value="${escapeHtml(existing?.bidang_keahlian||'')}" /></div>
        <div class="form-group"><label class="form-label">No. HP</label><input class="form-control" name="no_hp" value="${escapeHtml(existing?.no_hp||'')}" /></div>
      </div>
    </form>
  `;

  openModal({
    title: isEdit ? 'Edit Dosen' : 'Tambah Dosen', body, size: 'lg',
    footer: `<button class="btn btn-secondary" id="dsn-cancel">Batal</button><button class="btn btn-primary" id="dsn-save">${isEdit?'Simpan':'Tambah'}</button>`
  });

  document.getElementById('dsn-cancel').addEventListener('click', closeModal);
  document.getElementById('dsn-save').addEventListener('click', () => {
    const fd = new FormData(document.getElementById('dsn-form'));
    const rawData = Object.fromEntries(fd);

    const schema = {
      full_name: { type: 'string', required: true, maxLength: 100, label: 'Nama Lengkap', noInjection: true },
      nidn: { type: 'string', required: true, maxLength: 25, identifier: true, label: 'NIDN', noInjection: true },
      nip: { type: 'string', maxLength: 30, identifier: true, label: 'NIP', noInjection: true },
      email: { type: 'email', label: 'Email' },
      prodi_id: { type: 'string', required: true, maxLength: 50, label: 'Program Studi' },
      jabatan_fungsional: { type: 'string', maxLength: 50, label: 'Jabatan Fungsional', noInjection: true },
      jenis_kelamin: { type: 'enum', allowed: ['L', 'P'], default: 'L', label: 'Jenis Kelamin' },
      pendidikan_terakhir: { type: 'string', maxLength: 20, label: 'Pendidikan Terakhir', noInjection: true },
      bidang_keahlian: { type: 'string', maxLength: 100, label: 'Bidang Keahlian', noInjection: true },
      no_hp: { type: 'string', maxLength: 20, label: 'No. HP', noInjection: true },
    };

    const result = validateRecord(schema, rawData);
    if (!result.valid) {
      toast.error('Validasi Gagal', result.errors[0]);
      return;
    }
    const clean = result.data;

    // Check duplicate NIDN
    const existingDsn = store.getAll('dosen');
    const duplicateNidn = existingDsn.find(d => d.nidn.toLowerCase() === clean.nidn.toLowerCase() && d.id !== dosenId);
    if (duplicateNidn) {
      toast.error('NIDN Duplikat', `NIDN '${clean.nidn}' sudah digunakan oleh dosen lain.`);
      return;
    }

    if (isEdit) {
      store.update('dosen', dosenId, {
        nidn: clean.nidn, nip: clean.nip, prodi_id: clean.prodi_id,
        jabatan_fungsional: clean.jabatan_fungsional, jenis_kelamin: clean.jenis_kelamin,
        pendidikan_terakhir: clean.pendidikan_terakhir, bidang_keahlian: clean.bidang_keahlian,
        no_hp: clean.no_hp
      });
      if (existingUser) store.update('users', existingUser.id, { full_name: clean.full_name, email: clean.email || existingUser.email });
      toast.success('Berhasil', 'Data dosen berhasil diperbarui.');
    } else {
      const userId = 'user-' + Date.now();
      store.create('users', {
        id: userId, email: clean.email || `${clean.nidn.toLowerCase()}@sikampus.ac.id`,
        password: 'dosen123', role: 'dosen', full_name: clean.full_name,
        created_at: new Date().toISOString()
      });
      store.create('dosen', {
        user_id: userId, nidn: clean.nidn, nip: clean.nip,
        prodi_id: clean.prodi_id, jabatan_fungsional: clean.jabatan_fungsional,
        jenis_kelamin: clean.jenis_kelamin, pendidikan_terakhir: clean.pendidikan_terakhir,
        bidang_keahlian: clean.bidang_keahlian, no_hp: clean.no_hp
      });
      toast.success('Berhasil', 'Dosen baru berhasil ditambahkan.');
    }
    closeModal();
    refresh();
  });
}

function refresh() {
  const el = document.getElementById('dsn-content');
  if (el) { el.innerHTML = renderTable(); bindEvents(); }
}

function bindEvents() {
  document.getElementById('dsn-search')?.addEventListener('input', debounce(e => { filters.search = e.target.value; filters.page = 1; refresh(); }));
  document.getElementById('dsn-filter-prodi')?.addEventListener('change', e => { filters.prodi = e.target.value; filters.page = 1; refresh(); });
  document.querySelectorAll('[data-action="edit"]').forEach(b => b.addEventListener('click', () => openFormModal(b.dataset.id)));
  document.querySelectorAll('[data-action="delete"]').forEach(b => b.addEventListener('click', () => {
    if (!hasRole('admin')) {
      toast.error('Akses Ditolak', 'Hanya administrator yang diizinkan menghapus data dosen.');
      return;
    }
    const dsn = store.getById('dosen', b.dataset.id);
    const currentUser = getCurrentUser();
    if (dsn?.user_id && dsn.user_id === currentUser?.id) {
      toast.error('Operasi Ditolak', 'Anda tidak dapat menghapus akun Anda sendiri.');
      return;
    }
    const user = dsn ? store.getAll('users').find(u => u.id === dsn.user_id) : null;
    confirmDialog({
      title: 'Hapus Dosen?',
      message: `Data "${user?.full_name||''}" akan dihapus. Jadwal yang diampu dosen ini akan dialihkan ke status belum ditentukan.`,
      onConfirm: () => {
        const dsnId = b.dataset.id;
        store.remove('dosen', dsnId);
        if (dsn?.user_id) store.remove('users', dsn.user_id);
        const taughtSchedules = store.getAll('jadwal').filter(j => j.dosen_id === dsnId);
        taughtSchedules.forEach(j => store.update('jadwal', j.id, { dosen_id: null }));
        toast.success('Dihapus', 'Data dosen berhasil dihapus.');
        refresh();
      }
    });
  }));
  document.querySelectorAll('.pagination-btn[data-page]').forEach(b => b.addEventListener('click', () => { filters.page = parseInt(b.dataset.page); refresh(); }));
}

export default async function dosenPage() {
  filters = { search: '', prodi: '', page: 1 };
  return {
    html: `<div class="page-header"><div><h1 class="page-title">Dosen</h1><p class="page-subtitle">Kelola data dosen</p></div><button class="btn btn-primary" id="dsn-add">${icons.plus} Tambah Dosen</button></div><div id="dsn-content">${renderTable()}</div>`,
    init() { bindEvents(); document.getElementById('dsn-add')?.addEventListener('click', () => openFormModal()); }
  };
}
