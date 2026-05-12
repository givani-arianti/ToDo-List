const API_URL = 'http://127.0.0.1:8000/api';

// Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
    const landingView = document.getElementById('landing-view');
    const authView = document.getElementById('auth-view');
    const dashboardView = document.getElementById('dashboard-view');
    const mainNav = document.querySelector('.main-nav');
    
    const getStartedBtn = document.getElementById('get-started-btn');
    const navLoginBtn = document.getElementById('nav-login-btn');

    const backToLanding = document.getElementById('back-to-landing');

    const showAuth = () => {
        landingView.style.display = 'none';
        mainNav.style.display = 'none';
        authView.style.display = 'flex';
    };

    const showLanding = () => {
        authView.style.display = 'none';
        landingView.style.display = 'flex';
        mainNav.style.display = 'flex';
    };

    if (getStartedBtn) getStartedBtn.addEventListener('click', showAuth);
    if (navLoginBtn) navLoginBtn.addEventListener('click', showAuth);
    if (backToLanding) backToLanding.addEventListener('click', showLanding);

    // Check Token on Load
    const token = localStorage.getItem('token');
    if (token) {
        landingView.style.display = 'none';
        mainNav.style.display = 'none';
        // dashboard logic will take over
    }
});

// State
let tasks = [];
let currentFilter = 'all'; // all, pending, completed
let activeMainView = 'dashboard'; // dashboard | mytasks
let selectedTaskId = null;

function escapeHtml(str) {
    return String(str)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function normalizeItems(items) {
    if (!Array.isArray(items)) return [];
    return items
        .map((it) => ({
            text: String(it?.text ?? '').trim(),
            done: Boolean(it?.done),
        }))
        .filter((it) => it.text.length > 0);
}

function formatDueDate(dueDate) {
    if (!dueDate) return '';
    const d = new Date(dueDate);
    if (Number.isNaN(d.getTime())) return String(dueDate);
    return d.toLocaleDateString('id-ID');
}

// DOM Elements
const authView = document.getElementById('auth-view');
const dashboardView = document.getElementById('dashboard-view');
const loginSection = document.getElementById('login-section');
const registerSection = document.getElementById('register-section');

// Event Listeners for UI switching
document.getElementById('go-to-register').addEventListener('click', (e) => {
    e.preventDefault();
    showRegister();
});

document.getElementById('go-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    closeRegister();
});

document.getElementById('close-register-modal').addEventListener('click', () => {
    closeRegister();
});

// Tutup modal kalau klik background overlay
document.getElementById('register-modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeRegister();
});

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
    initApp();
});

function showLogin() {
    if (window.location.pathname !== '/login') history.pushState(null, '', '/login');
}

function showRegister() {
    const modal = document.getElementById('register-modal');
    modal.classList.add('show');
    if (window.location.pathname !== '/register') history.pushState(null, '', '/register');
}

function closeRegister() {
    const modal = document.getElementById('register-modal');
    modal.classList.remove('show');
    if (window.location.pathname !== '/login') history.pushState(null, '', '/login');
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

function setActiveNav(view) {
    activeMainView = view;
    const navDashboard = document.getElementById('nav-dashboard');
    const navMyTasks = document.getElementById('nav-mytasks');
    if (navDashboard && navMyTasks) {
        navDashboard.classList.toggle('active', view === 'dashboard');
        navMyTasks.classList.toggle('active', view === 'mytasks');
    }
    const home = document.getElementById('dashboard-home');
    const my = document.getElementById('my-tasks-view');
    if (home && my) {
        home.style.display = view === 'dashboard' ? '' : 'none';
        my.style.display = view === 'mytasks' ? '' : 'none';
    }
}

function ensureViewFromPath() {
    const path = window.location.pathname;
    if (path === '/mytasks') {
        setActiveNav('mytasks');
        sanitizeMyTasksSelection();
        renderMyTasksTitles();
        renderTaskDetail();
    } else {
        setActiveNav('dashboard');
    }
}

/** Di Tugas Saya tidak bisa buka tugas yang sudah selesai */
function sanitizeMyTasksSelection() {
    const sel = tasks.find((t) => t.id === selectedTaskId);
    if (!sel || sel.status) {
        selectedTaskId = null;
    }
}

// App Initialization
function initApp() {
    const token = localStorage.getItem('token');
    const path = window.location.pathname;

    if (token) {
        if (path === '/login' || path === '/register' || path === '/') {
            history.pushState(null, '', '/dashboard');
        }
        showDashboard();
    } else {
        if (path === '/dashboard') {
            history.pushState(null, '', '/login');
        }
        showAuth();
        // Buka register modal langsung kalau URL /register
        if (path === '/register') {
            showRegister();
        }
    }
}

function showAuth() {
    authView.style.display = 'flex';
    dashboardView.style.display = 'none';
}

function showDashboard() {
    authView.style.display = 'none';
    dashboardView.style.display = 'flex';
    
    if (window.location.pathname !== '/dashboard') {
        history.pushState(null, '', '/dashboard');
    }

    ensureViewFromPath();
    
    // Set username from localstorage if available
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.username) {
        document.getElementById('profile-name').textContent = user.username;
        document.getElementById('greeting-text').innerHTML = `Halo, ${user.username}! 👏`;
    }

    fetchTasks();
}

// Auth Handlers
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify({ username }));
            showToast('Login berhasil!');
            showDashboard();
            e.target.reset();
        } else {
            showToast(data.message || 'Login gagal', 'error');
        }
    } catch (error) {
        showToast('Terjadi kesalahan jaringan', 'error');
    }
});

document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;
    const password_confirmation = document.getElementById('reg-password-confirm').value;

    if (password !== password_confirmation) {
        showToast('Password dan konfirmasi password tidak cocok', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ username, password, password_confirmation })
        });
        const data = await response.json();

        if (response.ok) {
            e.target.reset(); // kosongkan input username & password
            if (typeof closeRegister === 'function') closeRegister();  // tutup modal jika ada
            showToast('Registrasi berhasil! Silakan login. 🎉');
        } else {
            // Jika ada error validasi dari Laravel (422)
            if (data.errors) {
                const firstError = Object.values(data.errors)[0][0];
                showToast(firstError, 'error');
            } else {
                showToast(data.message || 'Registrasi gagal', 'error');
            }
        }
    } catch (error) {
        showToast('Terjadi kesalahan jaringan', 'error');
    }
});

document.getElementById('logout-btn').addEventListener('click', async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    try {
        await fetch(`${API_URL}/logout`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
        });
    } catch (e) {
        console.error(e);
    }

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    showAuth();
    showToast('Berhasil logout');
});

// Helper to get auth headers
function getHeaders() {
    return {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    };
}

// Tasks API
async function fetchTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`, { headers: getHeaders() });
        if (response.ok) {
            tasks = await response.json();
            sanitizeMyTasksSelection();
            renderTasks();
            updateStats();
            renderMyTasksTitles();
            renderTaskDetail();
        } else if(response.status === 401) {
            localStorage.removeItem('token');
            showAuth();
        }
    } catch (error) {
        console.error('Error fetching tasks', error);
    }
}

// ================
// My Tasks view
// ================
function renderMyTasksTitles() {
    const wrap = document.getElementById('mytasks-titles');
    if (!wrap) return;

    const activeTasks = Array.isArray(tasks) ? tasks.filter((t) => !t.status) : [];

    wrap.innerHTML = '';
    if (activeTasks.length === 0) {
        if (!Array.isArray(tasks) || tasks.length === 0) {
            wrap.innerHTML = `
                <div class="empty-state">
                    <i class="fa-regular fa-face-smile-wink"></i>
                    <p>Belum ada tugas. Klik "Tambah Tugas" untuk mulai.</p>
                </div>
            `;
        } else {
            wrap.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-mug-hot"></i>
                    <p>Semua tugas sudah selesai. Lihat daftar lengkap (termasuk yang selesai) di <strong>Dashboard</strong>.</p>
                </div>
            `;
        }
        return;
    }

    activeTasks.forEach((t) => {
        const items = Array.isArray(t.items) ? t.items : [];
        const total = items.length;
        const done = items.filter((i) => i && i.done).length;
        const badge = total > 0 ? `${done}/${total} poin` : '0 poin';

        const el = document.createElement('div');
        el.className = `mytasks-title-item ${selectedTaskId === t.id ? 'active' : ''}`;
        el.innerHTML = `
            <div class="mytasks-title-main">
                <div class="mytasks-title-text">${escapeHtml(t.title)}</div>
                <div class="mytasks-badge">${escapeHtml(badge)}${t.due_date ? ` • Deadline: ${escapeHtml(formatDueDate(t.due_date))}` : ''}</div>
            </div>
            <i class="fa-solid fa-chevron-right" style="color: var(--text-gray);"></i>
        `;
        el.addEventListener('click', () => {
            selectedTaskId = t.id;
            renderMyTasksTitles();
            renderTaskDetail();
        });
        wrap.appendChild(el);
    });
}

function renderTaskDetail() {
    const empty = document.getElementById('task-detail-empty');
    const detail = document.getElementById('task-detail');
    if (!empty || !detail) return;

    const task = tasks.find((t) => t.id === selectedTaskId);
    if (!task) {
        empty.style.display = '';
        detail.style.display = 'none';
        return;
    }

    /* Yang sudah selesai tidak ditampilkan di Tugas Saya — hanya di Dashboard */
    if (task.status) {
        selectedTaskId = null;
        empty.style.display = '';
        detail.style.display = 'none';
        return;
    }

    empty.style.display = 'none';
    detail.style.display = '';

    const titleEl = document.getElementById('detail-title');
    const metaEl = document.getElementById('detail-meta');
    if (titleEl) titleEl.textContent = task.title;

    const metaParts = [];
    if (task.due_date) metaParts.push(`Deadline: ${formatDueDate(task.due_date)}`);
    metaParts.push(`Dibuat: ${new Date(task.created_at).toLocaleDateString('id-ID')}`);
    if (metaEl) metaEl.textContent = metaParts.join(' • ');

    const doneCb = document.getElementById('detail-task-done');
    if (doneCb) {
        doneCb.checked = Boolean(task.status);
    }

    const list = document.getElementById('detail-items');
    if (!list) return;
    list.innerHTML = '';

    const items = normalizeItems(task.items);
    if (items.length === 0) {
        list.innerHTML = `
            <div class="empty-state" style="padding: 20px;">
                <i class="fa-regular fa-circle-check"></i>
                <p>Belum ada poin. Tambahkan poin baru di bawah.</p>
            </div>
        `;
        return;
    }

    items.forEach((it, idx) => {
        const row = document.createElement('div');
        row.className = `detail-item ${it.done ? 'done' : ''}`;
        row.innerHTML = `
            <input type="checkbox" ${it.done ? 'checked' : ''} aria-label="Selesai">
            <div class="detail-item-text">${escapeHtml(it.text)}</div>
            <button type="button" class="item-remove-btn" aria-label="Hapus poin">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        row.querySelector('input[type="checkbox"]').addEventListener('change', async (e) => {
            const taskNow = tasks.find((t) => t.id === selectedTaskId);
            if (!taskNow) return;
            const newItems = normalizeItems(taskNow.items);
            if (!newItems[idx]) return;
            newItems[idx].done = Boolean(e.target.checked);
            await saveTaskItems(taskNow.id, newItems);
        });

        row.querySelector('.item-remove-btn').addEventListener('click', async () => {
            const taskNow = tasks.find((t) => t.id === selectedTaskId);
            if (!taskNow) return;
            const newItems = normalizeItems(taskNow.items);
            newItems.splice(idx, 1);
            await saveTaskItems(taskNow.id, newItems);
        });

        list.appendChild(row);
    });
}

async function saveTaskItems(taskId, items) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify({ items }),
        });
        if (response.ok) {
            const updated = await response.json();
            const i = tasks.findIndex((t) => t.id === taskId);
            if (i !== -1) tasks[i] = updated;
            renderTasks();
            updateStats();
            renderMyTasksTitles();
            renderTaskDetail();
        } else {
            showToast('Gagal menyimpan poin', 'error');
        }
    } catch (e) {
        console.error(e);
        showToast('Terjadi kesalahan', 'error');
    }
}

// Render Tasks
function renderTasks() {
    const list = document.getElementById('task-list');
    list.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'pending') return !task.status;
        if (currentFilter === 'completed') return task.status;
        return true;
    });

    if (filteredTasks.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-face-smile-wink"></i>
                <p>Belum ada tugas di kategori ini!</p>
            </div>
        `;
        return;
    }

    filteredTasks.forEach(task => {
        const items = Array.isArray(task.items) ? task.items : [];
        const totalItems = items.length;
        const doneItems = items.filter((i) => i && i.done).length;
        const dueText = task.due_date ? `Deadline: ${formatDueDate(task.due_date)}` : '';
        const pointsText = totalItems > 0 ? `Poin: ${doneItems}/${totalItems}` : '';
        const metaParts = [
            dueText,
            pointsText,
            `Dibuat: ${new Date(task.created_at).toLocaleDateString('id-ID')}`,
        ].filter(Boolean);

        const statusLabel = task.status ? 'Selesai' : 'Belum selesai';
        const statusClass = task.status ? 'done' : 'active';

        const item = document.createElement('div');
        item.className = `task-item ${task.status ? 'completed' : ''}`;
        item.innerHTML = `
            <span class="task-status-pill ${statusClass}" title="Centang selesai hanya di menu Tugas Saya">${escapeHtml(statusLabel)}</span>
            <div class="task-content">
                <p class="task-title">${escapeHtml(task.title)}</p>
                <p class="task-meta">${escapeHtml(metaParts.join(' • '))}</p>
            </div>
            <div class="task-actions">
                <button class="action-btn edit" onclick="openModal(${task.id})"><i class="fa-solid fa-pen"></i></button>
                <button class="action-btn delete" onclick="deleteTask(${task.id})"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        list.appendChild(item);
    });
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const target = e.currentTarget;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        target.classList.add('active');
        currentFilter = target.dataset.filter;
        renderTasks();
    });
});

// Update Stats
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status).length;
    const pending = total - completed;

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-completed').textContent = completed;
    document.getElementById('stat-pending').textContent = pending;
}

// Modal Handlers
const modal = document.getElementById('task-modal');
const taskItemsEl = document.getElementById('task-items');
const addItemBtn = document.getElementById('btn-add-item');

function addItemRow(item = { text: '', done: false }) {
    const row = document.createElement('div');
    row.className = 'task-item-row';
    row.innerHTML = `
        <input type="checkbox" class="subtask-done" ${item.done ? 'checked' : ''} aria-label="Selesai">
        <input type="text" class="subtask-text" placeholder="Contoh: Kumpulkan laporan" value="${escapeHtml(item.text)}">
        <button type="button" class="item-remove-btn" aria-label="Hapus poin">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;
    row.querySelector('.item-remove-btn').addEventListener('click', () => {
        row.remove();
        if (taskItemsEl.querySelectorAll('.task-item-row').length === 0) {
            addItemRow();
        }
    });
    taskItemsEl.appendChild(row);
}

function renderItemRows(items) {
    taskItemsEl.innerHTML = '';
    const normalized = normalizeItems(items);
    if (normalized.length === 0) normalized.push({ text: '', done: false });
    normalized.forEach((it) => addItemRow(it));
}

function collectItemsFromUI() {
    const rows = Array.from(taskItemsEl.querySelectorAll('.task-item-row'));
    const items = rows.map((row) => ({
        text: row.querySelector('.subtask-text')?.value?.trim() ?? '',
        done: Boolean(row.querySelector('.subtask-done')?.checked),
    }));
    return normalizeItems(items);
}

if (addItemBtn) {
    addItemBtn.addEventListener('click', () => addItemRow());
}

document.getElementById('btn-add-task').addEventListener('click', () => {
    document.getElementById('task-id').value = '';
    document.getElementById('task-title').value = '';
    const due = document.getElementById('task-due-date');
    if (due) due.value = '';
    document.getElementById('modal-title').textContent = 'Tambah Tugas Baru 💖';
    if (taskItemsEl) renderItemRows([]);
    modal.classList.add('show');
});

document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        modal.classList.remove('show');
    });
});

window.openModal = (id) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
        document.getElementById('task-id').value = task.id;
        document.getElementById('task-title').value = task.title;
        const due = document.getElementById('task-due-date');
        if (due) due.value = task.due_date ? String(task.due_date).slice(0, 10) : '';
        document.getElementById('modal-title').textContent = 'Edit Tugas ✏️';
        if (taskItemsEl) renderItemRows(task.items);
        modal.classList.add('show');
    }
}

// Form Submit (Add / Edit)
document.getElementById('task-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('task-id').value;
    const title = document.getElementById('task-title').value;
    const due_date = document.getElementById('task-due-date')?.value || null;
    const items = taskItemsEl ? collectItemsFromUI() : [];

    try {
        let response;
        if (id) {
            // Edit
            const task = tasks.find(t => t.id == id);
            response = await fetch(`${API_URL}/tasks/${id}`, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify({ title, status: task.status, due_date, items })
            });
        } else {
            // Add
            response = await fetch(`${API_URL}/tasks`, {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify({ title, due_date, items })
            });
        }

        if (response.ok) {
            modal.classList.remove('show');
            showToast(id ? 'Tugas diperbarui' : 'Tugas ditambahkan');
            fetchTasks();
        } else {
            showToast('Gagal menyimpan tugas', 'error');
        }
    } catch (error) {
        showToast('Terjadi kesalahan', 'error');
    }
});

// Toggle Task Status (tugas selesai hilang dari Tugas Saya, tetap ada di Dashboard)
window.toggleTask = async (id, status) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return false;

    try {
        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify({ status: status })
        });

        if (response.ok) {
            task.status = status;
            renderTasks();
            updateStats();
            if (status && selectedTaskId === id) {
                selectedTaskId = null;
            }
            renderMyTasksTitles();
            renderTaskDetail();
            return true;
        }
    } catch (error) {
        console.error('Error toggling task', error);
        showToast('Gagal mengubah status', 'error');
        fetchTasks();
    }
    return false;
}

// Sidebar navigation
const navDashboardLink = document.getElementById('nav-dashboard-link');
const navMyTasksLink = document.getElementById('nav-mytasks-link');

if (navDashboardLink) {
    navDashboardLink.addEventListener('click', (e) => {
        e.preventDefault();
        history.pushState(null, '', '/dashboard');
        setActiveNav('dashboard');
    });
}
if (navMyTasksLink) {
    navMyTasksLink.addEventListener('click', (e) => {
        e.preventDefault();
        history.pushState(null, '', '/mytasks');
        setActiveNav('mytasks');
        sanitizeMyTasksSelection();
        renderMyTasksTitles();
        renderTaskDetail();
    });
}

// Detail actions (edit/hapus hanya di judul)
const detailEditBtn = document.getElementById('detail-edit-btn');
const detailDeleteBtn = document.getElementById('detail-delete-btn');
const detailAddItemBtn = document.getElementById('detail-add-item-btn');
const detailNewItemInput = document.getElementById('detail-new-item');

if (detailEditBtn) {
    detailEditBtn.addEventListener('click', () => {
        if (!selectedTaskId) return;
        openModal(selectedTaskId);
    });
}

if (detailDeleteBtn) {
    detailDeleteBtn.addEventListener('click', async () => {
        if (!selectedTaskId) return;
        await deleteTask(selectedTaskId);
        selectedTaskId = null;
        renderMyTasksTitles();
        renderTaskDetail();
    });
}

if (detailAddItemBtn) {
    detailAddItemBtn.addEventListener('click', async () => {
        if (!selectedTaskId) return;
        const text = detailNewItemInput?.value?.trim() ?? '';
        if (!text) return;
        const taskNow = tasks.find((t) => t.id === selectedTaskId);
        if (!taskNow) return;
        const newItems = normalizeItems(taskNow.items);
        newItems.push({ text, done: false });
        if (detailNewItemInput) detailNewItemInput.value = '';
        await saveTaskItems(taskNow.id, newItems);
    });
}

const detailTaskDone = document.getElementById('detail-task-done');
if (detailTaskDone) {
    detailTaskDone.addEventListener('change', async (e) => {
        if (!selectedTaskId) return;
        const checked = e.target.checked;
        const ok = await toggleTask(selectedTaskId, checked);
        if (!ok) {
            e.target.checked = !checked;
        }
    });
}

// Ensure view selection on browser navigation
window.addEventListener('popstate', () => {
    ensureViewFromPath();
});

// Delete Task
window.deleteTask = async (id) => {
    if (!confirm('Apakah kamu yakin ingin menghapus tugas ini?')) return;

    try {
        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'DELETE',
            headers: getHeaders()
        });

        if (response.ok) {
            showToast('Tugas dihapus');
            fetchTasks();
        } else {
            showToast('Gagal menghapus tugas', 'error');
        }
    } catch (error) {
        showToast('Terjadi kesalahan', 'error');
    }
}

// Run init
initApp();
