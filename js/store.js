/* ==========================================================================
   Sistem Keuangan Masjid Modern — Supabase REST Data Store
   ========================================================================== */

(function (global) {
  'use strict';

  const SUPABASE_URL = 'https://jpevtlzmhafckbjjwikv.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_PRsfdyxqDJp3kay83YNCEg_ALPsHfIV';

  const SESSION_KEY = 'skm_session_v2';

  const MONTHS_ID_SHORT = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
  ];

  const MONTHS_ID_FULL = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  const INCOME_CATEGORIES = [
    'Kotak Infak',
    'Sedekah',
    'Pembangunan Masjid',
    'Ramadan',
    'Hari Besar Islam',
    'Zakat & Wakaf',
  ];

  const EXPENSE_CATEGORIES = [
    'Operasional Masjid',
    'Pembangunan Masjid',
    'Sedekah',
    'Hari Besar Islam',
    'Ramadan',
    'Kotak Infak',
  ];

  const ALL_CATEGORIES = [
    'Kotak Infak',
    'Sedekah',
    'Pembangunan Masjid',
    'Ramadan',
    'Hari Besar Islam',
    'Operasional Masjid',
    'Zakat & Wakaf',
  ];

  /* ---- Supabase REST Client ---- */
  async function sbRequest(path, options = {}) {
    const headers = Object.assign(
      {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        'Content-Type': 'application/json',
      },
      options.headers || {}
    );

    headers.Authorization = 'Bearer ' + SUPABASE_PUBLISHABLE_KEY;
    

    let response;
    try {
      response = await fetch(SUPABASE_URL + '/rest/v1/' + path, {
        method: options.method || 'GET',
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      });
    } catch (networkErr) {
      throw new Error(
        'Tidak dapat terhubung ke server Supabase (' + SUPABASE_URL + '). Periksa koneksi internet perangkat Anda.'
      );
    }

    const text = await response.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch (_) {
        data = text;
      }
    }

    if (!response.ok) {
      const code = data && data.code ? data.code : '';
      const rawMsg = (data && (data.message || data.error_description || data.hint)) || ('HTTP ' + response.status);
      if (response.status === 404 || code === 'PGRST205' || /Could not find the table/i.test(rawMsg)) {
        throw new Error(
          'Tabel Supabase (pemasukan, pengeluaran, pengurus) belum tersedia. Silakan jalankan file supabase/schema.sql di SQL Editor Supabase Anda.'
        );
      }
      if (response.status === 401 || response.status === 403 || code === '42501') {
        throw new Error(
          'Akses ke Supabase ditolak (RLS/API Key). Pastikan policy di supabase/schema.sql sudah dijalankan.'
        );
      }
      throw new Error('Gagal memproses data Supabase: ' + rawMsg);
    }

    return data;
  }

  /* ---- Formatters ---- */
  function formatCurrency(amount) {
    const num = Math.round(Number(amount) || 0);
    return 'Rp ' + new Intl.NumberFormat('id-ID').format(num);
  }

  function formatSignedCurrency(amount, type) {
    const prefix = type === 'income' ? '+ ' : '- ';
    return prefix + formatCurrency(amount);
  }

  function formatDateShort(isoDate) {
    if (!isoDate) return '-';
    const parts = String(isoDate).split('-');
    if (parts.length !== 3) return isoDate;
    const [y, m, d] = parts;
    const monthName = MONTHS_ID_SHORT[Number(m) - 1] || m;
    return `${String(Number(d)).padStart(2, '0')} ${monthName} ${y}`;
  }

  function formatDateLong(isoDate) {
    if (!isoDate) return '-';
    const parts = String(isoDate).split('-');
    if (parts.length !== 3) return isoDate;
    const [y, m, d] = parts;
    const monthName = MONTHS_ID_FULL[Number(m) - 1] || m;
    return `${Number(d)} ${monthName} ${y}`;
  }

  function normalizePhone(phone) {
    return String(phone || '').replace(/\D/g, '');
  }

  function formatPhoneDisplay(phone) {
    const digits = normalizePhone(phone);
    if (digits.length === 12) {
      return `${digits.slice(0, 4)}-${digits.slice(4, 8)}-${digits.slice(8)}`;
    }
    if (digits.length === 11) {
      return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
    }
    return phone;
  }

  function getInitials(name) {
    const words = String(name || 'KM')
      .replace(/[^a-zA-Z\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 1 || /^[A-Za-z]+$/.test(w));
    if (words.length === 0) return 'KM';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getCurrentMonthISO() {
    return getTodayISO().slice(0, 7);
  }

  /* ---- Session (Browser-local auth state referencing Supabase user) ---- */
  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function saveSession(user) {
    try {
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          id: user.id,
          name: user.name,
          phone: user.phone,
          role: user.role,
          access: user.access,
          loggedInAt: new Date().toISOString(),
        })
      );
    } catch (_) {
      // ignore
    }
  }

  function getActiveUserOrDefault() {
    return (
      getSession() || {
        id: null,
        name: 'Pengurus Masjid',
        phone: '',
        role: 'Bendahara',
        access: 'full',
      }
    );
  }

  function logout() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (_) {
      // ignore
    }
  }

  async function refreshSessionFromServer() {
    const current = getSession();
    if (!current || !current.id) return null;
    try {
      const rows = await sbRequest('pengurus?id=eq.' + encodeURIComponent(current.id) + '&select=*');
      if (Array.isArray(rows) && rows.length > 0) {
        const mapped = mapUserRow(rows[0]);
        saveSession(mapped);
        return mapped;
      }
    } catch (_) {
      // keep cached session if offline temporarily
    }
    return current;
  }

  /* ---- Mappers ---- */
  function mapUserRow(row) {
    return {
      id: row.id,
      name: row.nama,
      phone: row.no_hp,
      role: row.peran,
      access: row.hak_akses,
      password: row.kata_sandi,
      createdAt: row.created_at,
    };
  }

  function mapIncomeRow(row) {
    return {
      id: row.id,
      date: row.tanggal,
      type: 'income',
      category: row.kategori,
      amount: Number(row.nominal) || 0,
      party: row.sumber || '',
      note: row.keterangan || '',
      createdBy: row.dicatat_oleh || '',
      createdAt: row.created_at || '',
    };
  }

  function mapExpenseRow(row) {
    return {
      id: row.id,
      date: row.tanggal,
      type: 'expense',
      category: row.kategori,
      amount: Number(row.nominal) || 0,
      party: row.penerima || '',
      note: row.keterangan || '',
      createdBy: row.dicatat_oleh || '',
      createdAt: row.created_at || '',
    };
  }

  /* ---- Pengurus (Users) CRUD ---- */
  async function getUsers() {
    const rows = await sbRequest('pengurus?select=*&order=created_at.asc');
    return (Array.isArray(rows) ? rows : []).map(mapUserRow);
  }

  async function loginWithCredentials(phone, password) {
    const cleanPhone = normalizePhone(phone);
    const pwd = String(password || '').trim();
    if (!cleanPhone) {
      return { ok: false, message: 'Nomor HP wajib diisi.' };
    }
    if (!pwd) {
      return { ok: false, message: 'Kata sandi wajib diisi.' };
    }

    const users = await getUsers();
    const user = users.find((u) => normalizePhone(u.phone) === cleanPhone);
    if (!user) {
      return { ok: false, message: 'Nomor HP belum terdaftar di tabel pengurus Supabase.' };
    }
    if (pwd !== user.password) {
      return { ok: false, message: 'Kata sandi salah.' };
    }

    saveSession(user);
    return { ok: true, user };
  }

  async function addUser(payload) {
    const cleanPhone = normalizePhone(payload.phone);
    if (!cleanPhone || cleanPhone.length < 9) {
      return { ok: false, message: 'Nomor HP minimal 9 digit angka.' };
    }
    const existing = await getUsers();
    if (existing.some((u) => normalizePhone(u.phone) === cleanPhone)) {
      return { ok: false, message: 'Nomor HP sudah terdaftar untuk pengguna lain.' };
    }

    const role = payload.role === 'Bendahara' ? 'Bendahara' : 'Takmir Masjid';
    const access = payload.access === 'full' ? 'full' : (payload.access === 'readonly' ? 'readonly' : (role === 'Bendahara' ? 'full' : 'readonly'));

    const inserted = await sbRequest('pengurus', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: {
        nama: String(payload.name || '').trim(),
        no_hp: cleanPhone,
        peran: role,
        hak_akses: access,
        kata_sandi: String(payload.password || '123456').trim() || '123456',
      },
    });
    const user = mapUserRow(Array.isArray(inserted) ? inserted[0] : inserted);
    return { ok: true, user };
  }

  async function updateUser(id, patch) {
    const body = {};
    if (patch.name !== undefined) body.nama = String(patch.name).trim();
    if (patch.phone !== undefined) body.no_hp = normalizePhone(patch.phone);
    if (patch.role !== undefined) body.peran = patch.role === 'Bendahara' ? 'Bendahara' : 'Takmir Masjid';
    if (patch.access !== undefined) body.hak_akses = patch.access === 'full' ? 'full' : 'readonly';
    if (patch.password !== undefined) body.kata_sandi = String(patch.password).trim() || '123456';

    const updated = await sbRequest('pengurus?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH',
      headers: { Prefer: 'return=representation' },
      body,
    });
    if (!Array.isArray(updated) || updated.length === 0) {
      return { ok: false, message: 'Pengguna tidak ditemukan.' };
    }
    const mapped = mapUserRow(updated[0]);
    const current = getSession();
    if (current && current.id === mapped.id) {
      saveSession(mapped);
    }
    return { ok: true, user: mapped };
  }

  async function deleteUser(id) {
    const users = await getUsers();
    if (users.length <= 1) {
      return { ok: false, message: 'Minimal harus ada satu pengurus aktif.' };
    }
    const active = getSession();
    if (active && active.id === id) {
      return { ok: false, message: 'Tidak dapat menghapus akun yang sedang login.' };
    }
    await sbRequest('pengurus?id=eq.' + encodeURIComponent(id), {
      method: 'DELETE',
    });
    return { ok: true };
  }

  /* ---- Pemasukan & Pengeluaran CRUD ---- */
  async function getTransactions() {
    const [incRows, expRows] = await Promise.all([
      sbRequest('pemasukan?select=*&order=tanggal.desc,created_at.desc'),
      sbRequest('pengeluaran?select=*&order=tanggal.desc,created_at.desc'),
    ]);

    const combined = []
      .concat((Array.isArray(incRows) ? incRows : []).map(mapIncomeRow))
      .concat((Array.isArray(expRows) ? expRows : []).map(mapExpenseRow));

    return combined.sort((a, b) => {
      if (b.date !== a.date) return String(b.date).localeCompare(String(a.date));
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }

  async function addTransaction(payload) {
    const amount = Math.round(Number(payload.amount) || 0);
    if (amount <= 0) {
      return { ok: false, message: 'Jumlah uang harus lebih dari Rp 0.' };
    }
    const user = getActiveUserOrDefault();
    const isExpense = payload.type === 'expense';
    const table = isExpense ? 'pengeluaran' : 'pemasukan';
    const body = isExpense
      ? {
          tanggal: payload.date || getTodayISO(),
          kategori: String(payload.category || 'Operasional Masjid').trim(),
          nominal: amount,
          penerima: String(payload.party || '').trim(),
          keterangan: String(payload.note || '').trim(),
          dicatat_oleh: user.name,
        }
      : {
          tanggal: payload.date || getTodayISO(),
          kategori: String(payload.category || 'Kotak Infak').trim(),
          nominal: amount,
          sumber: String(payload.party || '').trim(),
          keterangan: String(payload.note || '').trim(),
          dicatat_oleh: user.name,
        };

    const inserted = await sbRequest(table, {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body,
    });
    const row = Array.isArray(inserted) ? inserted[0] : inserted;
    const tx = isExpense ? mapExpenseRow(row) : mapIncomeRow(row);
    const all = await getTransactions();
    return { ok: true, transaction: tx, summary: computeSummary(all) };
  }

  async function updateTransaction(id, origType, patch) {
    const amount = Math.round(Number(patch.amount) || 0);
    if (amount <= 0) {
      return { ok: false, message: 'Jumlah uang harus lebih dari Rp 0.' };
    }
    const nextType = patch.type === 'expense' ? 'expense' : 'income';

    // If type changed between pemasukan <-> pengeluaran, move row across tables
    if (origType && nextType !== origType) {
      const added = await addTransaction({
        date: patch.date,
        type: nextType,
        category: patch.category,
        amount,
        party: patch.party,
        note: patch.note,
      });
      await deleteTransaction(id, origType);
      return added;
    }

    const isExpense = nextType === 'expense';
    const table = isExpense ? 'pengeluaran' : 'pemasukan';
    const body = isExpense
      ? {
          tanggal: patch.date,
          kategori: String(patch.category || '').trim(),
          nominal: amount,
          penerima: String(patch.party || '').trim(),
          keterangan: String(patch.note || '').trim(),
        }
      : {
          tanggal: patch.date,
          kategori: String(patch.category || '').trim(),
          nominal: amount,
          sumber: String(patch.party || '').trim(),
          keterangan: String(patch.note || '').trim(),
        };

    const updated = await sbRequest(table + '?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH',
      headers: { Prefer: 'return=representation' },
      body,
    });
    const row = Array.isArray(updated) ? updated[0] : updated;
    return {
      ok: true,
      transaction: isExpense ? mapExpenseRow(row) : mapIncomeRow(row),
    };
  }

  async function deleteTransaction(id, type) {
    const table = type === 'expense' ? 'pengeluaran' : 'pemasukan';
    await sbRequest(table + '?id=eq.' + encodeURIComponent(id), {
      method: 'DELETE',
    });
    return { ok: true };
  }

  /* ---- Filtering & Aggregations (Pure in-memory over fetched list) ---- */
  function filterTransactions(list, filters = {}) {
    const items = Array.isArray(list) ? list : [];
    const search = String(filters.search || '').trim().toLowerCase();
    return items.filter((tx) => {
      const [y, m] = String(tx.date || '').split('-');
      if (filters.year && filters.year !== 'all' && y !== String(filters.year)) {
        return false;
      }
      if (filters.month && filters.month !== 'all' && m !== String(filters.month).padStart(2, '0')) {
        return false;
      }
      if (filters.category && filters.category !== 'all' && tx.category.toLowerCase() !== filters.category.toLowerCase()) {
        return false;
      }
      if (filters.type && filters.type !== 'all' && tx.type !== filters.type) {
        return false;
      }
      if (search) {
        const hay = `${tx.category} ${tx.note} ${tx.party || ''} ${tx.createdBy || ''}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });
  }

  function computeSummary(list) {
    const items = Array.isArray(list) ? list : [];
    let totalIncome = 0;
    let totalExpense = 0;
    for (const tx of items) {
      if (tx.type === 'income') totalIncome += Number(tx.amount) || 0;
      else totalExpense += Number(tx.amount) || 0;
    }
    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      count: items.length,
    };
  }

  function computeCategoryBreakdown(list, type) {
    const items = Array.isArray(list) ? list : [];
    const map = {};
    let total = 0;
    for (const tx of items) {
      if (tx.type !== type) continue;
      const amt = Number(tx.amount) || 0;
      map[tx.category] = (map[tx.category] || 0) + amt;
      total += amt;
    }
    return Object.entries(map)
      .map(([category, amount]) => ({
        category,
        amount,
        percent: total > 0 ? Math.round((amount / total) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }

  function getAvailableYears(list) {
    const currentYear = String(new Date().getFullYear());
    const years = new Set([currentYear]);
    for (const tx of Array.isArray(list) ? list : []) {
      const y = String(tx.date || '').split('-')[0];
      if (y) years.add(y);
    }
    return Array.from(years).sort((a, b) => b.localeCompare(a));
  }

  function exportCSV(transactions, filename) {
    const header = ['Tanggal', 'Jenis', 'Kategori', 'Keterangan', 'Pihak Terkait', 'Nominal (Rp)', 'Dicatat Oleh'];
    const rows = transactions.map((tx) => [
      tx.date,
      tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
      tx.category,
      tx.note,
      tx.party || '-',
      tx.type === 'income' ? tx.amount : -tx.amount,
      tx.createdBy || '-',
    ]);
    const escapeCell = (val) => {
      const s = String(val ?? '');
      if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
      return s;
    };
    const csv = [header, ...rows].map((r) => r.map(escapeCell).join(',')).join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `laporan-keuangan-masjid-${getTodayISO()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  global.SKMStore = {
    SUPABASE_URL,
    MONTHS_ID_SHORT,
    MONTHS_ID_FULL,
    INCOME_CATEGORIES,
    EXPENSE_CATEGORIES,
    ALL_CATEGORIES,
    formatCurrency,
    formatSignedCurrency,
    formatDateShort,
    formatDateLong,
    normalizePhone,
    formatPhoneDisplay,
    getInitials,
    getTodayISO,
    getCurrentMonthISO,
    getUsers,
    getSession,
    getActiveUserOrDefault,
    refreshSessionFromServer,
    loginWithCredentials,
    logout,
    addUser,
    updateUser,
    deleteUser,
    getTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    filterTransactions,
    computeSummary,
    computeCategoryBreakdown,
    getAvailableYears,
    exportCSV,
  };
})(window);
