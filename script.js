// Product Data - Menggunakan path lokal folder img/
const products = [
    { 
        id: '1', 
        name: 'Plastik Assoy Bening HD', 
        price: 15000, 
        category: 'plastik', 
        image: 'img/assoy.webp', // Sesuaikan nama file di folder img
        featured: true, 
        description: 'Plastik assoy kualitas premium, kuat dan tidak mudah sobek.' 
    },
    { 
        id: '2', 
        name: 'Gelas Cup 16oz (50pcs)', 
        price: 25000, 
        category: 'gelas', 
        image: 'img/cup16.webp', 
        featured: true, 
        description: 'Gelas plastik oz untuk minuman dingin, bening dan tebal.' 
    },
    { 
        id: '3', 
        name: 'Terpal Biru Orange A12', 
        price: 85000, 
        category: 'terpal', 
        image: 'img/terpal.webp', 
        featured: true, 
        description: 'Terpal kualitas A12, tahan air dan panas matahari.' 
    },
    { 
        id: '4', 
        name: 'Plastik Sampah Hitam Besar', 
        price: 12000, 
        category: 'plastik', 
        image: 'img/trashbag.jpg', 
        description: 'Plastik sampah ukuran jumbo, isi banyak dan hemat.' 
    },
    { 
        id: '5', 
        name: 'Gelas Cup 22oz Oval', 
        price: 35000, 
        category: 'gelas', 
        image: 'img/22oz oval.jpg', 
        description: 'Gelas cup kekinian model oval, cocok untuk boba.' 
    },
    { 
        id: '6', 
        name: 'Tali Rafia Gulung Besar', 
        price: 45000, 
        category: 'lain', 
        image: 'img/rafia gulung.jpg', 
        description: 'Tali rafia kuat untuk berbagai kebutuhan packing.' 
    },
    { 
        id: '7', 
        name: 'Plastik OPP Bening Seal', 
        price: 18000, 
        category: 'plastik', 
        image: 'img/opp seal.jpg', 
        description: 'Plastik OPP dengan lem seal, bening kristal.' 
    },
    { 
        id: '8', 
        name: 'Sedotan Steril (Pack)', 
        price: 8000, 
        category: 'lain', 
        image: 'img/sedotan steril.jpg', 
        description: 'Sedotan plastik bungkus kertas, lebih higienis.' 
    }
];

let currentCategory = 'all';
let searchQuery = '';

// Initialize Lucide Icons
lucide.createIcons();

// Format Currency
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

// Render Featured Slider
function renderFeatured() {
    const container = document.getElementById('featured-container');
    const featured = products.filter(p => p.featured);
    
    container.innerHTML = featured.map(p => `
        <div class="swiper-slide">
            <div class="group relative aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img src="${p.image}" alt="${p.name}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent"></div>
                <div class="absolute bottom-0 left-0 right-0 p-8">
                    <div class="flex items-center gap-2 mb-2">
                        <i data-lucide="star" size="14" class="text-yellow-400 fill-yellow-400"></i>
                        <span class="text-xs font-bold text-white/70 uppercase tracking-widest">Best Seller</span>
                    </div>
                    <h4 class="text-2xl font-bold text-white mb-2">${p.name}</h4>
                    <p class="text-white/60 text-sm mb-4 line-clamp-2">${p.description}</p>
                    <div class="flex items-center justify-between">
                        <span class="text-xl font-bold text-brand-secondary">${formatPrice(p.price)}</span>
                        <button class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-dark hover:bg-brand-primary hover:text-white transition-all">
                            <i data-lucide="shopping-bag" size="20"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

// Render Product Grid
function renderProducts() {
    const grid = document.getElementById('product-grid');
    const filtered = products.filter(p => {
        const matchesCat = currentCategory === 'all' || p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-20">
                <i data-lucide="package" size="48" class="mx-auto text-brand-dark/10 mb-4"></i>
                <p class="text-brand-dark/40 font-medium">Produk tidak ditemukan</p>
            </div>
        `;
    } else {
        grid.innerHTML = filtered.map(p => `
            <div class="bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all group reveal active">
                <div class="aspect-square rounded-2xl overflow-hidden mb-4 bg-brand-accent">
                    <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                </div>
                <div class="px-1">
                    <span class="text-[10px] font-bold text-brand-primary uppercase tracking-widest mb-1 block">${p.category}</span>
                    <h4 class="font-bold text-brand-dark mb-1 line-clamp-1">${p.name}</h4>
                    <p class="text-xs text-brand-dark/50 mb-3 line-clamp-2 h-8">${p.description}</p>
                    <div class="flex items-center justify-between">
                        <span class="font-bold text-brand-primary">${formatPrice(p.price)}</span>
                        <a href="https://wa.me/6287716640230?text=Halo Bintang Plastik, saya ingin tanya produk: ${p.name}" class="p-2 bg-brand-accent text-brand-primary rounded-xl hover:bg-brand-primary hover:text-white transition-colors">
                            <i data-lucide="message-circle" size="18"></i>
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }
    lucide.createIcons();
}

// Logic Functions
function filterCategory(cat) {
    currentCategory = cat;
    const buttons = document.querySelectorAll('.cat-filter-btn');
    buttons.forEach(btn => {
        if (btn.innerText.toLowerCase().includes(cat) || (cat === 'all' && btn.innerText === 'Semua')) {
            btn.classList.add('bg-brand-primary', 'text-white', 'shadow-lg', 'shadow-brand-primary/20');
            btn.classList.remove('bg-white', 'text-brand-dark');
        } else {
            btn.classList.remove('bg-brand-primary', 'text-white', 'shadow-lg', 'shadow-brand-primary/20');
            btn.classList.add('bg-white', 'text-brand-dark');
        }
    });
    renderProducts();
}

function handleSearch() {
    searchQuery = document.getElementById('search-input').value;
    renderProducts();
}

function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    menu.classList.toggle('hidden');
    const isHidden = menu.classList.contains('hidden');
    icon.setAttribute('data-lucide', isHidden ? 'menu' : 'x');
    lucide.createIcons();
}

// Scroll Effects
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) {
        navbar.classList.add('glass', 'py-3', 'shadow-sm');
        navbar.classList.remove('py-5');
    } else {
        navbar.classList.remove('glass', 'py-3', 'shadow-sm');
        navbar.classList.add('py-5');
    }

    // Reveal on scroll
    document.querySelectorAll('.reveal').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
            el.classList.add('active');
        }
    });
});

// Initial Load
window.onload = () => {
    renderFeatured();
    renderProducts();
    
    // Initialize Swiper
    new Swiper(".featuredSwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        },
    });

    // Trigger initial reveal
    window.dispatchEvent(new Event('scroll'));
};