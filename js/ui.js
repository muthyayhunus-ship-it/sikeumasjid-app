/* ==========================================================================
   Sistem Keuangan Masjid Modern — Shared UI Components & Navigation Shell
   ========================================================================== */

(function (global) {
  'use strict';

  const ICONS = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    income: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7 7 17"/><path d="M17 17H7V7"/></svg>',
    expense: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    report: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16l3-2 3 2 3-2 3 2V8z"/><path d="M14 2v6h6"/><path d="M8 12h8"/><path d="M8 16h5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    publicView: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    login: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>',
    plusCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>',
    minusCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/></svg>',
    trendingUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    trendingDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>',
    arrowForward: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    alertCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15h6"/><path d="M9 11h6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    userAdd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 1.26L18.5 3l.74 3.41L22 9l-1.26 3.09L21 15.5l-3.41.74L15 19l-3.09-1.26L8.5 18l-.74-3.41L5 12l1.26-3.09L6 5.5l3.41-.74Z"/><path d="m9 12 2 2 4-4"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  };

  function icon(name, sizeClass) {
    const cls = sizeClass ? `icon ${sizeClass}` : 'icon';
    return `<span class="${cls}" aria-hidden="true">${ICONS[name] || ''}</span>`;
  }

  function mosqueLogoSvg(sizePx = 24) {
    return `
      <svg width="${sizePx}" height="${sizePx}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M20 7C14.5 11.5 11 16 11 21.5V31H29V21.5C29 16 25.5 11.5 20 7Z" fill="#FFFFFF"></path>
        <path d="M16 31V24.5C16 22.2909 17.7909 20.5 20 20.5C22.2091 20.5 24 22.2909 24 24.5V31H16Z" fill="#00543B"></path>
        <path d="M23.5 4.2C22.2 4.5 21.3 5.7 21.3 7.1C21.3 8.7 22.6 10 24.2 10C25.2 10 26.1 9.5 26.6 8.7C25.9 9 25.1 9 24.4 8.6C23.3 8 22.8 6.6 23.4 5.4C23.6 4.9 23.9 4.5 24.3 4.2C24 4.1 23.8 4.1 23.5 4.2Z" fill="#FCCA66"></path>
      </svg>
    `;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const NAV_ITEMS = [
    { key: 'dashboard', label: 'Dashboard', mobileLabel: 'Beranda', href: 'dashboard.html', icon: 'dashboard' },
    { key: 'pemasukan', label: 'Catat Pemasukan', mobileLabel: 'Masuk', href: 'pemasukan.html', icon: 'income' },
    { key: 'pengeluaran', label: 'Catat Pengeluaran', mobileLabel: 'Keluar', href: 'pengeluaran.html', icon: 'expense' },
    { key: 'laporan', label: 'Laporan Keuangan', mobileLabel: 'Laporan', href: 'laporan.html', icon: 'report' },
    { key: 'pengguna', label: 'Pengelola Pengguna', mobileLabel: 'Pengguna', href: 'pengguna.html', icon: 'users' },
  ];

  function renderAppShell(activeKey) {
    const user = global.SKMStore.getActiveUserOrDefault();
    const initials = global.SKMStore.getInitials(user.name);

    const sidebarTarget = document.getElementById('app-sidebar');
    if (sidebarTarget) {
      const navLinksHtml = NAV_ITEMS.map((item) => {
        const current = item.key === activeKey ? ' aria-current="page"' : '';
        return `
          <a href="${item.href}" class="nav-link"${current}>
            ${icon(item.icon)}
            <span>${item.label}</span>
          </a>
        `;
      }).join('');

      sidebarTarget.innerHTML = `
        <div class="sidebar-top">
          <div class="brand-row sidebar-brand">
            <div class="brand-mark">${mosqueLogoSvg(24)}</div>
            <div style="min-width:0">
              <p class="brand-title">Masjid NUR AHDANIAH</p>
              <p class="brand-subtitle">Keuangan Masjid</p>
            </div>
          </div>
          <nav class="sidebar-nav" aria-label="Menu Utama">
            ${navLinksHtml}
            <div class="nav-divider"></div>
            <a href="transparansi.html" class="nav-link">
              ${icon('publicView')}
              <span>Transparansi Jamaah</span>
            </a>
          </nav>
        </div>
        <div class="sidebar-footer">
          <div class="user-chip">
            <div class="avatar">${escapeHtml(initials)}</div>
            <div style="min-width:0">
              <p class="user-name">${escapeHtml(user.name)}</p>
              <p class="user-role">${escapeHtml(user.role)}</p>
            </div>
          </div>
          <button type="button" id="sidebar-logout-btn" class="logout-btn">
            ${icon('logout', 'icon-sm')}
            <span>Keluar</span>
          </button>
        </div>
      `;
    }

    const mobileHeaderTarget = document.getElementById('app-mobile-header');
    if (mobileHeaderTarget) {
      mobileHeaderTarget.innerHTML = `
        <div class="brand-row">
          <div class="brand-mark">${mosqueLogoSvg(22)}</div>
          <div style="min-width:0">
            <p class="brand-title" style="font-size:15px">Masjid NUR AHDANIAH</p>
            <p class="brand-subtitle">${escapeHtml(user.name)} • ${escapeHtml(user.role)}</p>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <a href="transparansi.html" class="btn--icon" aria-label="Lihat halaman transparansi publik" title="Transparansi Jamaah" style="display:inline-flex;align-items:center;justify-content:center">
            ${icon('publicView')}
          </a>
          <button type="button" id="mobile-logout-btn" class="btn--icon" aria-label="Keluar" title="Keluar">
            ${icon('logout')}
          </button>
        </div>
      `;
    }

    const mobileNavTarget = document.getElementById('app-mobile-nav');
    if (mobileNavTarget) {
      mobileNavTarget.innerHTML = NAV_ITEMS.map((item) => {
        const current = item.key === activeKey ? ' aria-current="page"' : '';
        return `
          <a href="${item.href}" class="mobile-nav-item"${current}>
            ${icon(item.icon)}
            <span>${item.mobileLabel}</span>
          </a>
        `;
      }).join('');
    }

    const handleLogout = () => {
      global.SKMStore.logout();
      window.location.href = 'index.html';
    };

    const sLogout = document.getElementById('sidebar-logout-btn');
    if (sLogout) sLogout.addEventListener('click', handleLogout);
    const mLogout = document.getElementById('mobile-logout-btn');
    if (mLogout) mLogout.addEventListener('click', handleLogout);
  }

  function showToast(message) {
    let existing = document.getElementById('skm-toast');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.id = 'skm-toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = `${icon('checkCircle', 'icon-sm')}<span>${escapeHtml(message)}</span>`;
    document.body.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 3200);
  }

  function populateUserIdentity(elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    const user = global.SKMStore.getActiveUserOrDefault();
    el.textContent = `${user.name} (${user.role})`;
  }

  function hasFullAccess() {
    const user = global.SKMStore.getActiveUserOrDefault();
    return user.access === 'full';
  }

  function showErrorBanner(targetId, message) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.hidden = false;
    el.innerHTML = `
      <div class="banner-body">
        ${icon('alertCircle')}
        <div>
          <p class="banner-title">Koneksi Database Supabase</p>
          <p class="banner-text">${escapeHtml(message)}</p>
        </div>
      </div>
    `;
  }

  async function syncSessionAndShell(activeKey) {
    renderAppShell(activeKey);
    if (global.SKMStore.refreshSessionFromServer) {
      const updated = await global.SKMStore.refreshSessionFromServer();
      if (updated) renderAppShell(activeKey);
    }
  }

  global.SKMUI = {
    icon,
    mosqueLogoSvg,
    escapeHtml,
    renderAppShell,
    syncSessionAndShell,
    showToast,
    showErrorBanner,
    populateUserIdentity,
    hasFullAccess,
  };
})(window);
