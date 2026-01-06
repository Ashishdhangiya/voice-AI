// Global variables and state management
let products = [];
let cart = [];
let savedItems = [];
let currentUser = null;
let orders = [];
let currentPage = 1;
let itemsPerPage = 12;
let filteredProducts = [];
let isVoiceListening = false;
let speechRecognition = null;
let currentProductId = null;
let selectedRating = 0;

// Sample product data
const sampleProducts = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        price: 1199.99,
        category: "electronics",
        image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.8,
        reviews: 1248,
        description: "The most advanced iPhone yet with titanium design, A17 Pro chip, and pro camera system."
    },
    {
        id: 2,
        name: "MacBook Pro 16-inch",
        price: 2499.99,
        category: "electronics",
        image: "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.9,
        reviews: 892,
        description: "Supercharged by M3 Pro and M3 Max chips for demanding workflows and stunning visuals."
    },
    {
        id: 3,
        name: "Wireless Headphones",
        price: 299.99,
        category: "electronics",
        image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.6,
        reviews: 2156,
        description: "Premium noise-canceling headphones with 30-hour battery life and spatial audio."
    },
    {
        id: 4,
        name: "Designer Jacket",
        price: 189.99,
        category: "clothing",
        image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.4,
        reviews: 567,
        description: "Stylish and comfortable designer jacket perfect for any season."
    },
    {
        id: 5,
        name: "Running Shoes",
        price: 149.99,
        category: "clothing",
        image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.7,
        reviews: 1834,
        description: "High-performance running shoes with advanced cushioning and breathable design."
    },
    {
        id: 6,
        name: "Programming JavaScript",
        price: 49.99,
        category: "books",
        image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.5,
        reviews: 423,
        description: "Complete guide to modern JavaScript programming with practical examples."
    },
    {
        id: 7,
        name: "Smart Coffee Maker",
        price: 179.99,
        category: "home",
        image: "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.3,
        reviews: 756,
        description: "WiFi-enabled coffee maker with programmable brewing and smartphone control."
    },
    {
        id: 8,
        name: "Yoga Mat Premium",
        price: 79.99,
        category: "home",
        image: "https://images.pexels.com/photos/4327024/pexels-photo-4327024.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.6,
        reviews: 1298,
        description: "Eco-friendly yoga mat with superior grip and cushioning for all practice levels."
    },
    {
        id: 9,
        name: "Gaming Keyboard",
        price: 129.99,
        category: "electronics",
        image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.8,
        reviews: 2341,
        description: "Mechanical gaming keyboard with RGB backlighting and programmable keys."
    },
    {
        id: 10,
        name: "Casual T-Shirt",
        price: 24.99,
        category: "clothing",
        image: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.2,
        reviews: 945,
        description: "Comfortable cotton t-shirt available in multiple colors and sizes."
    },
    {
        id: 11,
        name: "4K Smart TV",
        price: 899.99,
        category: "electronics",
        image: "https://images.pexels.com/photos/1201994/pexels-photo-1201994.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.7,
        reviews: 1567,
        description: "55-inch 4K Ultra HD Smart TV with HDR and built-in streaming apps."
    },
    {
        id: 12,
        name: "Home Cookbook",
        price: 29.99,
        category: "books",
        image: "https://images.pexels.com/photos/1659429/pexels-photo-1659429.jpeg?auto=compress&cs=tinysrgb&w=400",
        rating: 4.4,
        reviews: 678,
        description: "Collection of easy and delicious home-cooked recipes for every occasion."
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load data from localStorage
    loadUserData();
    loadCartData();
    loadOrderData();
    
    // Initialize products
    products = [...sampleProducts];
    filteredProducts = [...products];
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize voice recognition
    initializeVoiceRecognition();
    
    // Render initial content
    showSection('home');
    renderFeaturedProducts();
    updateCartUI();
    updateUserUI();
    
    console.log('🚀 ShopSmart initialized successfully!');
}

// Event Listeners Setup
function setupEventListeners() {
    // Navigation
    document.getElementById('cartToggle').addEventListener('click', () => showSection('cart'));
    document.getElementById('userMenuToggle').addEventListener('click', () => showSection('account'));
    
    // Category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.category;
            filterByCategory(category);
            showSection('products');
        });
    });
    
    // Search functionality
    setupSearchListeners();
    
    // Filter listeners
    setupFilterListeners();
    
    // Cart functionality
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (!currentUser) {
            showSection('account');
            return;
        }
        showSection('checkout');
        renderCheckoutSummary();
    });
    
    // Checkout form
    setupCheckoutListeners();
    
    // Authentication
    setupAuthListeners();
    
    // Product modal
    setupModalListeners();
    
    // Voice assistant
    document.getElementById('voiceToggle').addEventListener('click', toggleVoiceAssistant);
}

// Search Functionality
function setupSearchListeners() {
    const searchInput = document.getElementById('searchInput');
    const mobileSearchInput = document.getElementById('mobileSearchInput');
    
    [searchInput, mobileSearchInput].forEach(input => {
        if (input) {
            input.addEventListener('input', handleSearchInput);
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    performSearch(e.target.value);
                }
            });
        }
    });
    
    // Close suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.relative')) {
            hideSuggestions();
        }
    });
}

function handleSearchInput(e) {
    const query = e.target.value.trim();
    const suggestionsContainer = e.target.nextElementSibling;
    
    if (query.length < 2) {
        hideSuggestions();
        return;
    }
    
    // Generate intelligent suggestions
    const suggestions = generateSearchSuggestions(query);
    showSuggestions(suggestions, suggestionsContainer);
}

function generateSearchSuggestions(query) {
    const suggestions = [];
    const queryLower = query.toLowerCase();
    
    // Product name matches
    products.forEach(product => {
        if (product.name.toLowerCase().includes(queryLower)) {
            suggestions.push({
                type: 'product',
                text: product.name,
                action: () => showProductModal(product.id)
            });
        }
    });
    
    // Category matches
    const categories = ['electronics', 'clothing', 'books', 'home'];
    categories.forEach(category => {
        if (category.includes(queryLower)) {
            suggestions.push({
                type: 'category',
                text: `Shop ${category.charAt(0).toUpperCase() + category.slice(1)}`,
                action: () => {
                    filterByCategory(category);
                    showSection('products');
                }
            });
        }
    });
    
    // Smart suggestions using simulated Grok API
    if (queryLower.includes('cheap') || queryLower.includes('budget')) {
        suggestions.push({
            type: 'smart',
            text: 'Budget-friendly items under $50',
            action: () => filterByPriceRange(0, 50)
        });
    }
    
    return suggestions.slice(0, 5);
}

function showSuggestions(suggestions, container) {
    if (!container) return;
    
    container.innerHTML = '';
    
    if (suggestions.length === 0) {
        container.classList.add('hidden');
        return;
    }
    
    suggestions.forEach(suggestion => {
        const div = document.createElement('div');
        div.className = 'search-suggestion';
        div.textContent = suggestion.text;
        div.addEventListener('click', () => {
            suggestion.action();
            hideSuggestions();
        });
        container.appendChild(div);
    });
    
    container.classList.remove('hidden');
}

function hideSuggestions() {
    document.querySelectorAll('#searchSuggestions, #mobileSearchSuggestions').forEach(el => {
        el.classList.add('hidden');
    });
}

function performSearch(query) {
    if (!query.trim()) return;
    
    filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
    
    currentPage = 1;
    showSection('products');
    renderProducts();
    hideSuggestions();
}

// Filter Functionality
function setupFilterListeners() {
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('priceFilter').addEventListener('input', updatePriceDisplay);
    document.getElementById('priceFilter').addEventListener('change', applyFilters);
    document.getElementById('ratingFilter').addEventListener('change', applyFilters);
    document.getElementById('sortFilter').addEventListener('change', applyFilters);
}

function updatePriceDisplay() {
    const priceValue = document.getElementById('priceFilter').value;
    document.getElementById('priceValue').textContent = priceValue;
}

function applyFilters() {
    const category = document.getElementById('categoryFilter').value;
    const maxPrice = parseFloat(document.getElementById('priceFilter').value);
    const minRating = parseFloat(document.getElementById('ratingFilter').value);
    const sortBy = document.getElementById('sortFilter').value;
    
    filteredProducts = products.filter(product => {
        const categoryMatch = !category || product.category === category;
        const priceMatch = product.price <= maxPrice;
        const ratingMatch = product.rating >= minRating;
        
        return categoryMatch && priceMatch && ratingMatch;
    });
    
    // Apply sorting
    sortProducts(sortBy);
    
    currentPage = 1;
    renderProducts();
}

function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    applyFilters();
}

function filterByPriceRange(min, max) {
    document.getElementById('priceFilter').value = max;
    updatePriceDisplay();
    applyFilters();
}

function sortProducts(sortBy) {
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'featured':
        default:
            filteredProducts.sort((a, b) => b.reviews - a.reviews);
            break;
    }
}

// Product Rendering
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    const featured = products.sort((a, b) => b.rating - a.rating).slice(0, 4);
    
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

function renderProducts() {
    const container = document.getElementById('productsGrid');
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageProducts = filteredProducts.slice(startIndex, endIndex);
    
    container.innerHTML = pageProducts.map(product => createProductCard(product)).join('');
    renderPagination();
}

function createProductCard(product) {
    const stars = generateStarRating(product.rating);
    
    return `
        <div class="product-card bg-white rounded-lg shadow-md overflow-hidden fade-in">
            <img src="${product.image}" alt="${product.name}" 
                 class="w-full h-48 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                 onclick="showProductModal(${product.id})">
            <div class="p-4">
                <h3 class="font-semibold text-gray-800 mb-2 cursor-pointer hover:text-primary transition-colors"
                    onclick="showProductModal(${product.id})">${product.name}</h3>
                <div class="flex items-center mb-2">
                    <div class="flex text-sm text-yellow-400 mr-1">${stars}</div>
                    <span class="text-sm text-gray-600">(${product.reviews})</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-xl font-bold text-primary">$${product.price.toFixed(2)}</span>
                    <button onclick="addToCart(${product.id})" 
                            class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-semibold">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

function generateStarRating(rating, interactive = false) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        stars += interactive ? 
            `<button class="star-btn text-yellow-400 text-xl" data-rating="${i + 1}">★</button>` :
            '<span class="star-filled">★</span>';
    }
    
    // Half star
    if (hasHalfStar && !interactive) {
        stars += '<span class="star-filled">☆</span>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        stars += interactive ?
            `<button class="star-btn text-gray-300 hover:text-yellow-400 text-xl" data-rating="${fullStars + i + 1}">★</button>` :
            '<span class="star-empty">☆</span>';
    }
    
    return stars;
}

function renderPagination() {
    const container = document.getElementById('pagination').querySelector('nav');
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }
    
    let pagination = '';
    
    // Previous button
    if (currentPage > 1) {
        pagination += `<button onclick="changePage(${currentPage - 1})" class="px-3 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Previous</button>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const isActive = i === currentPage;
        pagination += `<button onclick="changePage(${i})" class="px-3 py-2 ${isActive ? 'bg-primary text-white' : 'bg-white border border-gray-300'} rounded-md hover:bg-blue-50">${i}</button>`;
    }
    
    // Next button
    if (currentPage < totalPages) {
        pagination += `<button onclick="changePage(${currentPage + 1})" class="px-3 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Next</button>`;
    }
    
    container.innerHTML = pagination;
}

function changePage(page) {
    currentPage = page;
    renderProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Cart Management
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    saveCartData();
    updateCartUI();
    showNotification(`${product.name} added to cart!`, 'success');
    
    // Voice feedback
    if ('speechSynthesis' in window) {
        speak(`${product.name} added to cart`);
    }
}

function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        const item = cart[itemIndex];
        cart.splice(itemIndex, 1);
        saveCartData();
        updateCartUI();
        renderCartItems();
        showNotification(`${item.name} removed from cart!`, 'info');
    }
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item && quantity > 0) {
        item.quantity = quantity;
        saveCartData();
        updateCartUI();
        renderCartItems();
    } else if (quantity <= 0) {
        removeFromCart(productId);
    }
}

function saveForLater(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        const item = cart.splice(itemIndex, 1)[0];
        savedItems.push(item);
        saveCartData();
        updateCartUI();
        renderCartItems();
        renderSavedItems();
        showNotification(`${item.name} saved for later!`, 'info');
    }
}

function moveToCart(productId) {
    const itemIndex = savedItems.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        const item = savedItems.splice(itemIndex, 1)[0];
        cart.push(item);
        saveCartData();
        updateCartUI();
        renderCartItems();
        renderSavedItems();
        showNotification(`${item.name} moved to cart!`, 'success');
    }
}

function updateCartUI() {
    const cartBadge = document.getElementById('cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
        cartBadge.textContent = totalItems;
        cartBadge.classList.remove('hidden');
        cartBadge.classList.add('cart-badge-animate');
        setTimeout(() => cartBadge.classList.remove('cart-badge-animate'), 500);
    } else {
        cartBadge.classList.add('hidden');
    }
    
    renderCartItems();
    updateCartSummary();
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8">
                <p class="text-gray-500 mb-4">Your cart is empty</p>
                <button onclick="showSection('home')" class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                    Continue Shopping
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4">
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
            <div class="flex-1">
                <h3 class="font-semibold text-gray-800">${item.name}</h3>
                <p class="text-gray-600 text-sm">${item.category}</p>
                <p class="text-primary font-bold">$${item.price.toFixed(2)}</p>
            </div>
            <div class="flex items-center space-x-2">
                <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" 
                        class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
                    -
                </button>
                <span class="w-8 text-center font-semibold">${item.quantity}</span>
                <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" 
                        class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
                    +
                </button>
            </div>
            <div class="flex flex-col space-y-2">
                <button onclick="saveForLater(${item.id})" 
                        class="text-sm text-primary hover:underline">
                    Save for Later
                </button>
                <button onclick="removeFromCart(${item.id})" 
                        class="text-sm text-red-600 hover:underline">
                    Remove
                </button>
            </div>
        </div>
    `).join('');
}

function renderSavedItems() {
    const container = document.getElementById('savedItemsList');
    const savedSection = document.getElementById('savedItems');
    
    if (savedItems.length === 0) {
        savedSection.classList.add('hidden');
        return;
    }
    
    savedSection.classList.remove('hidden');
    container.innerHTML = savedItems.map(item => `
        <div class="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4">
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
            <div class="flex-1">
                <h3 class="font-semibold text-gray-800">${item.name}</h3>
                <p class="text-gray-600 text-sm">${item.category}</p>
                <p class="text-primary font-bold">$${item.price.toFixed(2)}</p>
            </div>
            <div class="flex flex-col space-y-2">
                <button onclick="moveToCart(${item.id})" 
                        class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                    Move to Cart
                </button>
                <button onclick="removeFromSaved(${item.id})" 
                        class="text-sm text-red-600 hover:underline">
                    Remove
                </button>
            </div>
        </div>
    `).join('');
}

function removeFromSaved(productId) {
    const itemIndex = savedItems.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        const item = savedItems.splice(itemIndex, 1)[0];
        saveCartData();
        renderSavedItems();
        showNotification(`${item.name} removed from saved items!`, 'info');
    }
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxRate = 0.08; // 8% tax
    const tax = subtotal * taxRate;
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + tax + shipping;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Checkout Process
function setupCheckoutListeners() {
    document.getElementById('nextToDelivery').addEventListener('click', proceedToDelivery);
    document.getElementById('backToShipping').addEventListener('click', backToShipping);
    document.getElementById('nextToReview').addEventListener('click', proceedToReview);
    document.getElementById('backToDelivery').addEventListener('click', backToDelivery);
    document.getElementById('checkoutForm').addEventListener('submit', submitOrder);
}

function proceedToDelivery() {
    if (validateShippingForm()) {
        showCheckoutStep('delivery');
    }
}

function proceedToReview() {
    showCheckoutStep('review');
    renderOrderReview();
}

function backToShipping() {
    showCheckoutStep('shipping');
}

function backToDelivery() {
    showCheckoutStep('delivery');
}

function showCheckoutStep(step) {
    // Hide all steps
    document.querySelectorAll('#shippingStep, #deliveryStep, #reviewStep').forEach(el => {
        el.classList.add('hidden');
    });
    
    // Update step indicators
    const steps = {
        shipping: { num: 1, next: 2, last: 3 },
        delivery: { num: 2, next: 3, last: 1 },
        review: { num: 3, next: 1, last: 2 }
    };
    
    document.querySelectorAll('#step2, #step3').forEach((el, index) => {
        el.classList.remove('bg-primary', 'text-white');
        el.classList.add('bg-gray-300', 'text-gray-600');
        el.nextElementSibling.classList.add('text-gray-600');
    });
    
    if (step === 'delivery' || step === 'review') {
        const step2 = document.getElementById('step2');
        step2.classList.remove('bg-gray-300', 'text-gray-600');
        step2.classList.add('bg-primary', 'text-white');
        step2.nextElementSibling.classList.remove('text-gray-600');
    }
    
    if (step === 'review') {
        const step3 = document.getElementById('step3');
        step3.classList.remove('bg-gray-300', 'text-gray-600');
        step3.classList.add('bg-primary', 'text-white');
        step3.nextElementSibling.classList.remove('text-gray-600');
    }
    
    // Show current step
    document.getElementById(step + 'Step').classList.remove('hidden');
}

function validateShippingForm() {
    const fields = [
        { id: 'firstName', name: 'First Name' },
        { id: 'lastName', name: 'Last Name' },
        { id: 'email', name: 'Email' },
        { id: 'address', name: 'Address' },
        { id: 'city', name: 'City' },
        { id: 'zipCode', name: 'ZIP Code' }
    ];
    
    let isValid = true;
    
    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.id + 'Error');
        const value = input.value.trim();
        
        // Clear previous errors
        input.classList.remove('error-input');
        error.classList.add('hidden');
        error.textContent = '';
        
        // Validate
        if (!value) {
            showFieldError(input, error, `${field.name} is required`);
            isValid = false;
        } else if (field.id === 'email' && !isValidEmail(value)) {
            showFieldError(input, error, 'Please enter a valid email address');
            isValid = false;
        } else if (field.id === 'zipCode' && !/^\d{6}$/.test(value)) {
            showFieldError(input, error, 'Please enter a valid 6-digit ZIP code');
            isValid = false;
        }
    });
    
    return isValid;
}

function showFieldError(input, errorElement, message) {
    input.classList.add('error-input');
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function renderCheckoutSummary() {
    const container = document.getElementById('checkoutSummary');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + tax + shipping;
    
    container.innerHTML = `
        <div class="space-y-2 text-sm">
            <div class="space-y-2 mb-4 max-h-48 overflow-y-auto">
                ${cart.map(item => `
                    <div class="flex justify-between items-center py-2 border-b">
                        <div class="flex-1">
                            <p class="font-medium text-xs">${item.name}</p>
                            <p class="text-gray-500 text-xs">Qty: ${item.quantity}</p>
                        </div>
                        <span class="text-xs">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="flex justify-between">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="flex justify-between">
                <span>Tax:</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="flex justify-between">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
            </div>
            <hr class="my-2">
            <div class="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
        </div>
    `;
}

function renderOrderReview() {
    const container = document.getElementById('reviewContent');
    const deliveryOption = document.querySelector('input[name="delivery"]:checked').value;
    const deliveryLabels = {
        standard: 'Standard Delivery (5-7 business days) - Free',
        express: 'Express Delivery (2-3 business days) - $9.99',
        overnight: 'Overnight Delivery (Next business day) - $24.99'
    };
    
    container.innerHTML = `
        <div class="space-y-6">
            <div>
                <h4 class="font-semibold mb-2">Shipping Address</h4>
                <div class="bg-gray-50 rounded p-3 text-sm">
                    <p>${document.getElementById('firstName').value} ${document.getElementById('lastName').value}</p>
                    <p>${document.getElementById('address').value}</p>
                    <p>${document.getElementById('city').value}, ${document.getElementById('zipCode').value}</p>
                    <p>${document.getElementById('email').value}</p>
                </div>
            </div>
            
            <div>
                <h4 class="font-semibold mb-2">Delivery Method</h4>
                <div class="bg-gray-50 rounded p-3 text-sm">
                    <p>${deliveryLabels[deliveryOption]}</p>
                </div>
            </div>
            
            <div>
                <h4 class="font-semibold mb-2">Order Items</h4>
                <div class="space-y-2">
                    ${cart.map(item => `
                        <div class="flex justify-between items-center py-2 border-b">
                            <div class="flex items-center space-x-3">
                                <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded">
                                <div>
                                    <p class="font-medium text-sm">${item.name}</p>
                                    <p class="text-gray-500 text-xs">Qty: ${item.quantity}</p>
                                </div>
                            </div>
                            <span class="font-semibold">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function submitOrder(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showNotification('Please log in to complete your order', 'error');
        return;
    }
    
    // Generate order
    const orderId = generateOrderId();
    const deliveryOption = document.querySelector('input[name="delivery"]:checked').value;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const shippingCost = deliveryOption === 'express' ? 9.99 : deliveryOption === 'overnight' ? 24.99 : 0;
    const total = subtotal + tax + shippingCost;
    
    const order = {
        id: orderId,
        userId: currentUser.email,
        date: new Date().toISOString(),
        items: [...cart],
        shippingAddress: {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            zipCode: document.getElementById('zipCode').value
        },
        delivery: deliveryOption,
        subtotal: subtotal,
        tax: tax,
        shipping: shippingCost,
        total: total,
        status: 'confirmed'
    };
    
    // Save order
    orders.push(order);
    saveOrderData();
    
    // Clear cart
    cart = [];
    saveCartData();
    updateCartUI();
    
    // Show confirmation
    showOrderConfirmation(order);
    
    // Voice feedback
    if ('speechSynthesis' in window) {
        speak(`Order confirmed! Your order ID is ${orderId}`);
    }
}

function generateOrderId() {
    return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4).toUpperCase();
}

function showOrderConfirmation(order) {
    document.getElementById('orderIdDisplay').textContent = order.id;
    
    const detailsContainer = document.getElementById('orderConfirmationDetails');
    detailsContainer.innerHTML = `
        <div class="space-y-4">
            <div class="flex justify-between">
                <span>Items:</span>
                <span>${order.items.reduce((sum, item) => sum + item.quantity, 0)} items</span>
            </div>
            <div class="flex justify-between">
                <span>Total:</span>
                <span class="font-bold">$${order.total.toFixed(2)}</span>
            </div>
            <div class="flex justify-between">
                <span>Delivery:</span>
                <span>${order.delivery.charAt(0).toUpperCase() + order.delivery.slice(1)}</span>
            </div>
            <div class="flex justify-between">
                <span>Estimated Delivery:</span>
                <span>${getEstimatedDelivery(order.delivery)}</span>
            </div>
        </div>
    `;
    
    document.getElementById('orderConfirmationModal').classList.remove('hidden');
    
    // Close modal listener
    document.getElementById('closeOrderConfirmation').onclick = () => {
        document.getElementById('orderConfirmationModal').classList.add('hidden');
        showSection('home');
    };
}

function getEstimatedDelivery(deliveryType) {
    const today = new Date();
    let deliveryDays = 5; // Standard
    
    if (deliveryType === 'express') {
        deliveryDays = 3;
    } else if (deliveryType === 'overnight') {
        deliveryDays = 1;
    }
    
    const deliveryDate = new Date(today.getTime() + (deliveryDays * 24 * 60 * 60 * 1000));
    return deliveryDate.toLocaleDateString();
}

// Authentication System
function setupAuthListeners() {
    document.getElementById('showRegister').addEventListener('click', () => {
        document.getElementById('loginForm').classList.add('hidden');
        document.getElementById('registerForm').classList.remove('hidden');
    });
    
    document.getElementById('showLogin').addEventListener('click', () => {
        document.getElementById('registerForm').classList.add('hidden');
        document.getElementById('loginForm').classList.remove('hidden');
    });
    
    document.getElementById('loginFormElement').addEventListener('submit', handleLogin);
    document.getElementById('registerFormElement').addEventListener('submit', handleRegister);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('showOrders').addEventListener('click', showOrderHistory);
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserUI();
        showNotification(`Welcome back, ${user.name}!`, 'success');
        
        // Voice welcome
        if ('speechSynthesis' in window) {
            speak(`Welcome back, ${user.name}`);
        }
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    
    if (!name || !email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 8) {
        showNotification('Password must be at least 8 characters long', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showNotification('An account with this email already exists', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    updateUserUI();
    showNotification(`Welcome to ShopSmart, ${name}!`, 'success');
    
    // Voice welcome
    if ('speechSynthesis' in window) {
        speak(`Welcome to ShopSmart, ${name}`);
    }
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
    showSection('home');
    showNotification('Logged out successfully', 'info');
}

function updateUserUI() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const userDashboard = document.getElementById('userDashboard');
    const userName = document.getElementById('userName');
    
    if (currentUser) {
        loginForm.classList.add('hidden');
        registerForm.classList.add('hidden');
        userDashboard.classList.remove('hidden');
        userName.textContent = currentUser.name;
    } else {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        userDashboard.classList.add('hidden');
    }
}

function showOrderHistory() {
    const orderHistory = document.getElementById('orderHistory');
    const ordersList = document.getElementById('ordersList');
    
    const userOrders = orders.filter(order => order.userId === currentUser.email);
    
    if (userOrders.length === 0) {
        ordersList.innerHTML = `
            <div class="text-center py-8">
                <p class="text-gray-500 mb-4">No orders found</p>
                <button onclick="showSection('home')" class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                    Start Shopping
                </button>
            </div>
        `;
    } else {
        ordersList.innerHTML = userOrders.map(order => `
            <div class="bg-white rounded-lg shadow-md p-6">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="font-bold text-lg">Order ${order.id}</h3>
                        <p class="text-gray-600 text-sm">${new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-primary text-lg">$${order.total.toFixed(2)}</p>
                        <span class="inline-block bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                            ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                    </div>
                </div>
                
                <div class="space-y-2 mb-4">
                    ${order.items.map(item => `
                        <div class="flex items-center space-x-3 py-2 border-b last:border-b-0">
                            <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded">
                            <div class="flex-1">
                                <p class="font-medium text-sm">${item.name}</p>
                                <p class="text-gray-500 text-xs">Qty: ${item.quantity}</p>
                            </div>
                            <span class="font-semibold text-sm">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="flex space-x-4">
                    <button onclick="reorderItems('${order.id}')" class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                        Reorder
                    </button>
                    <button onclick="showOrderDetails('${order.id}')" class="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors text-sm">
                        View Details
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    orderHistory.classList.remove('hidden');
}

function reorderItems(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    order.items.forEach(item => {
        addToCart(item.id, item.quantity);
    });
    
    showNotification('Items added to cart!', 'success');
    showSection('cart');
}

// Product Modal
function setupModalListeners() {
    document.getElementById('closeModal').addEventListener('click', closeProductModal);
    document.getElementById('decreaseQty').addEventListener('click', () => {
        const qty = document.getElementById('modalQuantity');
        if (parseInt(qty.value) > 1) {
            qty.value = parseInt(qty.value) - 1;
        }
    });
    
    document.getElementById('increaseQty').addEventListener('click', () => {
        const qty = document.getElementById('modalQuantity');
        qty.value = parseInt(qty.value) + 1;
    });
    
    document.getElementById('modalAddToCart').addEventListener('click', () => {
        const quantity = parseInt(document.getElementById('modalQuantity').value);
        addToCart(currentProductId, quantity);
        closeProductModal();
    });
    
    document.getElementById('submitReview').addEventListener('click', submitProductReview);
    
    // Close modal when clicking outside
    document.getElementById('productModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('productModal')) {
            closeProductModal();
        }
    });
    
    // Star rating interaction
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('star-btn')) {
            const rating = parseInt(e.target.dataset.rating);
            selectRating(rating);
        }
    });
}

function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProductId = productId;
    
    // Populate modal content
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalQuantity').value = 1;
    
    // Rating
    const ratingContainer = document.getElementById('modalRating');
    ratingContainer.innerHTML = `
        <div class="flex items-center space-x-2">
            <div class="flex text-yellow-400">${generateStarRating(product.rating)}</div>
            <span class="text-sm text-gray-600">${product.rating} out of 5 (${product.reviews} reviews)</span>
        </div>
    `;
    
    // Load and display reviews
    loadProductReviews(productId);
    
    // Reset review form
    selectedRating = 0;
    updateReviewStars();
    document.getElementById('reviewText').value = '';
    
    document.getElementById('productModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
    currentProductId = null;
}

function selectRating(rating) {
    selectedRating = rating;
    updateReviewStars();
}

function updateReviewStars() {
    const stars = document.querySelectorAll('#reviewStars .star-btn');
    stars.forEach((star, index) => {
        if (index < selectedRating) {
            star.classList.remove('text-gray-300');
            star.classList.add('text-yellow-400');
        } else {
            star.classList.remove('text-yellow-400');
            star.classList.add('text-gray-300');
        }
    });
}

function submitProductReview() {
    if (!currentUser) {
        showNotification('Please log in to submit a review', 'error');
        return;
    }
    
    if (selectedRating === 0) {
        showNotification('Please select a rating', 'error');
        return;
    }
    
    const reviewText = document.getElementById('reviewText').value.trim();
    if (!reviewText) {
        showNotification('Please write a review', 'error');
        return;
    }
    
    const review = {
        id: Date.now(),
        productId: currentProductId,
        userId: currentUser.email,
        userName: currentUser.name,
        rating: selectedRating,
        text: reviewText,
        date: new Date().toISOString(),
        helpful: 0
    };
    
    // Save review
    let reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    reviews.push(review);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    
    // Update product rating
    updateProductRating(currentProductId);
    
    // Generate AI response
    generateAIReviewResponse(review);
    
    // Refresh reviews display
    loadProductReviews(currentProductId);
    
    // Reset form
    selectedRating = 0;
    updateReviewStars();
    document.getElementById('reviewText').value = '';
    
    showNotification('Review submitted successfully!', 'success');
}

function loadProductReviews(productId) {
    const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    const productReviews = reviews.filter(r => r.productId === productId);
    
    const container = document.getElementById('reviewsList');
    
    if (productReviews.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-sm">No reviews yet. Be the first to review!</p>';
        return;
    }
    
    container.innerHTML = productReviews.map(review => `
        <div class="border rounded-lg p-4">
            <div class="flex items-center justify-between mb-2">
                <div class="flex items-center space-x-2">
                    <span class="font-semibold text-sm">${review.userName}</span>
                    <div class="flex text-yellow-400 text-sm">${generateStarRating(review.rating)}</div>
                </div>
                <span class="text-xs text-gray-500">${new Date(review.date).toLocaleDateString()}</span>
            </div>
            <p class="text-sm text-gray-700 mb-2">${review.text}</p>
            ${review.aiResponse ? `
                <div class="bg-blue-50 rounded p-3 mt-3">
                    <div class="flex items-center mb-1">
                        <span class="text-xs font-semibold text-blue-700">🤖 AI Assistant Response</span>
                    </div>
                    <p class="text-xs text-blue-600">${review.aiResponse}</p>
                </div>
            ` : ''}
        </div>
    `).join('');
}

function updateProductRating(productId) {
    const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    const productReviews = reviews.filter(r => r.productId === productId);
    
    if (productReviews.length === 0) return;
    
    const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
    const product = products.find(p => p.id === productId);
    
    if (product) {
        product.rating = Math.round(avgRating * 10) / 10; // Round to 1 decimal
        product.reviews = productReviews.length;
    }
}

async function generateAIReviewResponse(review) {
    // Simulate Grok AI response generation
    const responses = [
        `Thank you for your ${review.rating}-star review, ${review.userName}! We're delighted you enjoyed this product.`,
        `Hi ${review.userName}, thanks for taking the time to share your experience! Your feedback helps other shoppers.`,
        `We appreciate your honest review, ${review.userName}! Our team works hard to ensure customer satisfaction.`,
        `Thanks for the feedback, ${review.userName}! We're glad this product met your expectations.`,
        `Your review is invaluable, ${review.userName}! We'll continue striving to deliver quality products.`
    ];
    
    // Simulate AI processing delay
    setTimeout(() => {
        const response = responses[Math.floor(Math.random() * responses.length)];
        
        // Add AI response to the review
        let reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
        const reviewIndex = reviews.findIndex(r => r.id === review.id);
        if (reviewIndex !== -1) {
            reviews[reviewIndex].aiResponse = response;
            localStorage.setItem('reviews', JSON.stringify(reviews));
            
            // Refresh the display
            loadProductReviews(currentProductId);
        }
    }, 2000);
}

// Voice Assistant
function initializeVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        speechRecognition = new SpeechRecognition();
        
        speechRecognition.continuous = true;
        speechRecognition.interimResults = false;
        speechRecognition.lang = 'en-US';
        
        speechRecognition.onstart = () => {
            console.log('🎤 Voice recognition started');
            document.getElementById('voiceIndicator').classList.remove('hidden');
        };
        
        speechRecognition.onend = () => {
            console.log('🎤 Voice recognition ended');
            document.getElementById('voiceIndicator').classList.add('hidden');
            
            if (isVoiceListening) {
                // Restart recognition for continuous listening
                setTimeout(() => {
                    if (isVoiceListening) {
                        speechRecognition.start();
                    }
                }, 1000);
            }
        };
        
        speechRecognition.onresult = (event) => {
            const command = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
            console.log('🎤 Voice command:', command);
            processVoiceCommand(command);
        };
        
        speechRecognition.onerror = (event) => {
            console.error('🎤 Voice recognition error:', event.error);
            handleVoiceError(event.error);
        };
        
        console.log('🎤 Voice recognition initialized');
    } else {
        console.warn('🎤 Speech recognition not supported');
        showNotification('Voice assistant not supported in this browser', 'warning');
    }
}

function toggleVoiceAssistant() {
    if (!speechRecognition) {
        showNotification('Voice assistant not available', 'error');
        return;
    }
    
    if (isVoiceListening) {
        stopVoiceListening();
    } else {
        startVoiceListening();
    }
}

function startVoiceListening() {
    isVoiceListening = true;
    document.getElementById('voiceToggle').classList.add('text-red-500');
    
    try {
        speechRecognition.start();
        speak('Voice assistant activated. How can I help you?');
        showNotification('Voice assistant activated. Say "Hey Shop" to wake up!', 'info');
    } catch (error) {
        console.error('Error starting voice recognition:', error);
        isVoiceListening = false;
        document.getElementById('voiceToggle').classList.remove('text-red-500');
    }
}

function stopVoiceListening() {
    isVoiceListening = false;
    document.getElementById('voiceToggle').classList.remove('text-red-500');
    document.getElementById('voiceIndicator').classList.add('hidden');
    
    if (speechRecognition) {
        speechRecognition.stop();
    }
    
    speak('Voice assistant deactivated');
    showNotification('Voice assistant deactivated', 'info');
}

async function processVoiceCommand(command) {
    console.log('Processing voice command:', command);
    
    // Wake word detection
    if (command.includes('hey shop') || command.includes('hey assistant')) {
        speak('Yes, how can I help you?');
        return;
    }
    
    // Exit commands
    if (command.includes('stop assistant') || command.includes('exit') || command.includes('quit')) {
        stopVoiceListening();
        return;
    }
    
    // Search commands
    if (command.includes('search for') || command.includes('find') || command.includes('show me')) {
        handleSearchCommand(command);
        return;
    }
    
    // Cart commands
    if (command.includes('add to cart') || command.includes('add') && command.includes('cart')) {
        handleAddToCartCommand(command);
        return;
    }
    
    // Navigation commands
    if (command.includes('go to cart') || command.includes('show cart') || command.includes('my cart')) {
        showSection('cart');
        speak('Opening your shopping cart');
        return;
    }
    
    if (command.includes('checkout') || command.includes('proceed to checkout')) {
        if (cart.length === 0) {
            speak('Your cart is empty. Please add items before checkout.');
            return;
        }
        if (!currentUser) {
            speak('Please log in to proceed with checkout');
            showSection('account');
            return;
        }
        showSection('checkout');
        renderCheckoutSummary();
        speak('Opening checkout');
        return;
    }
    
    if (command.includes('order history') || command.includes('my orders')) {
        if (!currentUser) {
            speak('Please log in to view your order history');
            showSection('account');
            return;
        }
        showOrderHistory();
        speak('Showing your order history');
        return;
    }
    
    // Product comparison
    if (command.includes('compare') || command.includes('comparison')) {
        handleComparisonCommand(command);
        return;
    }
    
    // Deals and price-based queries
    if (command.includes('deals') || command.includes('under') || command.includes('cheap')) {
        handleDealsCommand(command);
        return;
    }
    
    // Product recommendations
    if (command.includes('recommend') || command.includes('suggestion') || command.includes('best')) {
        handleRecommendationCommand(command);
        return;
    }
    
    // Default: Use Grok API for complex queries
    await handleComplexQuery(command);
}

function handleSearchCommand(command) {
    // Extract search term
    let searchTerm = '';
    
    if (command.includes('search for')) {
        searchTerm = command.split('search for')[1].trim();
    } else if (command.includes('find')) {
        searchTerm = command.split('find')[1].trim();
    } else if (command.includes('show me')) {
        searchTerm = command.split('show me')[1].trim();
    }
    
    if (searchTerm) {
        performSearch(searchTerm);
        speak(`Searching for ${searchTerm}`);
    } else {
        speak('What would you like to search for?');
    }
}

function handleAddToCartCommand(command) {
    // Try to extract product name from command
    // This is a simplified implementation
    const productKeywords = ['iphone', 'macbook', 'headphones', 'jacket', 'shoes', 'book', 'coffee', 'yoga', 'keyboard', 'shirt', 'tv'];
    
    let foundProduct = null;
    for (const keyword of productKeywords) {
        if (command.includes(keyword)) {
            foundProduct = products.find(p => p.name.toLowerCase().includes(keyword));
            break;
        }
    }
    
    if (foundProduct) {
        addToCart(foundProduct.id);
        speak(`Added ${foundProduct.name} to your cart`);
    } else {
        speak('I could not identify the product. Please try searching for it first.');
    }
}

function handleComparisonCommand(command) {
    // Extract product categories or types for comparison
    if (command.includes('laptop') || command.includes('macbook')) {
        const laptops = products.filter(p => 
            p.name.toLowerCase().includes('macbook') || 
            p.category === 'electronics' && p.name.toLowerCase().includes('laptop')
        );
        
        if (laptops.length > 0) {
            showSection('products');
            filteredProducts = laptops;
            renderProducts();
            speak(`Showing ${laptops.length} laptops for comparison`);
        } else {
            speak('No laptops found for comparison');
        }
    } else if (command.includes('headphones')) {
        const headphones = products.filter(p => p.name.toLowerCase().includes('headphones'));
        if (headphones.length > 0) {
            showSection('products');
            filteredProducts = headphones;
            renderProducts();
            speak(`Showing headphones for comparison`);
        } else {
            speak('No headphones found for comparison');
        }
    } else {
        speak('What would you like to compare? Try saying "compare laptops" or "compare headphones"');
    }
}

function handleDealsCommand(command) {
    // Extract price from command
    const priceMatch = command.match(/\$?(\d+)/);
    const priceLimit = priceMatch ? parseInt(priceMatch[1]) : 100;
    
    const deals = products.filter(p => p.price <= priceLimit);
    
    if (deals.length > 0) {
        showSection('products');
        filteredProducts = deals;
        renderProducts();
        speak(`Found ${deals.length} items under $${priceLimit}`);
    } else {
        speak(`Sorry, no items found under $${priceLimit}`);
    }
}

function handleRecommendationCommand(command) {
    let recommendations = [];
    
    if (command.includes('electronics')) {
        recommendations = products
            .filter(p => p.category === 'electronics')
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3);
    } else if (command.includes('clothing')) {
        recommendations = products
            .filter(p => p.category === 'clothing')
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3);
    } else if (command.includes('gaming')) {
        recommendations = products
            .filter(p => p.name.toLowerCase().includes('gaming') || p.name.toLowerCase().includes('keyboard'))
            .sort((a, b) => b.rating - a.rating);
    } else {
        // General recommendations based on highest rated
        recommendations = products
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4);
    }
    
    if (recommendations.length > 0) {
        showSection('products');
        filteredProducts = recommendations;
        renderProducts();
        speak(`Here are my top recommendations`);
    } else {
        speak('I could not find specific recommendations for that category');
    }
}

async function handleComplexQuery(command) {
    // Simulate Grok API call for complex queries
    speak('Let me think about that...');
    
    try {
        const response = await simulateGrokAPI(command);
        
        if (response.action) {
            executeAIAction(response);
        } else {
            speak(response.text);
        }
    } catch (error) {
        console.error('Error processing complex query:', error);
        speak('I am sorry, I could not process that request. Please try again.');
    }
}

async function simulateGrokAPI(query) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simple pattern matching for demo
    if (query.includes('help')) {
        return {
            text: 'I can help you search for products, add items to cart, navigate the store, compare products, and find deals. What would you like to do?'
        };
    } else if (query.includes('popular') || query.includes('trending')) {
        return {
            action: 'showPopular',
            text: 'Here are our most popular products right now'
        };
    } else if (query.includes('profile') || query.includes('account')) {
        return {
            action: 'showAccount',
            text: 'Opening your account section'
        };
    } else {
        return {
            text: 'I understand you are looking for something specific. Try using more specific terms like "search for wireless headphones" or "show me deals under fifty dollars".'
        };
    }
}

function executeAIAction(response) {
    switch (response.action) {
        case 'showPopular':
            filteredProducts = products.sort((a, b) => b.reviews - a.reviews).slice(0, 8);
            showSection('products');
            renderProducts();
            speak(response.text);
            break;
        case 'showAccount':
            showSection('account');
            speak(response.text);
            break;
        default:
            speak(response.text);
    }
}

function handleVoiceError(error) {
    console.error('Voice recognition error:', error);
    
    let errorMessage = 'Voice recognition error occurred';
    
    switch (error) {
        case 'no-speech':
            errorMessage = 'No speech detected. Please try again.';
            break;
        case 'audio-capture':
            errorMessage = 'Audio capture error. Please check your microphone.';
            break;
        case 'not-allowed':
            errorMessage = 'Microphone access denied. Please allow microphone access.';
            break;
        case 'network':
            errorMessage = 'Network error occurred during voice recognition.';
            break;
        default:
            errorMessage = 'Voice recognition error. Please try again.';
    }
    
    speak(errorMessage);
    showNotification(errorMessage, 'error');
}

function speak(text) {
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.volume = 0.8;
        
        // Use a more natural voice if available
        const voices = speechSynthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.name.includes('Google') || 
            voice.name.includes('Microsoft') ||
            voice.name.includes('Alex') ||
            voice.name.includes('Samantha')
        );
        
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }
        
        speechSynthesis.speak(utterance);
    }
}

// Section Navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('#homeSection, #productsSection, #cartSection, #checkoutSection, #accountSection')
        .forEach(section => section.classList.add('hidden'));
    
    // Show requested section
    const targetSection = document.getElementById(sectionName + 'Section');
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
    
    // Update URL without page reload (for better UX)
    window.history.pushState({}, '', `#${sectionName}`);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Section-specific initialization
    switch (sectionName) {
        case 'products':
            if (filteredProducts.length === 0) {
                filteredProducts = [...products];
            }
            renderProducts();
            break;
        case 'cart':
            renderCartItems();
            renderSavedItems();
            break;
        case 'account':
            updateUserUI();
            break;
    }
}

// Data Persistence
function loadUserData() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
    }
}

function loadCartData() {
    const cartData = localStorage.getItem('cart');
    const savedData = localStorage.getItem('savedItems');
    
    if (cartData) {
        cart = JSON.parse(cartData);
    }
    
    if (savedData) {
        savedItems = JSON.parse(savedData);
    }
}

function saveCartData() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('savedItems', JSON.stringify(savedItems));
}

function loadOrderData() {
    const orderData = localStorage.getItem('orders');
    if (orderData) {
        orders = JSON.parse(orderData);
    }
}

function saveOrderData() {
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg text-white transform transition-all duration-300 translate-x-full`;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.classList.add('bg-green-600');
            break;
        case 'error':
            notification.classList.add('bg-red-600');
            break;
        case 'warning':
            notification.classList.add('bg-yellow-600');
            break;
        default:
            notification.classList.add('bg-blue-600');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// SEO and Performance Optimizations
function initializeSEO() {
    // Add structured data for products
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": products.slice(0, 5).map((product, index) => ({
            "@type": "Product",
            "position": index + 1,
            "name": product.name,
            "image": product.image,
            "description": product.description,
            "offers": {
                "@type": "Offer",
                "price": product.price,
                "priceCurrency": "USD"
            },
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": product.rating,
                "reviewCount": product.reviews
            }
        }))
    });
    document.head.appendChild(script);
}

// Lazy loading for images
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Security - XSS Protection
function sanitizeInput(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

// CSRF-like token simulation
function generateCSRFToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Initialize SEO when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeSEO();
    initializeLazyLoading();
});

// Handle browser back/forward navigation
window.addEventListener('popstate', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        showSection(hash);
    } else {
        showSection('home');
    }
});

// Service Worker for offline functionality (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(registrationError => console.log('SW registration failed'));
    });
}

console.log('🚀 ShopSmart e-commerce platform loaded successfully!');