// ===== Data =====
const categories = [
    { id: 'beaute', name: 'Beauté', icon: '💄', count: '85 produits' },
    { id: 'parfum', name: 'Parfums', icon: '🌸', count: '42 produits' },
    { id: 'montre', name: 'Montres', icon: '⌚', count: '36 produits' },
    { id: 'bijoux', name: 'Bijoux', icon: '💎', count: '68 produits' },
    { id: 'sac', name: 'Sacs', icon: '👜', count: '54 produits' },
    { id: 'vetement', name: 'Vêtements', icon: '👗', count: '120 produits' },
    { id: 'chaussure', name: 'Chaussures', icon: '👠', count: '78 produits' }
];

const products = [
    // Beauté
    { id: 1, name: 'Sérum Vitamine C Ultra', category: 'beaute', price: 29.90, oldPrice: 39.90, emoji: '✨', badge: '-25%' },
    { id: 2, name: 'Crème Hydratante Nuit', category: 'beaute', price: 34.50, emoji: '🌙', badge: 'Nouveau' },
    { id: 3, name: 'Rouge à Lèvres Caméléon', category: 'beaute', price: 18.90, emoji: '💋' },
    { id: 4, name: 'Palette Yeux Nude', category: 'beaute', price: 42.00, emoji: '🎨' },
    // Parfums
    { id: 5, name: 'Eau de Parfum Mystère', category: 'parfum', price: 79.00, oldPrice: 95.00, emoji: '🌺', badge: '-17%' },
    { id: 6, name: 'Cologne Fraîcheur Bois', category: 'parfum', price: 65.00, emoji: '🌲' },
    { id: 7, name: 'Parfum Fleur de Nuit', category: 'parfum', price: 89.00, emoji: '🌹', badge: 'Nouveau' },
    // Montres
    { id: 8, name: 'Montre Classique Or', category: 'montre', price: 249.00, emoji: '⌚' },
    { id: 9, name: 'Chronographe Sport', category: 'montre', price: 189.00, oldPrice: 229.00, emoji: '⏱️', badge: '-17%' },
    { id: 10, name: 'Montre Minimaliste', category: 'montre', price: 159.00, emoji: '🕐', badge: 'Nouveau' },
    // Bijoux
    { id: 11, name: 'Collier Pendentif Lune', category: 'bijoux', price: 45.00, emoji: '🌙' },
    { id: 12, name: 'Boucles d\'Oreilles Perle', category: 'bijoux', price: 32.00, emoji: '👂' },
    { id: 13, name: 'Bracelet Chaîne Or', category: 'bijoux', price: 58.00, oldPrice: 72.00, emoji: '💫', badge: '-19%' },
    { id: 14, name: 'Bague Solitaire', category: 'bijoux', price: 95.00, emoji: '💍', badge: 'Nouveau' },
    // Sacs
    { id: 15, name: 'Sac à Main Cuir', category: 'sac', price: 129.00, emoji: '👜' },
    { id: 16, name: 'Sac Bandoulière Élégant', category: 'sac', price: 89.00, oldPrice: 110.00, emoji: '👛', badge: '-19%' },
    { id: 17, name: 'Pochette Soirée', category: 'sac', price: 55.00, emoji: '🎒', badge: 'Nouveau' },
    // Vêtements
    { id: 18, name: 'Robe Été Fleurie', category: 'vetement', price: 79.00, emoji: '👗' },
    { id: 19, name: 'Blazer Tailleur', category: 'vetement', price: 145.00, oldPrice: 179.00, emoji: '🧥', badge: '-19%' },
    { id: 20, name: 'Chemise Soie Premium', category: 'vetement', price: 95.00, emoji: '👔', badge: 'Nouveau' },
    // Chaussures
    { id: 21, name: 'Escarpins Classiques', category: 'chaussure', price: 89.00, emoji: '👠' },
    { id: 22, name: 'Baskets Urbaines', category: 'chaussure', price: 110.00, oldPrice: 135.00, emoji: '👟', badge: '-18%' },
    { id: 23, name: 'Bottines Cuir', category: 'chaussure', price: 159.00, emoji: '🥾', badge: 'Nouveau' }
];

const categoryNames = {
    beaute: 'Beauté',
    parfum: 'Parfums',
    montre: 'Montres',
    bijoux: 'Bijoux',
    sac: 'Sacs',
    vetement: 'Vêtements',
    chaussure: 'Chaussures'
};

// ===== State =====
let cart = JSON.parse(localStorage.getItem('cameleon-cart')) || [];
let currentFilter = 'all';

// ===== DOM Elements =====
const categoriesGrid = document.getElementById('categories-grid');
const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const searchBtn = document.getElementById('search-btn');
const searchOverlay = document.getElementById('search-overlay');
const closeSearch = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
const toast = document.getElementById('toast');

// ===== Render Categories =====
function renderCategories() {
    categoriesGrid.innerHTML = categories.map(cat => `
        <div class="category-card" data-category="${cat.id}">
            <span class="category-icon">${cat.icon}</span>
            <h3>${cat.name}</h3>
            <p>${cat.count}</p>
        </div>
    `).join('');

    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const catId = card.dataset.category;
            currentFilter = catId;
            updateFilters();
            renderProducts();
            document.getElementById('produits').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ===== Render Products =====
function renderProducts(filter = currentFilter, searchTerm = '') {
    let filtered = products;

    if (filter !== 'all') {
        filtered = filtered.filter(p => p.category === filter);
    }

    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(term) ||
            categoryNames[p.category].toLowerCase().includes(term)
        );
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-light);padding:40px 0;">Aucun produit trouvé</p>`;
        return;
    }

    productsGrid.innerHTML = filtered.map(p => `
        <div class="product-card" data-id="${p.id}">
            <div class="product-image">
                ${p.emoji}
                ${p.badge ? `<span class="product-badge ${p.badge === 'Nouveau' ? 'new' : ''}">${p.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${categoryNames[p.category]}</div>
                <h3 class="product-name">${p.name}</h3>
                <div class="product-price">
                    <div>
                        <span class="price">${formatPrice(p.price)}</span>
                        ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
                    </div>
                    <button class="add-to-cart" data-id="${p.id}" aria-label="Ajouter au panier">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(parseInt(btn.dataset.id));
        });
    });
}

// ===== Filters =====
function updateFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === currentFilter);
    });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        updateFilters();
        renderProducts();
    });
});

// ===== Cart Functions =====
function formatPrice(price) {
    return price.toFixed(2).replace('.', ',') + ' €';
}

function saveCart() {
    localStorage.setItem('cameleon-cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
    }

    saveCart();
    showToast(`${product.name} ajouté au panier`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

function updateQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
    }
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartTotal.textContent = formatPrice(total);

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="cart-empty">Votre panier est vide</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-emoji">${item.emoji}</div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span class="price">${formatPrice(item.price)}</span>
                <div class="cart-item-qty">
                    <button onclick="updateQty(${item.id}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

// ===== Toast =====
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== Cart Sidebar =====
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

closeCart.addEventListener('click', closeCartSidebar);
overlay.addEventListener('click', closeCartSidebar);

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

// ===== Search =====
searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    searchInput.focus();
});

closeSearch.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    renderProducts();
});

searchInput.addEventListener('input', () => {
    renderProducts(currentFilter, searchInput.value);
});

// ===== Mobile Menu =====
menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ===== Header Scroll =====
window.addEventListener('scroll', () => {
    document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Forms =====
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Merci pour votre inscription !');
    e.target.reset();
});

document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message envoyé avec succès !');
    e.target.reset();
});

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Votre panier est vide');
        return;
    }
    showToast('Commande en cours de traitement...');
    setTimeout(() => {
        cart = [];
        saveCart();
        closeCartSidebar();
        showToast('Merci pour votre commande !');
    }, 1500);
});

// ===== Init =====
renderCategories();
renderProducts();
updateCartUI();

// Make functions global for inline onclick
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;