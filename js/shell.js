export function initFloatingHearts() {
    const container = document.getElementById('heartsBackground');
    const flowers = ['🌻', '🌼', '🌾', '🌿'];
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-float';
        heart.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(heart);
    }
}

export function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon   = document.querySelector('.theme-icon');

    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    const saved      = localStorage.getItem('theme');

    function applyTheme(isDark) {
        document.body.classList.toggle('dark-mode', isDark);
        themeIcon.textContent = isDark ? '☀️' : '🌙';
        const label = isDark ? 'Light theme' : 'Dark theme';
        document.getElementById('themeLabel').textContent = label;
        themeToggle.setAttribute('aria-label', 'Switch to ' + label.toLowerCase());
    }

    applyTheme(saved ? saved === 'dark' : systemDark.matches);

    systemDark.addEventListener('change', e => {
        if (!localStorage.getItem('theme')) applyTheme(e.matches);
    });

    themeToggle.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark-mode');
        themeIcon.style.transform = 'rotate(360deg) scale(0)';
        setTimeout(() => {
            applyTheme(isDark);
            themeIcon.style.transform = 'rotate(0deg) scale(1)';
        }, 200);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

export function initDrawerCollapse() {
    const btn = document.getElementById('drawerCollapseBtn');
    if (!btn) return;

    function sync() {
        const collapsed = document.body.classList.contains('drawer-collapsed');
        btn.setAttribute('aria-expanded', String(!collapsed));
        btn.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    }

    sync();

    btn.addEventListener('click', () => {
        const collapsed = document.body.classList.toggle('drawer-collapsed');
        localStorage.setItem('drawerCollapsed', collapsed);
        sync();
    });

    window.matchMedia('(min-width: 769px) and (max-width: 1000px)').addEventListener('change', e => {
        if (localStorage.getItem('drawerCollapsed') !== null) return;
        document.body.classList.toggle('drawer-collapsed', e.matches);
        sync();
    });
}

export function initBottomNavScroll() {
    const nav = document.querySelector('.bottom-nav');
    if (!nav) return;
    let timer;
    window.addEventListener('scroll', () => {
        nav.classList.add('scrolling');
        clearTimeout(timer);
        timer = setTimeout(() => nav.classList.remove('scrolling'), 200);
    }, { passive: true });
}
