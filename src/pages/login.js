// SiKampus — Executive Collegiate Login Portal
import { login } from '../auth.js';
import { navigate } from '../router.js';
import { icons } from '../components/icons.js';
import { sanitizeString, detectInjectionPatterns } from '../utils/validator.js';

let failedAttempts = 0;
let lockoutUntil = 0;

export default async function loginPage() {
  const html = `
    <div class="login-layout">
      <div class="login-card animate-scale-in">
        <!-- University Crest Header -->
        <div class="login-header">
          <div class="login-crest-badge">
            <div class="login-crest-inner">
              ${icons.academicCrest}
            </div>
          </div>
          <div class="login-institution-tag">UNIVERSITAS NUSANTARA</div>
          <h1 class="login-brand-title">SiKampus</h1>
          <p class="login-subtitle">Sistem Informasi Akademik & Manajemen Terpadu</p>
        </div>

        <div id="login-error" class="login-error hidden"></div>

        <!-- Role Quick Switcher (Executive Campus Presets) -->
        <div class="login-role-selector">
          <div class="login-role-label">PILIH PROFIL DEMO CEPAT</div>
          <div class="login-role-grid">
            <button type="button" class="login-role-chip active" data-email="admin@sikampus.ac.id" data-pass="admin123">
              <span class="role-chip-icon">${icons.shieldCheck}</span>
              <div class="role-chip-text">
                <span class="role-chip-name">Administrator</span>
                <span class="role-chip-id">Superuser</span>
              </div>
            </button>
            <button type="button" class="login-role-chip" data-email="dosen1@sikampus.ac.id" data-pass="dosen123">
              <span class="role-chip-icon">${icons.briefcase}</span>
              <div class="role-chip-text">
                <span class="role-chip-name">Dosen</span>
                <span class="role-chip-id">NIDN Aktif</span>
              </div>
            </button>
            <button type="button" class="login-role-chip" data-email="andi@student.sikampus.ac.id" data-pass="mhs123">
              <span class="role-chip-icon">${icons.userGraduate}</span>
              <div class="role-chip-text">
                <span class="role-chip-name">Mahasiswa</span>
                <span class="role-chip-id">NIM Aktif</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Login Form -->
        <form id="login-form" class="login-form">
          <div class="form-group">
            <label class="form-label" for="login-email">Alamat Email / NIM / NIDN</label>
            <div class="input-with-icon">
              <span class="input-icon">${icons.user}</span>
              <input class="form-control" type="email" id="login-email" value="admin@sikampus.ac.id" placeholder="nama@sikampus.ac.id" required autocomplete="username" />
            </div>
          </div>
          <div class="form-group">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-1);">
              <label class="form-label" for="login-password" style="margin-bottom:0;">Kata Sandi</label>
              <a href="javascript:void(0)" class="text-tertiary" style="font-size:11px;" title="Hubungi BAAK jika lupa kata sandi">Lupa sandi?</a>
            </div>
            <div class="input-with-icon">
              <span class="input-icon">${icons.award}</span>
              <input class="form-control" type="password" id="login-password" value="admin123" placeholder="••••••••" required autocomplete="current-password" />
            </div>
          </div>
          <button type="submit" class="btn btn-primary login-btn" id="login-submit">
            Masuk ke Portal Akademik
          </button>
        </form>

        <div class="login-footer-meta">
          <span>Terakreditasi Unggul BAN-PT</span>
          <span style="opacity:0.4;">•</span>
          <span>Keamanan Terenkripsi</span>
        </div>
      </div>
    </div>
  `;

  return {
    html,
    init() {
      const form = document.getElementById('login-form');
      const emailInput = document.getElementById('login-email');
      const passInput = document.getElementById('login-password');
      const errorEl = document.getElementById('login-error');
      const roleChips = document.querySelectorAll('.login-role-chip');

      // Role chip click handler
      roleChips.forEach(chip => {
        chip.addEventListener('click', () => {
          roleChips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          emailInput.value = chip.dataset.email;
          passInput.value = chip.dataset.pass;
          errorEl.classList.add('hidden');
        });
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        errorEl.classList.add('hidden');

        // 1. Rate Limiting / Brute-Force Lockout Defense
        const now = Date.now();
        if (now < lockoutUntil) {
          const remainingSec = Math.ceil((lockoutUntil - now) / 1000);
          errorEl.innerHTML = `${icons.alertCircle} <span>Terlalu banyak percobaan gagal. Akses dikunci selama ${remainingSec} detik.</span>`;
          errorEl.classList.remove('hidden');
          return;
        }

        const email = sanitizeString(emailInput.value, 100);
        const password = passInput.value;

        if (!email || !password) {
          errorEl.innerHTML = `${icons.alertCircle} <span>Email dan kata sandi harus diisi.</span>`;
          errorEl.classList.remove('hidden');
          return;
        }

        // 2. Anti-Injection Gate (SQLi / Script Injection)
        const inj = detectInjectionPatterns(email);
        if (inj.detected) {
          errorEl.innerHTML = `${icons.alertCircle} <span>Karakter atau pola tidak aman terdeteksi (${inj.type}).</span>`;
          errorEl.classList.remove('hidden');
          return;
        }

        const user = login(email, password);
        if (user) {
          failedAttempts = 0;
          lockoutUntil = 0;
          navigate('/dashboard');
        } else {
          failedAttempts++;
          if (failedAttempts >= 5) {
            lockoutUntil = Date.now() + 30000; // 30s lockout
            errorEl.innerHTML = `${icons.alertCircle} <span>Terlalu banyak percobaan gagal. Akses dikunci sementara selama 30 detik.</span>`;
          } else {
            errorEl.innerHTML = `${icons.alertCircle} <span>Kredensial tidak valid. Silakan periksa kembali (${failedAttempts}/5).</span>`;
          }
          errorEl.classList.remove('hidden');
          passInput.value = '';
          passInput.focus();
        }
      });
    }
  };
}
