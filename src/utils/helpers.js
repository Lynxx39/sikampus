// SiKampus — Helpers & Utilities

export function formatDate(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  });
}

export function formatTime(timeStr) {
  if (!timeStr) return '-';
  return String(timeStr).substring(0, 5);
}

export function getInitials(name) {
  if (!name) return '?';
  return String(name).split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

export function slugify(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Grade calculation
const GRADE_MAP = [
  { min: 85, huruf: 'A', bobot: 4.0 },
  { min: 80, huruf: 'AB', bobot: 3.5 },
  { min: 70, huruf: 'B', bobot: 3.0 },
  { min: 65, huruf: 'BC', bobot: 2.5 },
  { min: 55, huruf: 'C', bobot: 2.0 },
  { min: 40, huruf: 'D', bobot: 1.0 },
  { min: 0, huruf: 'E', bobot: 0.0 },
];

export function computeNilaiAkhir(tugas, uts, uas) {
  // Bobot: Tugas 30%, UTS 30%, UAS 40% (Clamped 0 - 100, anti-NaN)
  const t = Math.max(0, Math.min(100, Number(tugas) || 0));
  const u = Math.max(0, Math.min(100, Number(uts) || 0));
  const s = Math.max(0, Math.min(100, Number(uas) || 0));
  return Math.round(((t * 0.3) + (u * 0.3) + (s * 0.4)) * 10) / 10;
}

export function getGrade(nilaiAkhir) {
  const score = Number(nilaiAkhir) || 0;
  for (const g of GRADE_MAP) {
    if (score >= g.min) return g;
  }
  return GRADE_MAP[GRADE_MAP.length - 1];
}

export function computeIPK(nilaiList, jadwalMap, matkulMap) {
  let totalBobot = 0;
  let totalSKS = 0;

  for (const n of (nilaiList || [])) {
    if (!n.huruf || n.huruf === '') continue;
    const jadwal = jadwalMap[n.jadwal_id];
    if (!jadwal) continue;
    const matkul = matkulMap[jadwal.mata_kuliah_id];
    if (!matkul) continue;
    const sks = Number(matkul.sks) || 0;
    totalBobot += (Number(n.bobot) || 0) * sks;
    totalSKS += sks;
  }

  return totalSKS > 0 ? (totalBobot / totalSKS) : 0;
}

export function getDayName(hari) {
  const days = { senin: 'Senin', selasa: 'Selasa', rabu: 'Rabu', kamis: 'Kamis', jumat: 'Jumat', sabtu: 'Sabtu' };
  return days[hari] || hari;
}

export function getDayOrder(hari) {
  const order = { senin: 1, selasa: 2, rabu: 3, kamis: 4, jumat: 5, sabtu: 6 };
  return order[hari] || 99;
}

export function getTodayName() {
  const days = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
  return days[new Date().getDay()];
}

export function isTimeOverlapping(start1, end1, start2, end2) {
  if (!start1 || !end1 || !start2 || !end2) return false;
  return start1 < end2 && end1 > start2;
}

export function avatarColor(name) {
  const colors = [
    'linear-gradient(135deg, #2563eb, #7c3aed)',
    'linear-gradient(135deg, #0891b2, #2563eb)',
    'linear-gradient(135deg, #7c3aed, #db2777)',
    'linear-gradient(135deg, #16a34a, #0891b2)',
    'linear-gradient(135deg, #ea580c, #dc2626)',
    'linear-gradient(135deg, #0d9488, #2563eb)',
    'linear-gradient(135deg, #7c3aed, #2563eb)',
    'linear-gradient(135deg, #dc2626, #f59e0b)',
  ];
  let hash = 0;
  const str = String(name || '');
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}

// Count-up animation for stat cards
export function animateCountUp(el, target, duration = 800) {
  if (!el) return;
  const start = 0;
  const startTime = performance.now();
  const isFloat = el?.dataset?.float === 'true' || String(target).includes('.');

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = start + (target - start) * eased;
    if (el) {
      el.textContent = isFloat ? current.toFixed(2) : Math.floor(current);
    }
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}
