// Sample Products Data
const products = [
    { id: 1, name: "Wireless Bluetooth Headphones", price: 59.99, category: "electronics", rating: 5, emoji: "🎧" },
    { id: 2, name: "USB-C Charging Cable", price: 12.99, category: "electronics", rating: 4, emoji: "🔌" },
    { id: 3, name: "Portable Phone Charger 20000mAh", price: 24.99, category: "electronics", rating: 5, emoji: "🔋" },
    { id: 4, name: "4K Webcam with Microphone", price: 89.99, category: "electronics", rating: 5, emoji: "📹" },
    { id: 5, name: "Wireless Mouse and Keyboard Set", price: 39.99, category: "electronics", rating: 4, emoji: "🖱️" },
    
    { id: 6, name: "Cotton T-Shirt Pack (3-Pack)", price: 29.99, category: "clothing", rating: 4, emoji: "👕" },
    { id: 7, name: "Running Shoes Professional Series", price: 109.99, category: "clothing", rating: 5, emoji: "👟" },
    { id: 8, name: "Winter Hoodie Sweatshirt", price: 49.99, category: "clothing", rating: 4, emoji: "🧥" },
    { id: 9, name: "Denim Jeans Classic Fit", price: 59.99, category: "clothing", rating: 5, emoji: "👖" },
    { id: 10, name: "Athletic Socks 6-Pack", price: 14.99, category: "clothing", rating: 4, emoji: "🧦" },
    
    { id: 11, name: "The Great Gatsby - F. Scott Fitzgerald", price: 9.99, category: "books", rating: 5, emoji: "📚" },
    { id: 12, name: "JavaScript: The Definitive Guide", price: 49.99, category: "books", rating: 5, emoji: "📖" },
    { id: 13, name: "Atomic Habits - James Clear", price: 16.99, category: "books", rating: 5, emoji: "📕" },
    { id: 14, name: "1984 - George Orwell", price: 13.99, category: "books", rating: 5, emoji: "📘" },
    { id: 15, name: "The Catcher in the Rye", price: 10.99, category: "books", rating: 4, emoji: "📗" },
    
    { id: 16, name: "Stainless Steel Cookware Set (12-Piece)", price: 129.99, category: "home", rating: 5, emoji: "🍳" },
    { id: 17, name: "Non-Stick Frying Pan Set (3-Piece)", price: 34.99, category: "home", rating: 4, emoji: "🥘" },
    { id: 18, name: "LED Desk Lamp with USB Charging", price: 29.99, category: "home", rating: 5, emoji: "💡" },
    { id: 19, name: "Microfiber Bath Towel 6-Pack", price: 24.99, category: "home", rating: 4, emoji: "🛁" },
    { id: 20, name: "Coffee Maker Programmable 12-Cup", price: 79.99, category: "home", rating: 5, emoji: "☕" }
];

// State Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let filteredProducts = [...products];
let currentFilters = {
    category: 'all',
    maxPrice: 1000,
    minRating: 0,
    searchTerm: ''
};

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const ratingCheckboxes = document.querySelectorAll('.rating-checkbox');
const categoryButtons = document.querySelectorAll('.nav-item');
const clearFiltersBtn = document.getElementById('clearFilters');
const cartIcon = document.querySelector('.cart');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const resultsText = document.getElementById('resultsText');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderProducts();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', (e) => {
        currentFilters.searchTerm = e.target.value.toLowerCase();
        applyFilters();
    });

    // Price Range
    priceRange.addEventListener('input', (e) => {
        currentFilters.maxPrice = parseInt(e.target.value);
        priceValue.textContent = `$${currentFilters.maxPrice}`;
        applyFilters();
    });

    // Category Buttons
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilters.category = e.target.dataset.category;
            applyFilters();
        });
    });

    // Rating Checkboxes
    ratingCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const selectedRatings = Array.from(ratingCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => parseInt(cb.value));
            
            currentFilters.minRating = selectedRatings.length > 0 
                ? Math.min(...selectedRatings) 
                : 0;
            applyFilters();
        });
    });

    // Clear Filters
    clearFiltersBtn.addEventListener('click', () => {
        currentFilters = {
            category: 'all',
            maxPrice: 1000,
            minRating: 0,
            searchTerm: ''
        };
        
        searchInput.value = '';
        priceRange.value = 1000;
        priceValue.textContent = '$1000';
        ratingCheckboxes.forEach(cb => cb.checked = false);
        categoryButtons.forEach(b => b.classList.remove('active'));
        categoryButtons[0].classList.add('active');
        
        applyFilters();
    });

    // Cart Modal
    cartIcon.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) closeCart();
    });
}

// Apply Filters
function applyFilters() {
    filteredProducts = products.filter(product => {
        const categoryMatch = currentFilters.category === 'all' || product.category === currentFilters.category;
        const priceMatch = product.price <= currentFilters.maxPrice;
        const ratingMatch = product.rating >= currentFilters.minRating;
        const searchMatch = product.name.toLowerCase().includes(currentFilters.searchTerm);
        
        return categoryMatch && priceMatch && ratingMatch && searchMatch;
    });

    renderProducts();
    updateResultsInfo();
}

// Render Products
function renderProducts() {
    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">No products found. Try adjusting your filters.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const isInCart = cart.some(item => item.id === product.id);
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-rating">${'⭐'.repeat(product.rating)} (${product.rating})</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn ${isInCart ? 'added' : ''}" data-id="${product.id}">
                    ${isInCart ? '✓ In Cart' : 'Add to Cart'}
                </button>
            </div>
        `;

        const addBtn = productCard.querySelector('.add-to-cart-btn');
        addBtn.addEventListener('click', () => addToCart(product));

        productsGrid.appendChild(productCard);
    });
}

// Add to Cart
function addToCart(product) {
    const cartItem = cart.find(item => item.id === product.id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            quantity: 1
        });
    }

    saveCart();
    renderProducts();
    updateCartUI();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update Cart Quantity
function updateCartQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
        }
        updateCartUI();
    }
}

// Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    renderCart();
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        updateCartSummary();
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Cart Modal Functions
function openCart() {
    cartModal.classList.add('open');
}

function closeCart() {
    cartModal.classList.remove('open');
}

// Update Results Info
function updateResultsInfo() {
    const count = filteredProducts.length;
    let text = `Showing ${count} product${count !== 1 ? 's' : ''}`;

    if (currentFilters.category !== 'all') {
        text += ` in ${currentFilters.category}`;
    }

    if (currentFilters.searchTerm) {
        text += ` matching "${currentFilters.searchTerm}"`;
    }

    resultsText.textContent = text;
}

// Local Storage Functions
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    updateCartUI();
}
