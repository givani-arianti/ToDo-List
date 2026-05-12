<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DailyTask - To Do List</title>

    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">

    <!-- FontAwesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <!-- CSS -->
    <link rel="stylesheet" href="/css/style.css">
</head>
<body>

    <!-- TOAST -->
    <div id="toast" class="toast"></div>

    <!-- AUTH -->
    <div id="auth-view" class="auth-view" style="display:none;">
        <div class="auth-card">

            <!-- LEFT -->
            <div class="auth-left">
                <div class="auth-branding">
                    <h1>
                        DailyTask
                        <i class="fa-solid fa-heart" style="color:#f43f5e;font-size:.8em;"></i>
                    </h1>

                    <p>Atur harimu, capai mimpimu ✨</p>
                </div>

                <img
                    src="/images/rabbit.png"
                    alt="Rabbit"
                    class="auth-image"
                    onerror="this.style.display='none'"
                >
            </div>

            <!-- RIGHT -->
            <div class="auth-right">

                <!-- LOGIN -->
                <div id="login-section">

                    <h2>
                        Welcome Back
                        <i class="fa-solid fa-heart" style="color:#f43f5e;font-size:.8em;"></i>
                    </h2>

                    <p class="subtitle">Login untuk melanjutkan</p>

                    <form id="login-form">

                        <div class="input-group">
                            <label>Username</label>

                            <div class="input-wrapper">
                                <i class="fa-regular fa-user"></i>

                                <input
                                    type="text"
                                    id="login-username"
                                    placeholder="Masukkan username"
                                    autocomplete="username"
                                    required
                                >
                            </div>
                        </div>

                        <div class="input-group">
                            <label>Password</label>

                            <div class="input-wrapper">
                                <i class="fa-solid fa-lock"></i>

                                <input
                                    type="password"
                                    id="login-password"
                                    placeholder="Masukkan password"
                                    autocomplete="current-password"
                                    required
                                >
                            </div>
                        </div>

                        <button type="submit" class="btn-primary btn-block">
                            <i class="fa-solid fa-right-to-bracket"></i>
                            Login
                        </button>

                    </form>

                    <p class="auth-switch">
                        Belum punya akun?
                        <a href="#" id="go-to-register">Daftar di sini</a>
                    </p>

                </div>

                <!-- REGISTER -->
                <div id="register-section" style="display:none;">

                    <h2>
                        Create Account
                        <i class="fa-solid fa-heart" style="color:#f43f5e;font-size:.8em;"></i>
                    </h2>

                    <p class="subtitle">Buat akun baru untuk memulai</p>

                    <form id="register-form">

                        <div class="input-group">
                            <label>Username</label>

                            <div class="input-wrapper">
                                <i class="fa-regular fa-user"></i>

                                <input
                                    type="text"
                                    id="reg-username"
                                    placeholder="Masukkan username"
                                    autocomplete="username"
                                    required
                                >
                            </div>
                        </div>

                        <div class="input-group">
                            <label>Password</label>

                            <div class="input-wrapper">
                                <i class="fa-solid fa-lock"></i>

                                <input
                                    type="password"
                                    id="reg-password"
                                    placeholder="Masukkan password"
                                    autocomplete="new-password"
                                    required
                                >
                            </div>
                        </div>

                        <div class="input-group">
                            <label>Konfirmasi Password</label>

                            <div class="input-wrapper">
                                <i class="fa-solid fa-lock-open"></i>

                                <input
                                    type="password"
                                    id="reg-password-confirm"
                                    placeholder="Ulangi password"
                                    autocomplete="new-password"
                                    required
                                >
                            </div>
                        </div>

                        <button type="submit" class="btn-primary btn-block">
                            <i class="fa-solid fa-user-plus"></i>
                            Daftar
                        </button>

                    </form>

                    <p class="auth-switch">
                        Sudah punya akun?
                        <a href="#" id="go-to-login">Login di sini</a>
                    </p>

                </div>

            </div>

        </div>
    </div>

    <!-- DASHBOARD -->
    <div id="dashboard-view" class="dashboard-view" style="display:none;">

        <!-- SIDEBAR -->
        <aside class="sidebar">

            <div class="sidebar-header">
                <h2>
                    <i class="fa-solid fa-clipboard-check" style="color:#f43f5e;"></i>
                    DailyTask
                    <i class="fa-solid fa-heart" style="color:#f43f5e;font-size:.6em;"></i>
                </h2>
            </div>

            <ul class="nav-menu">

                <li class="nav-item active">
                    <a href="#">
                        <i class="fa-solid fa-house"></i>
                        Dashboard
                    </a>
                </li>

                <li class="nav-item">
                    <a href="#">
                        <i class="fa-solid fa-list-check"></i>
                        Tugas Saya
                    </a>
                </li>

            </ul>

            <div class="sidebar-footer">

                <a href="#" id="logout-btn" class="logout-link">
                    <i class="fa-solid fa-arrow-right-from-bracket"></i>
                    Logout
                </a>

                <div class="motivation-card">

                    <img
                        src="/images/rabbit.png"
                        alt="Rabbit"
                        class="mascot-small"
                        onerror="this.style.display='none'"
                    >

                    <h4>You got this 💖</h4>

                    <p>
                        Setiap langkah kecil membawamu lebih dekat
                        ke tujuan besar 💪
                    </p>

                </div>

            </div>

        </aside>

        <!-- MAIN -->
        <main class="main-content">

            <!-- TOP -->
            <header class="top-bar">

                <div class="greeting">
                    <h2 id="greeting-text">
                        Halo, User 👏
                    </h2>

                    <p>
                        Semangat menyelesaikan tugas hari ini yaa 💖
                    </p>
                </div>

                <div class="user-profile">

                    <div class="avatar">
                        <i class="fa-solid fa-user"></i>
                    </div>

                    <span id="profile-name">User</span>

                </div>

            </header>

            <!-- STATS -->
            <div class="stats-container">

                <div class="stat-card">

                    <div class="stat-icon bg-pink-light">
                        <i class="fa-solid fa-clipboard-list text-pink"></i>
                    </div>

                    <div class="stat-info">
                        <p class="stat-label">Total Tugas</p>
                        <h3 class="stat-value" id="stat-total">0</h3>
                        <p class="stat-desc">Semua tugas</p>
                    </div>

                </div>

                <div class="stat-card">

                    <div class="stat-icon bg-yellow-light">
                        <i class="fa-regular fa-clock text-yellow"></i>
                    </div>

                    <div class="stat-info">
                        <p class="stat-label">Belum Selesai</p>
                        <h3 class="stat-value" id="stat-pending">0</h3>
                        <p class="stat-desc">Tugas aktif</p>
                    </div>

                </div>

                <div class="stat-card">

                    <div class="stat-icon bg-green-light">
                        <i class="fa-solid fa-check-circle text-green"></i>
                    </div>

                    <div class="stat-info">
                        <p class="stat-label">Selesai</p>
                        <h3 class="stat-value" id="stat-completed">0</h3>
                        <p class="stat-desc">Tugas selesai</p>
                    </div>

                </div>

            </div>

            <!-- TASK -->
            <div class="task-section">

                <div class="task-header">

                    <h3>Daftar Tugas</h3>

                    <button id="btn-add-task" class="btn-primary">
                        <i class="fa-solid fa-plus"></i>
                        Tambah Tugas
                    </button>

                </div>

                <!-- FILTER -->
                <div class="task-filters">

                    <button class="filter-btn active" data-filter="all">
                        Semua
                    </button>

                    <button class="filter-btn" data-filter="pending">
                        Aktif
                    </button>

                    <button class="filter-btn" data-filter="completed">
                        Selesai
                    </button>

                </div>

                <!-- LIST -->
                <div class="task-list" id="task-list">

                    <div class="empty-state">

                        <i class="fa-regular fa-face-smile-wink"></i>

                        <p>
                            Belum ada tugas! Ayo tambahkan tugas baru ✨
                        </p>

                    </div>

                </div>

            </div>

        </main>

    </div>

    <!-- MODAL -->
    <div id="task-modal" class="modal">

        <div class="modal-content">

            <div class="modal-header">

                <h3 id="modal-title">
                    Tambah Tugas Baru 💖
                </h3>

                <button class="close-modal">
                    &times;
                </button>

            </div>

            <form id="task-form">

                <input type="hidden" id="task-id">

                <div class="input-group">

                    <label>Judul Tugas</label>

                    <div class="input-wrapper">

                        <input
                            type="text"
                            id="task-title"
                            placeholder="Masukkan judul tugas"
                            required
                        >

                    </div>

                </div>

                <div class="modal-footer">

                    <button
                        type="button"
                        class="btn-secondary close-modal"
                    >
                        Batal
                    </button>

                    <button
                        type="submit"
                        class="btn-primary"
                    >
                        Simpan
                    </button>

                </div>

            </form>

        </div>

    </div>

    <!-- JS -->
    <script src="/frontend/js/app.js?v=1.1"></script>

</body>
</html>