// SiKampus — Auth Module
import { store } from './store.js';

export function login(email, password) {
  return store.login(email, password);
}

export function logout() {
  store.clearCurrentUser();
  window.location.hash = '#/login';
}

export function getCurrentUser() {
  const session = store.getCurrentUser();
  if (!session || !session.id) return null;

  // Anti-tampering check: cross-reference with canonical users in store
  const canonical = store.getById('users', session.id);
  if (!canonical) {
    store.clearCurrentUser();
    return null;
  }

  // Always bind the authoritative role and identity from canonical store
  return {
    ...session,
    id: canonical.id,
    role: canonical.role,
    email: canonical.email,
    full_name: canonical.full_name,
  };
}

export function isLoggedIn() {
  return getCurrentUser() !== null;
}

export function getRole() {
  return getCurrentUser()?.role || null;
}

export function hasRole(...roles) {
  return roles.includes(getRole());
}

export function requireAuth() {
  if (!isLoggedIn()) {
    window.location.hash = '#/login';
    return false;
  }
  return true;
}

export function getUserProfile() {
  const user = getCurrentUser();
  if (!user) return null;

  if (user.role === 'mahasiswa') {
    const mhs = store.getAll('mahasiswa').find(m => m.user_id === user.id);
    return { ...user, profile: mhs };
  }
  if (user.role === 'dosen') {
    const dsn = store.getAll('dosen').find(d => d.user_id === user.id);
    return { ...user, profile: dsn };
  }
  return { ...user, profile: null };
}
