// SiKampus — localStorage Data Store with Demo Seed
import { generateId, computeNilaiAkhir, getGrade } from './utils/helpers.js';
import { cleanObject } from './utils/validator.js';

const PREFIX = 'sikampus_';

function key(name) { return PREFIX + name; }

function getAll(entity) {
  try {
    const raw = localStorage.getItem(key(entity));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setAll(entity, data) {
  try {
    localStorage.setItem(key(entity), JSON.stringify(Array.isArray(data) ? data : []));
  } catch (e) {
    console.error(e);
  }
}

function getById(entity, id) {
  if (!id) return null;
  return getAll(entity).find(item => String(item.id) === String(id)) || null;
}

function create(entity, item) {
  const items = getAll(entity);
  const clean = cleanObject(item);
  clean.id = clean.id || generateId();
  items.push(clean);
  setAll(entity, items);
  return clean;
}

function update(entity, id, updates) {
  if (!id || !updates) return null;
  const items = getAll(entity);
  const idx = items.findIndex(i => String(i.id) === String(id));
  if (idx === -1) return null;
  const clean = cleanObject(updates);
  items[idx] = { ...items[idx], ...clean };
  setAll(entity, items);
  return items[idx];
}

function remove(entity, id) {
  if (!id) return;
  const items = getAll(entity).filter(i => String(i.id) !== String(id));
  setAll(entity, items);
}

function removeWhere(entity, predicate) {
  if (typeof predicate !== 'function') return;
  const items = getAll(entity).filter(item => !predicate(item));
  setAll(entity, items);
}

function toMap(entity, field = 'id') {
  const map = {};
  for (const item of getAll(entity)) {
    if (item && item[field] !== undefined) {
      map[item[field]] = item;
    }
  }
  return map;
}

// Public API
export const store = {
  // Generic
  getAll, getById, create, update, remove, removeWhere, toMap,

  // Auth
  getCurrentUser() {
    try {
      const raw = localStorage.getItem(key('current_user'));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed) ? parsed : null;
    } catch {
      return null;
    }
  },
  setCurrentUser(user) {
    try {
      localStorage.setItem(key('current_user'), JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
  },
  clearCurrentUser() {
    try {
      localStorage.removeItem(key('current_user'));
    } catch (e) {
      console.error(e);
    }
  },
  login(email, password) {
    const users = getAll('users');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...safeUser } = user;
      this.setCurrentUser(safeUser);
      return safeUser;
    }
    return null;
  },

  // Convenience
  getActiveSemester() {
    return getAll('semester').find(s => Boolean(s.is_active)) || null;
  },

  isSeeded() {
    return localStorage.getItem(key('seeded')) === 'true';
  },

  markSeeded() {
    localStorage.setItem(key('seeded'), 'true');
  }
};

// ========================================
// SEED DATA
// ========================================
export function seedDemoData() {
  if (store.isSeeded()) return;

  // Fakultas
  const fakultas = [
    { id: 'fak-1', kode: 'FT', nama: 'Fakultas Teknik' },
    { id: 'fak-2', kode: 'FEB', nama: 'Fakultas Ekonomi & Bisnis' },
  ];
  setAll('fakultas', fakultas);

  // Prodi
  const prodi = [
    { id: 'prodi-1', kode: 'TI', nama: 'Teknik Informatika', jenjang: 'S1', fakultas_id: 'fak-1' },
    { id: 'prodi-2', kode: 'SI', nama: 'Sistem Informasi', jenjang: 'S1', fakultas_id: 'fak-1' },
    { id: 'prodi-3', kode: 'MJ', nama: 'Manajemen', jenjang: 'S1', fakultas_id: 'fak-2' },
    { id: 'prodi-4', kode: 'AK', nama: 'Akuntansi', jenjang: 'S1', fakultas_id: 'fak-2' },
  ];
  setAll('prodi', prodi);

  // Semester
  const semester = [
    { id: 'sem-1', kode: '2023/2024-2', nama: 'Genap 2023/2024', tanggal_mulai: '2024-02-01', tanggal_selesai: '2024-07-31', is_active: false },
    { id: 'sem-2', kode: '2024/2025-1', nama: 'Ganjil 2024/2025', tanggal_mulai: '2024-09-01', tanggal_selesai: '2025-01-31', is_active: true },
    { id: 'sem-3', kode: '2024/2025-2', nama: 'Genap 2024/2025', tanggal_mulai: '2025-02-01', tanggal_selesai: '2025-07-31', is_active: false },
  ];
  setAll('semester', semester);

  // Users + Dosen
  const dosenData = [
    { name: 'Dr. Budi Santoso, M.Kom.', nidn: '0301018001', prodi_id: 'prodi-1', jabatan: 'Lektor Kepala', pendidikan: 'S3', keahlian: 'Kecerdasan Buatan', jk: 'L' },
    { name: 'Dr. Siti Aminah, M.T.', nidn: '0415028502', prodi_id: 'prodi-1', jabatan: 'Lektor', pendidikan: 'S3', keahlian: 'Jaringan Komputer', jk: 'P' },
    { name: 'Rudi Hermawan, M.Kom.', nidn: '0522039003', prodi_id: 'prodi-2', jabatan: 'Asisten Ahli', pendidikan: 'S2', keahlian: 'Basis Data', jk: 'L' },
    { name: 'Dr. Dewi Lestari, M.Si.', nidn: '0610027804', prodi_id: 'prodi-2', jabatan: 'Lektor Kepala', pendidikan: 'S3', keahlian: 'Sistem Informasi', jk: 'P' },
    { name: 'Prof. Ahmad Fauzi, Ph.D.', nidn: '0708017205', prodi_id: 'prodi-3', jabatan: 'Guru Besar', pendidikan: 'S3', keahlian: 'Manajemen Strategis', jk: 'L' },
    { name: 'Rina Wulandari, M.M.', nidn: '0814038806', prodi_id: 'prodi-3', jabatan: 'Asisten Ahli', pendidikan: 'S2', keahlian: 'Pemasaran Digital', jk: 'P' },
    { name: 'Dr. Hendra Wijaya, M.Ak.', nidn: '0921028107', prodi_id: 'prodi-4', jabatan: 'Lektor', pendidikan: 'S3', keahlian: 'Akuntansi Keuangan', jk: 'L' },
    { name: 'Fitri Handayani, M.Ak.', nidn: '1003039208', prodi_id: 'prodi-4', jabatan: 'Asisten Ahli', pendidikan: 'S2', keahlian: 'Audit & Perpajakan', jk: 'P' },
  ];

  const users = [];
  const dosen = [];

  // Admin user
  users.push({
    id: 'user-admin',
    email: 'admin@sikampus.ac.id',
    password: 'admin123',
    role: 'admin',
    full_name: 'Administrator Sistem',
    created_at: '2024-01-01T00:00:00Z'
  });

  dosenData.forEach((d, i) => {
    const userId = `user-dosen-${i + 1}`;
    const dosenId = `dosen-${i + 1}`;
    users.push({
      id: userId,
      email: `dosen${i + 1}@sikampus.ac.id`,
      password: 'dosen123',
      role: 'dosen',
      full_name: d.name,
      created_at: '2024-01-01T00:00:00Z'
    });
    dosen.push({
      id: dosenId,
      user_id: userId,
      nidn: d.nidn,
      nip: `19${80 + i}0${i + 1}01200${i}03100${i + 1}`,
      prodi_id: d.prodi_id,
      jabatan_fungsional: d.jabatan,
      jenis_kelamin: d.jk,
      pendidikan_terakhir: d.pendidikan,
      bidang_keahlian: d.keahlian,
      no_hp: `08${1200000000 + i * 11111111}`
    });
  });

  // Mahasiswa
  const mhsNames = [
    { name: 'Andi Pratama', jk: 'L' }, { name: 'Bella Safitri', jk: 'P' },
    { name: 'Cahyo Wibowo', jk: 'L' }, { name: 'Dina Maharani', jk: 'P' },
    { name: 'Eko Saputra', jk: 'L' }, { name: 'Farah Azzahra', jk: 'P' },
    { name: 'Gilang Ramadhan', jk: 'L' }, { name: 'Hana Puspita', jk: 'P' },
    { name: 'Irfan Hakim', jk: 'L' }, { name: 'Jasmine Putri', jk: 'P' },
    { name: 'Kevin Anggara', jk: 'L' }, { name: 'Lilis Suryani', jk: 'P' },
    { name: 'Muhammad Rizki', jk: 'L' }, { name: 'Nadia Permata', jk: 'P' },
    { name: 'Oscar Firmansyah', jk: 'L' }, { name: 'Putri Rahayu', jk: 'P' },
    { name: 'Qori Akbar', jk: 'L' }, { name: 'Rani Widya', jk: 'P' },
    { name: 'Surya Dharma', jk: 'L' }, { name: 'Tiara Kusuma', jk: 'P' },
  ];

  const mahasiswa = [];
  const prodiIds = ['prodi-1', 'prodi-2', 'prodi-3', 'prodi-4'];
  const angkatans = [2022, 2023, 2024];

  mhsNames.forEach((m, i) => {
    const userId = `user-mhs-${i + 1}`;
    const mhsId = `mhs-${i + 1}`;
    const prodiId = prodiIds[i % 4];
    const angkatan = angkatans[i % 3];
    const prodiKode = prodi.find(p => p.id === prodiId).kode;
    const nim = `${angkatan}${prodiKode}${String(i + 1).padStart(3, '0')}`;

    users.push({
      id: userId,
      email: `${m.name.split(' ')[0].toLowerCase()}@student.sikampus.ac.id`,
      password: 'mhs123',
      role: 'mahasiswa',
      full_name: m.name,
      created_at: `${angkatan}-08-15T00:00:00Z`
    });

    mahasiswa.push({
      id: mhsId,
      user_id: userId,
      nim,
      prodi_id: prodiId,
      angkatan,
      status: i < 18 ? 'aktif' : 'cuti',
      jenis_kelamin: m.jk,
      tempat_lahir: ['Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Semarang'][i % 5],
      tanggal_lahir: `${2000 + (i % 5)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
      alamat: `Jl. Merdeka No. ${i + 10}, ${['Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Semarang'][i % 5]}`,
      no_hp: `08${5100000000 + i * 7777777}`
    });
  });

  setAll('users', users);
  setAll('dosen', dosen);
  setAll('mahasiswa', mahasiswa);

  // Mata Kuliah
  const mataKuliah = [
    { id: 'mk-1', kode: 'TI101', nama: 'Algoritma & Pemrograman', sks: 3, semester_ke: 1, prodi_id: 'prodi-1', jenis: 'wajib' },
    { id: 'mk-2', kode: 'TI201', nama: 'Struktur Data', sks: 3, semester_ke: 3, prodi_id: 'prodi-1', jenis: 'wajib' },
    { id: 'mk-3', kode: 'TI301', nama: 'Basis Data', sks: 4, semester_ke: 3, prodi_id: 'prodi-1', jenis: 'wajib' },
    { id: 'mk-4', kode: 'TI401', nama: 'Kecerdasan Buatan', sks: 3, semester_ke: 5, prodi_id: 'prodi-1', jenis: 'pilihan' },
    { id: 'mk-5', kode: 'SI101', nama: 'Pengantar Sistem Informasi', sks: 3, semester_ke: 1, prodi_id: 'prodi-2', jenis: 'wajib' },
    { id: 'mk-6', kode: 'SI201', nama: 'Analisis & Perancangan SI', sks: 4, semester_ke: 3, prodi_id: 'prodi-2', jenis: 'wajib' },
    { id: 'mk-7', kode: 'SI301', nama: 'Manajemen Proyek TI', sks: 3, semester_ke: 5, prodi_id: 'prodi-2', jenis: 'pilihan' },
    { id: 'mk-8', kode: 'MJ101', nama: 'Pengantar Manajemen', sks: 3, semester_ke: 1, prodi_id: 'prodi-3', jenis: 'wajib' },
    { id: 'mk-9', kode: 'MJ201', nama: 'Manajemen Pemasaran', sks: 3, semester_ke: 3, prodi_id: 'prodi-3', jenis: 'wajib' },
    { id: 'mk-10', kode: 'MJ301', nama: 'Manajemen Strategis', sks: 3, semester_ke: 5, prodi_id: 'prodi-3', jenis: 'wajib' },
    { id: 'mk-11', kode: 'AK101', nama: 'Pengantar Akuntansi', sks: 4, semester_ke: 1, prodi_id: 'prodi-4', jenis: 'wajib' },
    { id: 'mk-12', kode: 'AK201', nama: 'Akuntansi Keuangan', sks: 3, semester_ke: 3, prodi_id: 'prodi-4', jenis: 'wajib' },
  ];
  setAll('mata_kuliah', mataKuliah);

  // Jadwal (active semester)
  const jadwal = [
    { id: 'jdw-1', mata_kuliah_id: 'mk-1', dosen_id: 'dosen-1', semester_id: 'sem-2', kelas: 'A', hari: 'senin', jam_mulai: '08:00', jam_selesai: '10:30', ruangan: 'Lab 301', kapasitas: 35 },
    { id: 'jdw-2', mata_kuliah_id: 'mk-2', dosen_id: 'dosen-1', semester_id: 'sem-2', kelas: 'A', hari: 'rabu', jam_mulai: '08:00', jam_selesai: '10:30', ruangan: 'R. 201', kapasitas: 40 },
    { id: 'jdw-3', mata_kuliah_id: 'mk-3', dosen_id: 'dosen-2', semester_id: 'sem-2', kelas: 'A', hari: 'selasa', jam_mulai: '10:00', jam_selesai: '12:30', ruangan: 'Lab 302', kapasitas: 35 },
    { id: 'jdw-4', mata_kuliah_id: 'mk-4', dosen_id: 'dosen-1', semester_id: 'sem-2', kelas: 'A', hari: 'kamis', jam_mulai: '13:00', jam_selesai: '15:30', ruangan: 'R. 205', kapasitas: 30 },
    { id: 'jdw-5', mata_kuliah_id: 'mk-5', dosen_id: 'dosen-3', semester_id: 'sem-2', kelas: 'A', hari: 'senin', jam_mulai: '13:00', jam_selesai: '15:30', ruangan: 'R. 101', kapasitas: 40 },
    { id: 'jdw-6', mata_kuliah_id: 'mk-6', dosen_id: 'dosen-4', semester_id: 'sem-2', kelas: 'A', hari: 'selasa', jam_mulai: '08:00', jam_selesai: '11:00', ruangan: 'R. 102', kapasitas: 35 },
    { id: 'jdw-7', mata_kuliah_id: 'mk-7', dosen_id: 'dosen-3', semester_id: 'sem-2', kelas: 'A', hari: 'kamis', jam_mulai: '08:00', jam_selesai: '10:30', ruangan: 'R. 103', kapasitas: 30 },
    { id: 'jdw-8', mata_kuliah_id: 'mk-8', dosen_id: 'dosen-5', semester_id: 'sem-2', kelas: 'A', hari: 'rabu', jam_mulai: '10:00', jam_selesai: '12:30', ruangan: 'R. 401', kapasitas: 45 },
    { id: 'jdw-9', mata_kuliah_id: 'mk-9', dosen_id: 'dosen-6', semester_id: 'sem-2', kelas: 'A', hari: 'jumat', jam_mulai: '08:00', jam_selesai: '10:30', ruangan: 'R. 402', kapasitas: 40 },
    { id: 'jdw-10', mata_kuliah_id: 'mk-10', dosen_id: 'dosen-5', semester_id: 'sem-2', kelas: 'A', hari: 'senin', jam_mulai: '10:00', jam_selesai: '12:30', ruangan: 'R. 403', kapasitas: 35 },
    { id: 'jdw-11', mata_kuliah_id: 'mk-11', dosen_id: 'dosen-7', semester_id: 'sem-2', kelas: 'A', hari: 'selasa', jam_mulai: '13:00', jam_selesai: '16:00', ruangan: 'R. 501', kapasitas: 40 },
    { id: 'jdw-12', mata_kuliah_id: 'mk-12', dosen_id: 'dosen-8', semester_id: 'sem-2', kelas: 'A', hari: 'kamis', jam_mulai: '10:00', jam_selesai: '12:30', ruangan: 'R. 502', kapasitas: 35 },
    // Previous semester jadwal
    { id: 'jdw-13', mata_kuliah_id: 'mk-1', dosen_id: 'dosen-1', semester_id: 'sem-1', kelas: 'A', hari: 'senin', jam_mulai: '08:00', jam_selesai: '10:30', ruangan: 'Lab 301', kapasitas: 35 },
    { id: 'jdw-14', mata_kuliah_id: 'mk-5', dosen_id: 'dosen-3', semester_id: 'sem-1', kelas: 'A', hari: 'rabu', jam_mulai: '13:00', jam_selesai: '15:30', ruangan: 'R. 101', kapasitas: 40 },
    { id: 'jdw-15', mata_kuliah_id: 'mk-8', dosen_id: 'dosen-5', semester_id: 'sem-1', kelas: 'A', hari: 'jumat', jam_mulai: '08:00', jam_selesai: '10:30', ruangan: 'R. 401', kapasitas: 45 },
  ];
  setAll('jadwal', jadwal);

  // KRS — enroll some students
  const krs = [];
  // TI students → TI jadwal
  for (let i = 0; i < 5; i++) {
    const mhsId = `mhs-${i * 4 + 1}`; // prodi-1 students
    ['jdw-1', 'jdw-2', 'jdw-3'].forEach(jId => {
      krs.push({ id: generateId(), mahasiswa_id: mhsId, jadwal_id: jId, semester_id: 'sem-2', status: 'disetujui', created_at: '2024-08-20T00:00:00Z' });
    });
  }
  // SI students → SI jadwal
  for (let i = 0; i < 5; i++) {
    const mhsId = `mhs-${i * 4 + 2}`;
    ['jdw-5', 'jdw-6'].forEach(jId => {
      krs.push({ id: generateId(), mahasiswa_id: mhsId, jadwal_id: jId, semester_id: 'sem-2', status: 'disetujui', created_at: '2024-08-20T00:00:00Z' });
    });
  }
  // MJ students → MJ jadwal
  for (let i = 0; i < 5; i++) {
    const mhsId = `mhs-${i * 4 + 3}`;
    ['jdw-8', 'jdw-9'].forEach(jId => {
      krs.push({ id: generateId(), mahasiswa_id: mhsId, jadwal_id: jId, semester_id: 'sem-2', status: 'disetujui', created_at: '2024-08-20T00:00:00Z' });
    });
  }
  // AK students → AK jadwal
  for (let i = 0; i < 5; i++) {
    const mhsId = `mhs-${i * 4 + 4}`;
    ['jdw-11', 'jdw-12'].forEach(jId => {
      krs.push({ id: generateId(), mahasiswa_id: mhsId, jadwal_id: jId, semester_id: 'sem-2', status: 'disetujui', created_at: '2024-08-20T00:00:00Z' });
    });
  }
  setAll('krs', krs);

  // Nilai (some from prev semester)
  const nilai = [];
  for (let i = 0; i < 5; i++) {
    const mhsId = `mhs-${i * 4 + 1}`;
    const scores = [[85, 78, 90], [72, 80, 75]];
    ['jdw-13'].forEach((jId, j) => {
      const s = scores[j] || scores[0];
      const na = computeNilaiAkhir(s[0], s[1], s[2]);
      const grade = getGrade(na);
      nilai.push({ id: generateId(), mahasiswa_id: mhsId, jadwal_id: jId, tugas: s[0], uts: s[1], uas: s[2], nilai_akhir: Math.round(na * 100) / 100, huruf: grade.huruf, bobot: grade.bobot });
    });
  }
  setAll('nilai', nilai);

  // Presensi (partial)
  const presensi = [];
  for (let i = 0; i < 5; i++) {
    const mhsId = `mhs-${i * 4 + 1}`;
    for (let p = 1; p <= 8; p++) {
      const statuses = ['hadir', 'hadir', 'hadir', 'izin', 'hadir', 'sakit', 'hadir', 'hadir'];
      presensi.push({
        id: generateId(),
        jadwal_id: 'jdw-1',
        mahasiswa_id: mhsId,
        pertemuan_ke: p,
        tanggal: `2024-09-${String(p * 7).padStart(2, '0')}`,
        status: statuses[(i + p) % statuses.length]
      });
    }
  }
  setAll('presensi', presensi);

  // Pengumuman
  const pengumuman = [
    {
      id: 'peng-1',
      judul: 'Pendaftaran KRS Semester Ganjil 2024/2025',
      konten: 'Kepada seluruh mahasiswa, pendaftaran KRS untuk semester Ganjil 2024/2025 telah dibuka. Silakan mengisi KRS melalui sistem SiKampus paling lambat tanggal 30 September 2024.\n\nPastikan berkonsultasi dengan dosen pembimbing akademik sebelum mengambil mata kuliah.\n\nBatas maksimal SKS:\n- IPK ≥ 3.00: 24 SKS\n- IPK 2.50-2.99: 21 SKS\n- IPK < 2.50: 18 SKS',
      kategori: 'akademik',
      is_pinned: true,
      created_by: 'user-admin',
      created_at: '2024-08-15T08:00:00Z'
    },
    {
      id: 'peng-2',
      judul: 'UTS Semester Ganjil 2024/2025',
      konten: 'Ujian Tengah Semester (UTS) akan dilaksanakan pada tanggal 21-31 Oktober 2024. Jadwal lengkap dapat dilihat di menu Jadwal.\n\nMahasiswa wajib membawa Kartu Ujian dan KTM saat ujian.',
      kategori: 'akademik',
      is_pinned: false,
      created_by: 'user-admin',
      created_at: '2024-10-01T08:00:00Z'
    },
    {
      id: 'peng-3',
      judul: 'Workshop AI & Machine Learning',
      konten: 'Fakultas Teknik mengadakan Workshop AI & Machine Learning pada:\n\nTanggal: 15 November 2024\nWaktu: 09:00-16:00 WIB\nTempat: Aula Kampus\n\nPembicara: Prof. Ahmad Fauzi, Ph.D.\n\nPendaftaran gratis untuk mahasiswa aktif. Kuota terbatas 100 peserta.',
      kategori: 'kemahasiswaan',
      is_pinned: false,
      created_by: 'user-admin',
      created_at: '2024-10-10T10:00:00Z'
    },
  ];
  setAll('pengumuman', pengumuman);

  store.markSeeded();
  console.log('[SiKampus] Demo data seeded successfully');
}
