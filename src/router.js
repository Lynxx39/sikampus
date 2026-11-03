// SiKampus — Hash-based SPA Router with Strict Role Guards
import { isLoggedIn, getRole } from './auth.js';
import { toast } from './components/toast.js';

const routes = {};
let currentRoute = null;
let layoutRenderer = null;

export function registerRoute(path, handler, allowedRoles = null) {
  routes[path] = { handler, allowedRoles };
}

export function registerLayout(fn) {
  layoutRenderer = fn;
}

export function navigate(path) {
  window.location.hash = '#' + path;
}

export function getCurrentRoute() {
  return currentRoute;
}

function getPath() {
  const hash = window.location.hash.slice(1) || '/login';
  return hash.startsWith('/') ? hash : '/' + hash;
}

async function handleRoute() {
  const path = getPath();
  currentRoute = path;

  // 1. Auth guard
  if (path !== '/login' && !isLoggedIn()) {
    navigate('/login');
    return;
  }

  // 2. If already logged in and visiting login, redirect to dashboard
  if (path === '/login' && isLoggedIn()) {
    navigate('/dashboard');
    return;
  }

  const routeConfig = routes[path];
  if (!routeConfig) {
    // 404 — redirect to dashboard or login
    if (isLoggedIn()) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
    return;
  }

  // 3. Strict Role Guard (Anti-Bypass RBAC)
  const userRole = getRole();
  if (routeConfig.allowedRoles && (!userRole || !routeConfig.allowedRoles.includes(userRole))) {
    toast.error('Akses Dibatasi', `Peran '${userRole || 'Tamu'}' tidak memiliki izin mengakses modul ini.`);
    navigate('/dashboard');
    return;
  }

  const app = document.getElementById('app');

  if (path === '/login') {
    // Login has its own layout
    app.innerHTML = '';
    const page = await routeConfig.handler();
    app.innerHTML = page.html;
    if (page.init) page.init();
  } else {
    // App layout with sidebar + topbar
    if (layoutRenderer) {
      layoutRenderer(app, path);
    }
    const contentEl = document.getElementById('page-content');
    if (contentEl) {
      const page = await routeConfig.handler();
      contentEl.innerHTML = page.html;
      if (page.init) page.init();
    }
  }
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  // Initial route
  handleRoute();
}
