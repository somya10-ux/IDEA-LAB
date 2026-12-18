// ============================================================
// FindSphere — Campus Lost & Found Portal (JavaScript Logic)
// ============================================================

// 0. Tailwind CSS Custom Theme Configuration
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        theme: {
            extend: {
                fontFamily: { sans: ['Inter', 'sans-serif'] },
                colors: {
                    brand: {
                        50: '#EEF2FF',
                        100: '#E0E7FF',
                        500: '#6366F1',
                        600: '#4F46E5',
                        700: '#4338CA',
                    }
                }
            }
        }
    }
}

// ============================================================
// 1. CONSTANTS & SVG CATEGORY GRAPHICS (Zero Broken Images)
// ============================================================
const CATEGORIES = [
    'Electronics',
    'ID Cards',
    'Books & Notes',
    'Accessories',
    'Keys',
    'Bags',
    'Clothing',
    'Other'
];

const CATEGORY_ICONS = {
    'Electronics': `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    'ID Cards': `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/></svg>`,
    'Books & Notes': `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
    'Accessories': `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    'Keys': `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/></svg>`,
    'Bags': `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>`,
    'Clothing': `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M6.5 4l3.5 2h4l3.5-2 3.5 3-2 4-2.5-1.5V20h-9V9.5L5 11 3 7l3.5-3z"/></svg>`,
    'Other': `<svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`
};

const CATEGORY_BG = {
    'Electronics': 'from-indigo-500/15 to-blue-500/10 text-indigo-600',
    'ID Cards': 'from-emerald-500/15 to-teal-500/10 text-emerald-600',
    'Books & Notes': 'from-amber-500/15 to-orange-500/10 text-amber-600',
    'Accessories': 'from-purple-500/15 to-pink-500/10 text-purple-600',
    'Keys': 'from-rose-500/15 to-red-500/10 text-rose-600',
    'Bags': 'from-cyan-500/15 to-sky-500/10 text-cyan-600',
    'Clothing': 'from-slate-500/15 to-zinc-500/10 text-slate-600',
    'Other': 'from-violet-500/15 to-indigo-500/10 text-violet-600'
};

// ============================================================
// 2. SEEDED REALISTIC INDIAN CAMPUS DATA
// ============================================================
const DEFAULT_USERS = [
    { id: 'u-admin', name: 'Prof. Arvind Sharma', rollNo: 'ADMIN-01', email: 'admin@findsphere.edu', password: 'password123', department: 'Administration', role: 'admin' },
    { id: 'u-1', name: 'Rahul Mehta', rollNo: '23CE042', email: 'rahul.mehta@campus.edu', password: 'password123', department: 'Computer Engineering', role: 'student' },
    { id: 'u-2', name: 'Priya Patel', rollNo: '23IT019', email: 'priya.patel@campus.edu', password: 'password123', department: 'Information Technology', role: 'student' },
    { id: 'u-3', name: 'Aarav Desai', rollNo: '22ME088', email: 'aarav.desai@campus.edu', password: 'password123', department: 'Mechanical Engineering', role: 'student' }
];

const DEFAULT_ITEMS = [
    {
        id: 'item-101',
        type: 'lost',
        title: 'Casio fx-991CW Scientific Calculator',
        category: 'Electronics',
        location: 'Central Library, 2nd Floor Reading Room',
        date: '2026-12-16',
        description: 'Black Casio fx-991CW calculator with a small yellow sticker on the back cover. Left it on Desk #14 after the afternoon study session.',
        contact: 'rahul.mehta@campus.edu | +91 98250 11223',
        secretDetail: 'Name initials RM scratched inside slide cover',
        pickupLocation: '',
        status: 'Open',
        image: '',
        reporterId: 'u-1',
        reporterName: 'Rahul Mehta',
        createdAt: Date.now() - 1000 * 60 * 60 * 3
    },
    {
        id: 'item-102',
        type: 'found',
        title: 'Student ID Card - Rahul Mehta',
        category: 'ID Cards',
        location: 'Main Canteen Counter 2',
        date: '2026-12-16',
        description: 'Found a college lanyard with Student ID card lying near the juice counter after lunch break.',
        contact: 'priya.patel@campus.edu | +91 98981 44556',
        secretDetail: 'Blue lanyard with library barcode sticker',
        pickupLocation: 'Submitted at Main Security Gate Desk',
        status: 'Claim Pending',
        image: '',
        reporterId: 'u-2',
        reporterName: 'Priya Patel',
        createdAt: Date.now() - 1000 * 60 * 60 * 8
    },
    {
        id: 'item-103',
        type: 'found',
        title: 'boAt Airdopes 141 Black Case',
        category: 'Electronics',
        location: 'Block B Seminar Hall',
        date: '2026-12-15',
        description: 'Matte black boAt Airdopes charging case with both earbuds inside, found under the 4th row seats after the coding workshop.',
        contact: 'aarav.desai@campus.edu | +91 97123 77889',
        secretDetail: 'Has a small scratch near the LED indicator',
        pickupLocation: 'With me (Block B Lab Assistant Office)',
        status: 'Open',
        image: '',
        reporterId: 'u-3',
        reporterName: 'Aarav Desai',
        createdAt: Date.now() - 1000 * 60 * 60 * 24
    },
    {
        id: 'item-104',
        type: 'lost',
        title: 'HP 65W USB-C Laptop Charger',
        category: 'Electronics',
        location: 'Computer Lab 3',
        date: '2026-12-15',
        description: 'Original HP black 65W USB-C adapter left plugged into socket #22 during the DBMS practical exam.',
        contact: 'priya.patel@campus.edu | +91 98981 44556',
        secretDetail: 'White masking tape on cable with PP written',
        pickupLocation: '',
        status: 'Open',
        image: '',
        reporterId: 'u-2',
        reporterName: 'Priya Patel',
        createdAt: Date.now() - 1000 * 60 * 60 * 30
    },
    {
        id: 'item-105',
        type: 'found',
        title: 'Blue Milton Thermosteel Bottle',
        category: 'Other',
        location: 'Basketball Court Benches',
        date: '2026-12-14',
        description: '1L navy blue Milton Thermosteel water bottle left on the spectators bench after the evening match.',
        contact: 'rahul.mehta@campus.edu | +91 98250 11223',
        secretDetail: 'Small dent near the bottom rim',
        pickupLocation: 'Sports Complex Reception',
        status: 'Open',
        image: '',
        reporterId: 'u-1',
        reporterName: 'Rahul Mehta',
        createdAt: Date.now() - 1000 * 60 * 60 * 50
    },
    {
        id: 'item-106',
        type: 'lost',
        title: 'Engineering Mathematics-II Textbook',
        category: 'Books & Notes',
        location: 'Bus Stand Gate 2',
        date: '2026-12-13',
        description: 'Hardcover textbook with handwritten formula sheet tucked inside Chapter 4.',
        contact: 'aarav.desai@campus.edu | +91 97123 77889',
        secretDetail: 'Blue ink highlights on Laplace transform page',
        pickupLocation: '',
        status: 'Reunited',
        image: '',
        reporterId: 'u-3',
        reporterName: 'Aarav Desai',
        createdAt: Date.now() - 1000 * 60 * 60 * 75
    },
    {
        id: 'item-107',
        type: 'found',
        title: 'Yamaha Bike Keys with Red Tag',
        category: 'Keys',
        location: 'Parking Lot A (Two-Wheeler)',
        date: '2026-12-13',
        description: 'Single Yamaha key attached to a red woven keychain tag found near Row 3.',
        contact: 'priya.patel@campus.edu | +91 98981 44556',
        secretDetail: 'Tiny brass ring attached beside the main key',
        pickupLocation: 'Gate 1 Security Cabin',
        status: 'Open',
        image: '',
        reporterId: 'u-2',
        reporterName: 'Priya Patel',
        createdAt: Date.now() - 1000 * 60 * 60 * 96
    },
    {
        id: 'item-108',
        type: 'lost',
        title: 'Titan Leather Wallet (Brown)',
        category: 'Accessories',
        location: 'Main Auditorium',
        date: '2026-12-12',
        description: 'Dark brown bi-fold Titan leather wallet containing metro card and ₹350 cash.',
        contact: 'rahul.mehta@campus.edu | +91 98250 11223',
        secretDetail: 'Contains a folded receipt from BookZone store',
        pickupLocation: '',
        status: 'Reunited',
        image: '',
        reporterId: 'u-1',
        reporterName: 'Rahul Mehta',
        createdAt: Date.now() - 1000 * 60 * 60 * 120
    }
];

const DEFAULT_CLAIMS = [
    {
        id: 'claim-1',
        itemId: 'item-102',
        itemTitle: 'Student ID Card - Rahul Mehta',
        itemType: 'found',
        itemOwnerId: 'u-2',
        claimantId: 'u-1',
        claimantName: 'Rahul Mehta',
        claimantContact: 'rahul.mehta@campus.edu | +91 98250 11223',
        proof: 'My roll number is 23CE042, Computer Engineering department, blue lanyard with library barcode.',
        message: 'Hi Priya, thank you for finding my ID card! I can pick it up from the main gate security desk.',
        status: 'Pending',
        createdAt: Date.now() - 1000 * 60 * 60 * 5
    },
    {
        id: 'claim-2',
        itemId: 'item-106',
        itemTitle: 'Engineering Mathematics-II Textbook',
        itemType: 'lost',
        itemOwnerId: 'u-3',
        claimantId: 'u-2',
        claimantName: 'Priya Patel',
        claimantContact: 'priya.patel@campus.edu | +91 98981 44556',
        proof: 'Found it near the Gate 2 bench with Laplace transform blue highlights inside.',
        message: 'I have kept it safe in my bag. Let me know when we can meet near the canteen.',
        status: 'Approved',
        createdAt: Date.now() - 1000 * 60 * 60 * 60
    }
];

// ============================================================
// 3. STATE MANAGEMENT (In-Memory with Seamless Sync)
// ============================================================
let state = {
    users: [...DEFAULT_USERS],
    items: [...DEFAULT_ITEMS],
    claims: [...DEFAULT_CLAIMS],
    currentUser: null,
    currentRoute: 'home',
    routeParams: {},
    authTab: 'login',
    browseFilters: {
        search: '',
        type: 'all',
        category: 'All',
        status: 'All',
        sort: 'newest'
    },
    requestsTab: 'incoming',
    myReportsFilter: 'all',
    adminTab: 'items',
    reportImageBase64: ''
};

let adminChartInstances = [];

// ============================================================
// 4. UTILITY HELPERS
// ============================================================
function escapeHTML(str = '') {
    return String(str).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
}

function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function timeAgo(ts) {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
    return `${Math.floor(diff/86400)}d ago`;
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const colors = {
        success: 'bg-emerald-600 text-white border-emerald-700',
        error: 'bg-rose-600 text-white border-rose-700',
        info: 'bg-slate-900 text-white border-slate-800',
        warning: 'bg-amber-500 text-white border-amber-600'
    };
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium fade-in ${colors[type] || colors.info}`;
    toast.innerHTML = `<span>${escapeHTML(message)}</span><button onclick="this.parentElement.remove()" class="opacity-75 hover:opacity-100 font-bold text-lg leading-none">&times;</button>`;
    container.appendChild(toast);
    setTimeout(() => { if (toast.parentElement) toast.remove(); }, 3500);
}

function showConfirm(title, message, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    modal.classList.remove('hidden');

    const okBtn = document.getElementById('confirm-ok');
    const cancelBtn = document.getElementById('confirm-cancel');

    const cleanup = () => { modal.classList.add('hidden'); };
    okBtn.onclick = () => { cleanup(); onConfirm(); };
    cancelBtn.onclick = cleanup;
}

function getStatusBadge(status) {
    if (status === 'Reunited') return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Reunited</span>`;
    if (status === 'Claim Pending') return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">Claim Pending</span>`;
    return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">Open</span>`;
}

function getTypeBadge(type) {
    if (type === 'lost') return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide bg-rose-500 text-white shadow-sm">Lost</span>`;
    return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide bg-emerald-500 text-white shadow-sm">Found</span>`;
}

function renderItemVisual(item, heightClass = 'h-44') {
    if (item.image) {
        return `<img src="${item.image}" alt="${escapeHTML(item.title)}" class="w-full ${heightClass} object-cover" />`;
    }
    const bg = CATEGORY_BG[item.category] || CATEGORY_BG['Other'];
    const icon = CATEGORY_ICONS[item.category] || CATEGORY_ICONS['Other'];
    return `
        <div class="w-full ${heightClass} bg-gradient-to-br ${bg} flex flex-col items-center justify-center p-4 text-center">
            ${icon}
            <span class="mt-2 text-[11px] font-bold uppercase tracking-wider opacity-80">${escapeHTML(item.category)}</span>
        </div>
    `;
}

function handleImageUpload(input, previewId) {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file.', 'error');
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const maxW = 700;
            const scale = Math.min(1, maxW / img.width);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const compressed = canvas.toDataURL('image/jpeg', 0.72);
            state.reportImageBase64 = compressed;
            const prev = document.getElementById(previewId);
            if (prev) {
                prev.innerHTML = `<img src="${compressed}" class="w-full h-40 object-cover rounded-xl border border-slate-200" /><button type="button" onclick="clearUploadedImage('${previewId}')" class="mt-2 text-xs font-semibold text-rose-600 hover:underline">Remove photo</button>`;
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function clearUploadedImage(previewId) {
    state.reportImageBase64 = '';
    const prev = document.getElementById(previewId);
    if (prev) prev.innerHTML = '';
}

// ============================================================
// 5. NAVIGATION & NAVBAR RENDERING
// ============================================================
function toggleMobileMenu(forceClose = false) {
    const menu = document.getElementById('mobile-menu');
    const ham = document.getElementById('hamburger-icon');
    const cls = document.getElementById('close-icon');
    const isOpen = !menu.classList.contains('hidden');
    if (forceClose || isOpen) {
        menu.classList.add('hidden');
        ham.classList.remove('hidden');
        cls.classList.add('hidden');
    } else {
        menu.classList.remove('hidden');
        ham.classList.add('hidden');
        cls.classList.remove('hidden');
    }
}

function navigate(route, params = {}) {
    // Protect private routes
    const authRequired = ['dashboard', 'report-lost', 'report-found', 'requests', 'my-reports', 'admin'];
    if (authRequired.includes(route) && !state.currentUser) {
        showToast('Please sign in first to access that page.', 'info');
        state.currentRoute = 'auth';
        state.routeParams = { next: route };
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        toggleMobileMenu(true);
        return;
    }
    if (route === 'admin' && state.currentUser?.role !== 'admin') {
        showToast('Admin access required. Use Admin Demo mode from Login.', 'warning');
        return;
    }

    state.currentRoute = route;
    state.routeParams = params;
    state.reportImageBase64 = '';
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toggleMobileMenu(true);
}

function renderNavbar() {
    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'browse', label: 'Browse Items' },
        { id: 'report-lost', label: 'Report Lost' },
        { id: 'report-found', label: 'Report Found' }
    ];
    if (state.currentUser) {
        navItems.push({ id: 'dashboard', label: 'Dashboard' });
        navItems.push({ id: 'requests', label: 'Requests' });
        navItems.push({ id: 'my-reports', label: 'My Reports' });
        if (state.currentUser.role === 'admin') {
            navItems.push({ id: 'admin', label: 'Admin' });
        }
    }

    const desktopNav = document.getElementById('desktop-nav');
    desktopNav.innerHTML = navItems.map(item => {
        const active = state.currentRoute === item.id;
        return `<button onclick="navigate('${item.id}')" class="px-3 py-2 rounded-lg text-sm font-semibold transition ${active ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}">${item.label}</button>`;
    }).join('');

    const mobileNav = document.getElementById('mobile-nav-links');
    mobileNav.innerHTML = navItems.map(item => {
        const active = state.currentRoute === item.id;
        return `<button onclick="navigate('${item.id}')" class="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${active ? 'bg-brand-50 text-brand-600' : 'text-slate-700 hover:bg-slate-100'}">${item.label}</button>`;
    }).join('');

    const desktopAuth = document.getElementById('desktop-auth');
    const mobileAuth = document.getElementById('mobile-auth-links');
    if (state.currentUser) {
        const rolePill = state.currentUser.role === 'admin'
            ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700 uppercase">Admin</span>`
            : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 uppercase">Student</span>`;
        desktopAuth.innerHTML = `
            <div class="flex items-center gap-2 pr-2 border-r border-slate-200">
                <div class="w-8 h-8 rounded-full bg-brand-600 text-white font-bold text-xs flex items-center justify-center">${escapeHTML(state.currentUser.name.charAt(0).toUpperCase())}</div>
                <div class="text-left leading-tight">
                    <div class="text-xs font-bold text-slate-900">${escapeHTML(state.currentUser.name.split(' ')[0])}</div>
                    <div>${rolePill}</div>
                </div>
            </div>
            <button onclick="logout()" class="px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">Logout</button>
        `;
        mobileAuth.innerHTML = `
            <div class="flex items-center justify-between px-2 py-1">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-full bg-brand-600 text-white font-bold text-xs flex items-center justify-center">${escapeHTML(state.currentUser.name.charAt(0).toUpperCase())}</div>
                    <div>
                        <div class="text-sm font-bold text-slate-900">${escapeHTML(state.currentUser.name)}</div>
                        <div class="text-xs text-slate-500">${escapeHTML(state.currentUser.rollNo)}</div>
                    </div>
                </div>
                ${rolePill}
            </div>
            <button onclick="logout()" class="w-full py-2.5 rounded-xl text-sm font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">Logout</button>
        `;
    } else {
        desktopAuth.innerHTML = `
            <button onclick="state.authTab='login'; navigate('auth')" class="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">Log in</button>
            <button onclick="state.authTab='register'; navigate('auth')" class="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-sm shadow-brand-600/20 transition">Register</button>
        `;
        mobileAuth.innerHTML = `
            <button onclick="state.authTab='login'; navigate('auth')" class="w-full py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition">Log in</button>
            <button onclick="state.authTab='register'; navigate('auth')" class="w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition">Create Student Account</button>
        `;
    }
}

// ============================================================
// 6. VIEW RENDERERS
// ============================================================
function renderApp() {
    renderNavbar();
    const root = document.getElementById('app-root');
    adminChartInstances.forEach(c => c.destroy());
    adminChartInstances = [];

    switch (state.currentRoute) {
        case 'home': root.innerHTML = renderHome(); break;
        case 'auth': root.innerHTML = renderAuth(); break;
        case 'dashboard': root.innerHTML = renderDashboard(); break;
        case 'report-lost': root.innerHTML = renderReportForm('lost'); break;
        case 'report-found': root.innerHTML = renderReportForm('found'); break;
        case 'browse': root.innerHTML = renderBrowse(); break;
        case 'item-detail': root.innerHTML = renderItemDetail(state.routeParams.id); break;
        case 'requests': root.innerHTML = renderRequests(); break;
        case 'my-reports': root.innerHTML = renderMyReports(); break;
        case 'admin': root.innerHTML = renderAdmin(); initAdminCharts(); break;
        default: root.innerHTML = renderHome();
    }
}

// --- PAGE 1: HOME ---
function renderHome() {
    const total = state.items.length;
    const reunited = state.items.filter(i => i.status === 'Reunited').length;
    const activeLost = state.items.filter(i => i.type === 'lost' && i.status !== 'Reunited').length;
    const activeFound = state.items.filter(i => i.type === 'found' && i.status !== 'Reunited').length;
    const recent = [...state.items].sort((a,b) => b.createdAt - a.createdAt).slice(0, 6);

    return `
    <div class="fade-in">
        <!-- Hero Banner -->
        <section class="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-700 text-white">
            <div class="absolute inset-0 opacity-20 hero-pattern"></div>
            <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
                <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wide text-indigo-100 mb-6 backdrop-blur">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Official Campus Lost &amp; Found Network
                </span>
                <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
                    Lost something? Found something? Let's reunite it with its owner.
                </h1>
                <p class="mt-5 text-base sm:text-lg text-indigo-100/90 max-w-2xl mx-auto">
                    FindSphere connects students, faculty, and campus security to quickly report missing belongings and verify ownership securely.
                </p>

                <!-- Hero Search Bar -->
                <form onsubmit="handleHeroSearch(event)" class="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-2.5 bg-white/10 p-2 rounded-2xl border border-white/20 backdrop-blur">
                    <input id="hero-search-input" type="text" placeholder="Search calculator, ID card, keys, library..." class="flex-1 px-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm font-medium outline-none focus:ring-2 focus:ring-brand-500" />
                    <button type="submit" class="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm transition shadow-md whitespace-nowrap">Search Items</button>
                </form>

                <!-- Dual Action Cards -->
                <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
                    <button onclick="navigate('report-lost')" class="group p-5 rounded-2xl bg-white text-slate-900 shadow-lg hover:-translate-y-1 transition flex items-start gap-4">
                        <div class="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 group-hover:bg-rose-600 group-hover:text-white transition">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                        </div>
                        <div>
                            <h3 class="font-bold text-lg text-slate-900">Lost</h3>
                            <p class="text-sm text-slate-500">Report belongings you misplaced on campus</p>
                        </div>
                    </button>
                    <button onclick="navigate('report-found')" class="group p-5 rounded-2xl bg-white text-slate-900 shadow-lg hover:-translate-y-1 transition flex items-start gap-4">
                        <div class="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        </div>
                        <div>
                            <h3 class="font-bold text-lg text-slate-900">Found</h3>
                            <p class="text-sm text-slate-500">Help someone get their item back safely</p>
                        </div>
                    </button>
                </div>
            </div>
        </section>

        <!-- Live Stats Strip -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="bg-white rounded-2xl p-5 shadow-md border border-slate-100 text-center">
                    <div class="text-3xl font-extrabold text-brand-600">${total}</div>
                    <div class="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wide">Total Reported</div>
                </div>
                <div class="bg-white rounded-2xl p-5 shadow-md border border-slate-100 text-center">
                    <div class="text-3xl font-extrabold text-emerald-600">${reunited}</div>
                    <div class="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wide">Reunited</div>
                </div>
                <div class="bg-white rounded-2xl p-5 shadow-md border border-slate-100 text-center">
                    <div class="text-3xl font-extrabold text-rose-500">${activeLost}</div>
                    <div class="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wide">Active Lost</div>
                </div>
                <div class="bg-white rounded-2xl p-5 shadow-md border border-slate-100 text-center">
                    <div class="text-3xl font-extrabold text-amber-500">${activeFound}</div>
                    <div class="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wide">Active Found</div>
                </div>
            </div>
        </section>

        <!-- Recently Reported Items -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Recently Reported Items</h2>
                    <p class="text-sm text-slate-500 mt-1">Latest lost and found reports across all campus blocks.</p>
                </div>
                <button onclick="navigate('browse')" class="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700">
                    View All Items
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                ${recent.map(renderItemCard).join('')}
            </div>
        </section>

        <!-- How FindSphere Works -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
            <div class="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm">
                <div class="text-center max-w-2xl mx-auto mb-10">
                    <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">How FindSphere Works</h2>
                    <p class="text-sm text-slate-500 mt-2">A simple 3-step verified process to keep campus belongings safe.</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="text-center p-4">
                        <div class="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 font-extrabold text-lg flex items-center justify-center mx-auto mb-4">1</div>
                        <h3 class="font-bold text-slate-900 text-lg">Report the Item</h3>
                        <p class="text-sm text-slate-500 mt-2">Post details, location, date, and an optional photo of what you lost or found.</p>
                    </div>
                    <div class="text-center p-4">
                        <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 font-extrabold text-lg flex items-center justify-center mx-auto mb-4">2</div>
                        <h3 class="font-bold text-slate-900 text-lg">Verify Ownership</h3>
                        <p class="text-sm text-slate-500 mt-2">Claimants submit a quick ownership proof so only the real owner gets approved.</p>
                    </div>
                    <div class="text-center p-4">
                        <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 font-extrabold text-lg flex items-center justify-center mx-auto mb-4">3</div>
                        <h3 class="font-bold text-slate-900 text-lg">Reunite on Campus</h3>
                        <p class="text-sm text-slate-500 mt-2">Once approved, contact details unlock so you can safely hand over the item.</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
    `;
}

function handleHeroSearch(e) {
    e.preventDefault();
    const q = document.getElementById('hero-search-input').value.trim();
    state.browseFilters.search = q;
    navigate('browse');
}

function renderItemCard(item) {
    return `
    <div class="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition flex flex-col">
        <div class="relative">
            ${renderItemVisual(item, 'h-44')}
            <div class="absolute top-3 left-3 flex items-center gap-1.5">
                ${getTypeBadge(item.type)}
            </div>
            <div class="absolute top-3 right-3">
                ${getStatusBadge(item.status)}
            </div>
        </div>
        <div class="p-5 flex-1 flex flex-col">
            <div class="text-[11px] font-semibold text-brand-600 uppercase tracking-wide">${escapeHTML(item.category)}</div>
            <h3 class="font-bold text-slate-900 text-base mt-1 line-clamp-1">${escapeHTML(item.title)}</h3>
            <div class="mt-3 space-y-1.5 text-xs text-slate-500">
                <div class="flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    <span class="truncate">${escapeHTML(item.location)}</span>
                </div>
                <div class="flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    <span>${formatDate(item.date)}</span>
                </div>
            </div>
            <button onclick="navigate('item-detail', { id: '${item.id}' })" class="mt-5 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold transition">
                View Details
            </button>
        </div>
    </div>
    `;
}

// --- PAGE 2: LOGIN & REGISTRATION ---
function renderAuth() {
    const isLogin = state.authTab === 'login';
    return `
    <div class="max-w-lg mx-auto px-4 py-12 sm:py-16 fade-in">
        <div class="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
            <div class="p-6 sm:p-8 bg-slate-50 border-b border-slate-200 text-center">
                <h1 class="text-2xl font-extrabold text-slate-900">${isLogin ? 'Welcome Back' : 'Student Registration'}</h1>
                <p class="text-sm text-slate-500 mt-1">${isLogin ? 'Sign in to report items and manage claims.' : 'Create your FindSphere campus account.'}</p>
                <div class="mt-5 inline-flex bg-slate-200/70 p-1 rounded-xl">
                    <button onclick="state.authTab='login'; renderApp()" class="px-5 py-2 rounded-lg text-xs font-bold transition ${isLogin ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">Login</button>
                    <button onclick="state.authTab='register'; renderApp()" class="px-5 py-2 rounded-lg text-xs font-bold transition ${!isLogin ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">Register</button>
                </div>
            </div>

            <div class="p-6 sm:p-8">
                ${isLogin ? `
                <form onsubmit="handleLogin(event)" class="space-y-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Campus Email</label>
                        <input id="login-email" type="email" required placeholder="rahul.mehta@campus.edu" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                        <input id="login-password" type="password" required placeholder="••••••••" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                    </div>
                    <button type="submit" class="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm transition shadow-sm">Sign In</button>
                </form>
                ` : `
                <form onsubmit="handleRegister(event)" class="space-y-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                        <input id="reg-name" type="text" required placeholder="e.g. Ananya Joshi" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Roll No / Student ID</label>
                            <input id="reg-roll" type="text" required placeholder="23CE099" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                            <input id="reg-dept" type="text" required placeholder="Computer Engg." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Campus Email</label>
                        <input id="reg-email" type="email" required placeholder="name@campus.edu" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                        <input id="reg-password" type="password" required minlength="6" placeholder="Min. 6 characters" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                    </div>
                    <button type="submit" class="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm transition shadow-sm">Create Account</button>
                </form>
                `}

                <!-- Quick Demo Access for Viva / Presentation -->
                <div class="mt-6 pt-6 border-t border-slate-100">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center mb-3">Quick Demo Access (For Presentation)</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button onclick="quickDemoLogin('student')" class="px-3 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition">
                            Student Demo (Rahul)
                        </button>
                        <button onclick="quickDemoLogin('admin')" class="px-3 py-2.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition">
                            Admin Demo Mode
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;
    const user = state.users.find(u => u.email.toLowerCase() === email && u.password === password);
    if (!user) {
        showToast('Invalid email or password. Try Student/Admin Demo below.', 'error');
        return;
    }
    state.currentUser = user;
    showToast(`Welcome back, ${user.name}!`, 'success');
    navigate(state.routeParams.next || (user.role === 'admin' ? 'admin' : 'dashboard'));
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const rollNo = document.getElementById('reg-roll').value.trim().toUpperCase();
    const dept = document.getElementById('reg-dept').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;

    if (state.users.some(u => u.email.toLowerCase() === email)) {
        showToast('An account with this email already exists.', 'error');
        return;
    }
    const newUser = {
        id: 'u-' + Date.now(),
        name, rollNo, department: dept, email, password, role: 'student'
    };
    state.users.push(newUser);
    state.currentUser = newUser;
    showToast('Account created successfully! Welcome to FindSphere.', 'success');
    navigate('dashboard');
}

function quickDemoLogin(role) {
    const target = role === 'admin'
        ? state.users.find(u => u.role === 'admin')
        : state.users.find(u => u.id === 'u-1');
    state.currentUser = target;
    showToast(`Signed in as ${target.name} (${role === 'admin' ? 'Admin' : 'Student Demo'})`, 'success');
    navigate(role === 'admin' ? 'admin' : 'dashboard');
}

function logout() {
    state.currentUser = null;
    showToast('You have been logged out.', 'info');
    navigate('home');
}

// --- PAGE 3: STUDENT DASHBOARD ---
function renderDashboard() {
    const u = state.currentUser;
    const myItems = state.items.filter(i => i.reporterId === u.id);
    const myLost = myItems.filter(i => i.type === 'lost').length;
    const myFound = myItems.filter(i => i.type === 'found').length;
    const myReunited = myItems.filter(i => i.status === 'Reunited').length;
    const pendingIncoming = state.claims.filter(c => c.itemOwnerId === u.id && c.status === 'Pending').length;

    return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
                <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Hello, ${escapeHTML(u.name)} 👋</h1>
                <p class="text-sm text-slate-500 mt-1">${escapeHTML(u.rollNo)} &bull; ${escapeHTML(u.department)}</p>
            </div>
            <div class="flex flex-wrap gap-2.5">
                <button onclick="navigate('report-lost')" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition shadow-sm">+ Report Lost</button>
                <button onclick="navigate('report-found')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition shadow-sm">+ Report Found</button>
                <button onclick="navigate('browse')" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition">Browse Items</button>
            </div>
        </div>

        <!-- KPI Grid -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">My Lost Reports</div>
                <div class="text-3xl font-extrabold text-rose-600 mt-2">${myLost}</div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">My Found Reports</div>
                <div class="text-3xl font-extrabold text-emerald-600 mt-2">${myFound}</div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">Pending Claims</div>
                <div class="text-3xl font-extrabold text-amber-500 mt-2">${pendingIncoming}</div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">Reunited Items</div>
                <div class="text-3xl font-extrabold text-brand-600 mt-2">${myReunited}</div>
            </div>
        </div>

        <!-- Recent Activity Table -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 class="font-bold text-slate-900">Your Recent Reports</h2>
                <button onclick="navigate('my-reports')" class="text-xs font-bold text-brand-600 hover:underline">Manage All</button>
            </div>
            ${myItems.length === 0 ? `
                <div class="p-10 text-center text-sm text-slate-500">You haven't reported any items yet.</div>
            ` : `
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                        <tr>
                            <th class="px-6 py-3">Item</th>
                            <th class="px-6 py-3">Type</th>
                            <th class="px-6 py-3">Location</th>
                            <th class="px-6 py-3">Status</th>
                            <th class="px-6 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        ${myItems.slice(0, 5).map(item => `
                        <tr class="hover:bg-slate-50">
                            <td class="px-6 py-3.5 font-semibold text-slate-900">${escapeHTML(item.title)}</td>
                            <td class="px-6 py-3.5">${getTypeBadge(item.type)}</td>
                            <td class="px-6 py-3.5 text-slate-500">${escapeHTML(item.location)}</td>
                            <td class="px-6 py-3.5">${getStatusBadge(item.status)}</td>
                            <td class="px-6 py-3.5 text-right">
                                <button onclick="navigate('item-detail', { id: '${item.id}' })" class="text-xs font-bold text-brand-600 hover:underline">View</button>
                            </td>
                        </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            `}
        </div>
    </div>
    `;
}

// --- PAGES 4 & 5: REPORT LOST / FOUND ---
function renderReportForm(type) {
    const isLost = type === 'lost';
    const today = new Date().toISOString().split('T')[0];
    return `
    <div class="max-w-3xl mx-auto px-4 sm:px-6 py-10 fade-in">
        <div class="mb-6">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${isLost ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}">
                ${isLost ? 'Lost Item Report' : 'Found Item Report'}
            </span>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                ${isLost ? 'Report a Lost Belonging' : 'Report a Found Belonging'}
            </h1>
            <p class="text-sm text-slate-500 mt-1">
                ${isLost ? 'Provide accurate details so finders can easily identify and return your item.' : 'Thank you for helping a fellow student! Add details so the rightful owner can verify it.'}
            </p>
        </div>

        <form onsubmit="handleReportSubmit(event, '${type}')" class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="sm:col-span-2">
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Item Title *</label>
                    <input id="rep-title" type="text" required placeholder="${isLost ? 'e.g. Black Sony Headphones' : 'e.g. Blue Leather Wallet'}" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                </div>
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Category *</label>
                    <select id="rep-category" required class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none bg-white">
                        ${CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Date ${isLost ? 'Lost' : 'Found'} *</label>
                    <input id="rep-date" type="date" required value="${today}" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                </div>
            </div>

            <div>
                <label class="block text-xs font-bold text-slate-700 mb-1.5">${isLost ? 'Last Seen Location on Campus *' : 'Where Found on Campus *'}</label>
                <input id="rep-location" type="text" required placeholder="e.g. Library 2nd Floor, Canteen, Block B..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
            </div>

            ${!isLost ? `
            <div>
                <label class="block text-xs font-bold text-slate-700 mb-1.5">Current Pickup / Safe-keep Location *</label>
                <input id="rep-pickup" type="text" required placeholder="e.g. Submitted at Gate 1 Security Desk / With me" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
            </div>
            ` : ''}

            <div>
                <label class="block text-xs font-bold text-slate-700 mb-1.5">Description *</label>
                <textarea id="rep-desc" rows="3" required placeholder="Color, brand, stickers, condition, or any helpful context..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none"></textarea>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Contact Phone / Email *</label>
                    <input id="rep-contact" type="text" required value="${escapeHTML(state.currentUser.email)}" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                </div>
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">Secret Identifying Detail (Optional)</label>
                    <input id="rep-secret" type="text" placeholder="e.g. Initials inside cover" class="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                </div>
            </div>

            <div>
                <label class="block text-xs font-bold text-slate-700 mb-1.5">Upload Photo (Optional, compressed preview)</label>
                <input type="file" accept="image/*" onchange="handleImageUpload(this, 'rep-img-preview')" class="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-brand-50 file:text-brand-600 hover:file:bg-brand-100" />
                <div id="rep-img-preview" class="mt-3"></div>
            </div>

            <div class="pt-3 flex items-center justify-end gap-3">
                <button type="button" onclick="navigate('dashboard')" class="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition">Cancel</button>
                <button type="submit" class="px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-sm transition ${isLost ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'}">
                    Submit ${isLost ? 'Lost' : 'Found'} Report
                </button>
            </div>
        </form>
    </div>
    `;
}

function handleReportSubmit(e, type) {
    e.preventDefault();
    const newItem = {
        id: 'item-' + Date.now(),
        type,
        title: document.getElementById('rep-title').value.trim(),
        category: document.getElementById('rep-category').value,
        date: document.getElementById('rep-date').value,
        location: document.getElementById('rep-location').value.trim(),
        pickupLocation: type === 'found' ? (document.getElementById('rep-pickup')?.value.trim() || '') : '',
        description: document.getElementById('rep-desc').value.trim(),
        contact: document.getElementById('rep-contact').value.trim(),
        secretDetail: document.getElementById('rep-secret').value.trim(),
        status: 'Open',
        image: state.reportImageBase64 || '',
        reporterId: state.currentUser.id,
        reporterName: state.currentUser.name,
        createdAt: Date.now()
    };
    state.items.unshift(newItem);
    state.reportImageBase64 = '';
    showToast(`${type === 'lost' ? 'Lost' : 'Found'} item reported successfully!`, 'success');
    navigate('item-detail', { id: newItem.id });
}

// --- PAGE 6: BROWSE ALL ITEMS ---
function renderBrowse() {
    const f = state.browseFilters;
    let filtered = state.items.filter(item => {
        const q = f.search.toLowerCase();
        const matchQ = !q || item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.location.toLowerCase().includes(q);
        const matchType = f.type === 'all' || item.type === f.type;
        const matchCat = f.category === 'All' || item.category === f.category;
        const matchStatus = f.status === 'All' || item.status === f.status;
        return matchQ && matchType && matchCat && matchStatus;
    });

    if (f.sort === 'oldest') filtered.sort((a,b) => a.createdAt - b.createdAt);
    else filtered.sort((a,b) => b.createdAt - a.createdAt);

    return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
        <div class="mb-6">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Browse All Items</h1>
            <p class="text-sm text-slate-500 mt-1">Search and filter through ${state.items.length} reported campus belongings.</p>
        </div>

        <!-- Filter Bar -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 mb-8 space-y-4">
            <div class="flex flex-wrap items-center gap-2">
                ${['all','lost','found'].map(t => `
                    <button onclick="state.browseFilters.type='${t}'; renderApp()" class="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide transition ${f.type===t ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                        ${t === 'all' ? 'All Items' : t}
                    </button>
                `).join('')}
                <span class="ml-auto text-xs font-semibold text-slate-500">${filtered.length} result${filtered.length === 1 ? '' : 's'}</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input type="text" value="${escapeHTML(f.search)}" oninput="state.browseFilters.search=this.value; updateBrowseGridOnly()" placeholder="Search title, location..." class="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-600 outline-none" />
                <select onchange="state.browseFilters.category=this.value; renderApp()" class="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white outline-none">
                    <option value="All">All Categories</option>
                    ${CATEGORIES.map(c => `<option value="${c}" ${f.category===c?'selected':''}>${c}</option>`).join('')}
                </select>
                <select onchange="state.browseFilters.status=this.value; renderApp()" class="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white outline-none">
                    <option value="All">All Statuses</option>
                    <option value="Open" ${f.status==='Open'?'selected':''}>Open</option>
                    <option value="Claim Pending" ${f.status==='Claim Pending'?'selected':''}>Claim Pending</option>
                    <option value="Reunited" ${f.status==='Reunited'?'selected':''}>Reunited</option>
                </select>
                <select onchange="state.browseFilters.sort=this.value; renderApp()" class="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white outline-none">
                    <option value="newest" ${f.sort==='newest'?'selected':''}>Newest First</option>
                    <option value="oldest" ${f.sort==='oldest'?'selected':''}>Oldest First</option>
                </select>
            </div>
        </div>

        <!-- Grid -->
        <div id="browse-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filtered.length ? filtered.map(renderItemCard).join('') : `
                <div class="col-span-full bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                    <p class="text-slate-600 font-semibold">No matching items found.</p>
                    <button onclick="state.browseFilters={search:'',type:'all',category:'All',status:'All',sort:'newest'}; renderApp()" class="mt-3 px-4 py-2 rounded-xl bg-brand-50 text-brand-600 text-xs font-bold hover:bg-brand-100">Reset Filters</button>
                </div>
            `}
        </div>
    </div>
    `;
}

function updateBrowseGridOnly() {
    const f = state.browseFilters;
    let filtered = state.items.filter(item => {
        const q = f.search.toLowerCase();
        const matchQ = !q || item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.location.toLowerCase().includes(q);
        const matchType = f.type === 'all' || item.type === f.type;
        const matchCat = f.category === 'All' || item.category === f.category;
        const matchStatus = f.status === 'All' || item.status === f.status;
        return matchQ && matchType && matchCat && matchStatus;
    });
    if (f.sort === 'oldest') filtered.sort((a,b) => a.createdAt - b.createdAt);
    else filtered.sort((a,b) => b.createdAt - a.createdAt);

    const grid = document.getElementById('browse-grid');
    if (grid) {
        grid.innerHTML = filtered.length ? filtered.map(renderItemCard).join('') : `
            <div class="col-span-full bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p class="text-slate-600 font-semibold">No matching items found.</p>
            </div>`;
    }
}

// --- PAGE 7: ITEM DETAILS ---
function renderItemDetail(id) {
    const item = state.items.find(i => i.id === id);
    if (!item) {
        return `<div class="max-w-3xl mx-auto px-4 py-16 text-center"><h2 class="text-xl font-bold">Item not found</h2><button onclick="navigate('browse')" class="mt-4 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-bold">Back to Browse</button></div>`;
    }
    const isOwner = state.currentUser && state.currentUser.id === item.reporterId;
    const myClaim = state.currentUser ? state.claims.find(c => c.itemId === item.id && c.claimantId === state.currentUser.id) : null;

    return `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
        <button onclick="navigate('browse')" class="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-6">
            &larr; Back to Browse Items
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left: Main Item Info -->
            <div class="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="relative">
                    ${renderItemVisual(item, 'h-72 sm:h-80')}
                    <div class="absolute top-4 left-4 flex gap-2">
                        ${getTypeBadge(item.type)}
                        ${getStatusBadge(item.status)}
                    </div>
                </div>
                <div class="p-6 sm:p-8">
                    <div class="text-xs font-bold text-brand-600 uppercase tracking-wider">${escapeHTML(item.category)}</div>
                    <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">${escapeHTML(item.title)}</h1>

                    <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-sm">
                        <div>
                            <div class="text-[11px] font-bold uppercase text-slate-400">Location</div>
                            <div class="font-semibold text-slate-800 mt-0.5">${escapeHTML(item.location)}</div>
                        </div>
                        <div>
                            <div class="text-[11px] font-bold uppercase text-slate-400">Date ${item.type === 'lost' ? 'Lost' : 'Found'}</div>
                            <div class="font-semibold text-slate-800 mt-0.5">${formatDate(item.date)}</div>
                        </div>
                        <div>
                            <div class="text-[11px] font-bold uppercase text-slate-400">Reported By</div>
                            <div class="font-semibold text-slate-800 mt-0.5">${escapeHTML(item.reporterName)} (${timeAgo(item.createdAt)})</div>
                        </div>
                        ${item.pickupLocation ? `
                        <div>
                            <div class="text-[11px] font-bold uppercase text-slate-400">Safe-keep / Pickup</div>
                            <div class="font-semibold text-emerald-700 mt-0.5">${escapeHTML(item.pickupLocation)}</div>
                        </div>
                        ` : ''}
                    </div>

                    <div class="mt-6">
                        <h3 class="text-sm font-bold text-slate-900 mb-2">Description</h3>
                        <p class="text-sm text-slate-600 leading-relaxed whitespace-pre-line">${escapeHTML(item.description)}</p>
                    </div>
                </div>
            </div>

            <!-- Right: Action / Claim Panel -->
            <div class="space-y-5">
                <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                    ${item.status === 'Reunited' ? `
                        <div class="text-center py-4">
                            <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                            </div>
                            <h3 class="font-bold text-slate-900">Item Reunited!</h3>
                            <p class="text-xs text-slate-500 mt-1">This item has already been returned to its rightful owner.</p>
                        </div>
                    ` : isOwner ? `
                        <h3 class="font-bold text-slate-900 text-base">You reported this item</h3>
                        <p class="text-xs text-slate-500 mt-1">Manage incoming claims or mark this item as reunited once handed over.</p>
                        <div class="mt-4 space-y-2">
                            <button onclick="navigate('requests')" class="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition">View Incoming Requests</button>
                            <button onclick="toggleReunited('${item.id}')" class="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition">Mark as Reunited</button>
                        </div>
                    ` : !state.currentUser ? `
                        <h3 class="font-bold text-slate-900 text-base">${item.type === 'found' ? 'Is this yours?' : 'Did you find this?'}</h3>
                        <p class="text-xs text-slate-500 mt-1">Sign in to submit a verified ${item.type === 'found' ? 'ownership claim' : 'found notification'}.</p>
                        <button onclick="state.authTab='login'; navigate('auth')" class="mt-4 w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition">Sign In to Continue</button>
                    ` : myClaim ? `
                        <h3 class="font-bold text-slate-900 text-base">Your Request Status</h3>
                        <div class="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                            <div class="font-bold text-slate-700">Status: <span class="${myClaim.status==='Approved'?'text-emerald-600':myClaim.status==='Rejected'?'text-rose-600':'text-amber-600'}">${myClaim.status}</span></div>
                            <p class="text-slate-500">${escapeHTML(myClaim.message)}</p>
                            ${myClaim.status === 'Approved' ? `
                                <div class="mt-2 pt-2 border-t border-slate-200 text-emerald-700 font-semibold">
                                    Contact Unlocked: ${escapeHTML(item.contact)}
                                </div>
                            ` : ''}
                        </div>
                    ` : `
                        <h3 class="font-bold text-slate-900 text-base">${item.type === 'found' ? 'Claim Ownership' : 'I Found This Item'}</h3>
                        <p class="text-xs text-slate-500 mt-1">${item.type === 'found' ? 'Share identifying details so the finder can verify you own this.' : 'Let the owner know where you found it and how to collect it.'}</p>
                        <form onsubmit="handleClaimSubmit(event, '${item.id}')" class="mt-4 space-y-3">
                            <div>
                                <label class="block text-[11px] font-bold text-slate-700 mb-1">Identifying Proof / Detail *</label>
                                <textarea id="claim-proof" rows="2" required placeholder="Describe a unique mark, color, or content..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-600 outline-none"></textarea>
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-slate-700 mb-1">Message *</label>
                                <textarea id="claim-msg" rows="2" required placeholder="Where & when can we meet?" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-600 outline-none"></textarea>
                            </div>
                            <button type="submit" class="w-full py-2.5 rounded-xl ${item.type==='found' ? 'bg-brand-600 hover:bg-brand-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white text-xs font-bold transition shadow-sm">
                                ${item.type === 'found' ? 'Submit Ownership Claim' : 'Notify Owner I Found It'}
                            </button>
                        </form>
                    `}
                </div>
            </div>
        </div>
    </div>
    `;
}

function handleClaimSubmit(e, itemId) {
    e.preventDefault();
    const item = state.items.find(i => i.id === itemId);
    if (!item) return;
    const claim = {
        id: 'claim-' + Date.now(),
        itemId: item.id,
        itemTitle: item.title,
        itemType: item.type,
        itemOwnerId: item.reporterId,
        claimantId: state.currentUser.id,
        claimantName: state.currentUser.name,
        claimantContact: state.currentUser.email,
        proof: document.getElementById('claim-proof').value.trim(),
        message: document.getElementById('claim-msg').value.trim(),
        status: 'Pending',
        createdAt: Date.now()
    };
    state.claims.unshift(claim);
    if (item.status === 'Open') item.status = 'Claim Pending';
    showToast('Your request has been sent to the reporter!', 'success');
    renderApp();
}

// --- PAGE 8: OWNERSHIP REQUESTS ---
function renderRequests() {
    const u = state.currentUser;
    const incoming = state.claims.filter(c => c.itemOwnerId === u.id);
    const sent = state.claims.filter(c => c.claimantId === u.id);
    const isInc = state.requestsTab === 'incoming';

    return `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
        <div class="mb-6">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Ownership Requests</h1>
            <p class="text-sm text-slate-500 mt-1">Review incoming claims for your items and track requests you've sent.</p>
        </div>

        <div class="inline-flex bg-slate-200/70 p-1 rounded-xl mb-6">
            <button onclick="state.requestsTab='incoming'; renderApp()" class="px-5 py-2 rounded-lg text-xs font-bold transition ${isInc ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">
                Incoming (${incoming.length})
            </button>
            <button onclick="state.requestsTab='sent'; renderApp()" class="px-5 py-2 rounded-lg text-xs font-bold transition ${!isInc ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">
                My Sent Claims (${sent.length})
            </button>
        </div>

        <div class="space-y-4">
            ${(isInc ? incoming : sent).length === 0 ? `
                <div class="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500">
                    No ${isInc ? 'incoming' : 'sent'} requests yet.
                </div>
            ` : (isInc ? incoming : sent).map(c => {
                const item = state.items.find(i => i.id === c.itemId);
                const statusCls = c.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : c.status === 'Rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700';
                return `
                <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
                    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div>
                            <div class="flex items-center gap-2">
                                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${statusCls}">${c.status}</span>
                                <span class="text-xs text-slate-400">${timeAgo(c.createdAt)}</span>
                            </div>
                            <h3 class="font-bold text-slate-900 text-base mt-2">${escapeHTML(c.itemTitle)}</h3>
                            <p class="text-xs text-slate-500 mt-0.5">${isInc ? `From: <strong class="text-slate-800">${escapeHTML(c.claimantName)}</strong>` : 'Sent by you'}</p>
                        </div>
                        ${isInc && c.status === 'Pending' ? `
                        <div class="flex gap-2 shrink-0">
                            <button onclick="decideClaim('${c.id}', 'Approved')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">Approve</button>
                            <button onclick="decideClaim('${c.id}', 'Rejected')" class="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition">Reject</button>
                        </div>
                        ` : ''}
                    </div>
                    <div class="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-2">
                        <div><strong class="text-slate-700">Proof Provided:</strong> <span class="text-slate-600">${escapeHTML(c.proof)}</span></div>
                        <div><strong class="text-slate-700">Message:</strong> <span class="text-slate-600">${escapeHTML(c.message)}</span></div>
                        ${c.status === 'Approved' ? `
                            <div class="pt-2 border-t border-slate-200 text-emerald-700 font-bold">
                                Contact Unlocked: ${escapeHTML(isInc ? c.claimantContact : (item?.contact || 'Contact available'))}
                            </div>
                        ` : ''}
                    </div>
                </div>
                `;
            }).join('')}
        </div>
    </div>
    `;
}

function decideClaim(claimId, decision) {
    const claim = state.claims.find(c => c.id === claimId);
    if (!claim) return;
    claim.status = decision;
    const item = state.items.find(i => i.id === claim.itemId);
    if (decision === 'Approved' && item) {
        item.status = 'Reunited';
        state.claims.forEach(other => {
            if (other.itemId === claim.itemId && other.id !== claim.id && other.status === 'Pending') {
                other.status = 'Rejected';
            }
        });
        showToast('Claim approved! Item marked as Reunited.', 'success');
    } else {
        if (item && !state.claims.some(other => other.itemId === item.id && other.status === 'Pending')) {
            item.status = 'Open';
        }
        showToast('Claim rejected.', 'info');
    }
    renderApp();
}

// --- PAGE 9: MY REPORTS ---
function renderMyReports() {
    const u = state.currentUser;
    const f = state.myReportsFilter;
    const list = state.items.filter(i => i.reporterId === u.id && (f === 'all' || i.type === f));

    return `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
                <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">My Reports</h1>
                <p class="text-sm text-slate-500 mt-1">Manage, edit, or mark your reported items as reunited.</p>
            </div>
            <div class="inline-flex bg-slate-200/70 p-1 rounded-xl">
                ${['all','lost','found'].map(t => `
                    <button onclick="state.myReportsFilter='${t}'; renderApp()" class="px-4 py-1.5 rounded-lg text-xs font-bold uppercase ${f===t?'bg-white text-slate-900 shadow-sm':'text-slate-600'}">${t}</button>
                `).join('')}
            </div>
        </div>

        ${list.length === 0 ? `
            <div class="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p class="text-slate-500 text-sm">No reports found in this filter.</p>
                <button onclick="navigate('report-lost')" class="mt-4 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold">Report an Item</button>
            </div>
        ` : `
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
            <table class="w-full text-left text-sm">
                <thead class="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                    <tr>
                        <th class="px-5 py-3.5">Item</th>
                        <th class="px-5 py-3.5">Type</th>
                        <th class="px-5 py-3.5">Date</th>
                        <th class="px-5 py-3.5">Status</th>
                        <th class="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    ${list.map(item => `
                    <tr class="hover:bg-slate-50">
                        <td class="px-5 py-4">
                            <div class="font-bold text-slate-900">${escapeHTML(item.title)}</div>
                            <div class="text-xs text-slate-500">${escapeHTML(item.location)}</div>
                        </td>
                        <td class="px-5 py-4">${getTypeBadge(item.type)}</td>
                        <td class="px-5 py-4 text-slate-500 text-xs">${formatDate(item.date)}</td>
                        <td class="px-5 py-4">${getStatusBadge(item.status)}</td>
                        <td class="px-5 py-4 text-right whitespace-nowrap space-x-2">
                            <button onclick="toggleReunited('${item.id}')" class="text-xs font-bold ${item.status==='Reunited'?'text-amber-600':'text-emerald-600'} hover:underline">${item.status==='Reunited'?'Reopen':'Mark Reunited'}</button>
                            <button onclick="openEditModal('${item.id}')" class="text-xs font-bold text-brand-600 hover:underline">Edit</button>
                            <button onclick="deleteItem('${item.id}')" class="text-xs font-bold text-rose-600 hover:underline">Delete</button>
                        </td>
                    </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        `}
    </div>
    `;
}

function toggleReunited(id) {
    const item = state.items.find(i => i.id === id);
    if (!item) return;
    item.status = item.status === 'Reunited' ? 'Open' : 'Reunited';
    showToast(`Item marked as ${item.status}.`, 'success');
    renderApp();
}

function openEditModal(id) {
    const item = state.items.find(i => i.id === id);
    if (!item) return;
    document.getElementById('edit-item-id').value = item.id;
    document.getElementById('edit-title').value = item.title;
    document.getElementById('edit-category').innerHTML = CATEGORIES.map(c => `<option value="${c}" ${item.category===c?'selected':''}>${c}</option>`).join('');
    document.getElementById('edit-status').value = item.status;
    document.getElementById('edit-location').value = item.location;
    document.getElementById('edit-description').value = item.description;
    document.getElementById('edit-modal').classList.remove('hidden');
}

function closeEditModal() {
    document.getElementById('edit-modal').classList.add('hidden');
}

document.getElementById('edit-item-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('edit-item-id').value;
    const item = state.items.find(i => i.id === id);
    if (!item) return;
    item.title = document.getElementById('edit-title').value.trim();
    item.category = document.getElementById('edit-category').value;
    item.status = document.getElementById('edit-status').value;
    item.location = document.getElementById('edit-location').value.trim();
    item.description = document.getElementById('edit-description').value.trim();
    closeEditModal();
    showToast('Report updated successfully.', 'success');
    renderApp();
});

function deleteItem(id) {
    showConfirm('Delete Report', 'Are you sure you want to permanently delete this report?', () => {
        state.items = state.items.filter(i => i.id !== id);
        state.claims = state.claims.filter(c => c.itemId !== id);
        showToast('Report deleted.', 'info');
        renderApp();
    });
}

// --- PAGE 10: ADMIN DASHBOARD ---
function renderAdmin() {
    const totalItems = state.items.length;
    const activeLost = state.items.filter(i => i.type === 'lost' && i.status !== 'Reunited').length;
    const activeFound = state.items.filter(i => i.type === 'found' && i.status !== 'Reunited').length;
    const reunited = state.items.filter(i => i.status === 'Reunited').length;
    const rate = totalItems ? Math.round((reunited / totalItems) * 100) : 0;
    const pendingClaims = state.claims.filter(c => c.status === 'Pending').length;

    return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-in">
        <div class="mb-8">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide bg-indigo-100 text-indigo-700">Admin Console</span>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">Campus Overview &amp; Analytics</h1>
        </div>

        <!-- Admin KPIs -->
        <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-[11px] font-bold uppercase text-slate-400">Users / Reporters</div>
                <div class="text-2xl font-extrabold text-slate-900 mt-1">${state.users.length}</div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-[11px] font-bold uppercase text-slate-400">Active Lost</div>
                <div class="text-2xl font-extrabold text-rose-600 mt-1">${activeLost}</div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-[11px] font-bold uppercase text-slate-400">Active Found</div>
                <div class="text-2xl font-extrabold text-emerald-600 mt-1">${activeFound}</div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div class="text-[11px] font-bold uppercase text-slate-400">Pending Claims</div>
                <div class="text-2xl font-extrabold text-amber-500 mt-1">${pendingClaims}</div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm col-span-2 lg:col-span-1">
                <div class="text-[11px] font-bold uppercase text-slate-400">Reunited Rate</div>
                <div class="text-2xl font-extrabold text-brand-600 mt-1">${rate}%</div>
            </div>
        </div>

        <!-- Tabs -->
        <div class="inline-flex bg-slate-200/70 p-1 rounded-xl mb-6">
            <button onclick="state.adminTab='items'; renderApp()" class="px-4 py-2 rounded-lg text-xs font-bold ${state.adminTab==='items'?'bg-white text-slate-900 shadow-sm':'text-slate-600'}">All Items (${state.items.length})</button>
            <button onclick="state.adminTab='claims'; renderApp()" class="px-4 py-2 rounded-lg text-xs font-bold ${state.adminTab==='claims'?'bg-white text-slate-900 shadow-sm':'text-slate-600'}">All Claims (${state.claims.length})</button>
            <button onclick="state.adminTab='analytics'; renderApp()" class="px-4 py-2 rounded-lg text-xs font-bold ${state.adminTab==='analytics'?'bg-white text-slate-900 shadow-sm':'text-slate-600'}">Analytics</button>
        </div>

        ${state.adminTab === 'items' ? `
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
            <table class="w-full text-left text-sm">
                <thead class="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                    <tr>
                        <th class="px-5 py-3.5">Item</th>
                        <th class="px-5 py-3.5">Reporter</th>
                        <th class="px-5 py-3.5">Type</th>
                        <th class="px-5 py-3.5">Status</th>
                        <th class="px-5 py-3.5 text-right">Admin Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    ${state.items.map(i => `
                    <tr class="hover:bg-slate-50">
                        <td class="px-5 py-3.5 font-semibold text-slate-900">${escapeHTML(i.title)}</td>
                        <td class="px-5 py-3.5 text-xs text-slate-500">${escapeHTML(i.reporterName)}</td>
                        <td class="px-5 py-3.5">${getTypeBadge(i.type)}</td>
                        <td class="px-5 py-3.5">${getStatusBadge(i.status)}</td>
                        <td class="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                            <button onclick="toggleReunited('${i.id}')" class="text-xs font-bold text-emerald-600 hover:underline">${i.status==='Reunited'?'Reopen':'Mark Reunited'}</button>
                            <button onclick="deleteItem('${i.id}')" class="text-xs font-bold text-rose-600 hover:underline">Delete</button>
                        </td>
                    </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        ` : state.adminTab === 'claims' ? `
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
            <table class="w-full text-left text-sm">
                <thead class="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                    <tr>
                        <th class="px-5 py-3.5">Item</th>
                        <th class="px-5 py-3.5">Claimant</th>
                        <th class="px-5 py-3.5">Status</th>
                        <th class="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                    ${state.claims.map(c => `
                    <tr class="hover:bg-slate-50">
                        <td class="px-5 py-3.5 font-semibold text-slate-900">${escapeHTML(c.itemTitle)}</td>
                        <td class="px-5 py-3.5 text-xs text-slate-600">${escapeHTML(c.claimantName)}</td>
                        <td class="px-5 py-3.5 text-xs font-bold">${c.status}</td>
                        <td class="px-5 py-3.5 text-right space-x-2">
                            <button onclick="decideClaim('${c.id}', 'Approved')" class="text-xs font-bold text-emerald-600 hover:underline">Approve</button>
                            <button onclick="decideClaim('${c.id}', 'Rejected')" class="text-xs font-bold text-rose-600 hover:underline">Reject</button>
                        </td>
                    </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        ` : `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 class="font-bold text-slate-900 mb-4">Items by Category</h3>
                <canvas id="chart-category" height="220"></canvas>
            </div>
            <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 class="font-bold text-slate-900 mb-4">Lost vs Found vs Reunited</h3>
                <canvas id="chart-status" height="220"></canvas>
            </div>
        </div>
        `}
    </div>
    `;
}

function initAdminCharts() {
    if (state.adminTab !== 'analytics' || typeof Chart === 'undefined') return;
    const catCtx = document.getElementById('chart-category');
    const stCtx = document.getElementById('chart-status');
    if (!catCtx || !stCtx) return;

    const catCounts = CATEGORIES.map(c => state.items.filter(i => i.category === c).length);
    adminChartInstances.push(new Chart(catCtx, {
        type: 'bar',
        data: {
            labels: CATEGORIES,
            datasets: [{
                label: 'Reported Items',
                data: catCounts,
                backgroundColor: '#4F46E5',
                borderRadius: 6
            }]
        },
        options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
    }));

    const activeLost = state.items.filter(i => i.type === 'lost' && i.status !== 'Reunited').length;
    const activeFound = state.items.filter(i => i.type === 'found' && i.status !== 'Reunited').length;
    const reunited = state.items.filter(i => i.status === 'Reunited').length;
    adminChartInstances.push(new Chart(stCtx, {
        type: 'doughnut',
        data: {
            labels: ['Active Lost', 'Active Found', 'Reunited'],
            datasets: [{
                data: [activeLost, activeFound, reunited],
                backgroundColor: ['#EF4444', '#F59E0B', '#10B981']
            }]
        },
        options: { responsive: true }
    }));
}

// Initial Boot
window.onload = function() {
    renderApp();
};
