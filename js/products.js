// Products Page JavaScript for Velvet Vogue

// Sample product data (in a real application, this would come from a database)
const products = [
    {
        id: 1,
        name: "Casual Denim Jacket",
        category: "men",
        gender: "men",
        price: 89.99,
        originalPrice: 119.99,
        sizes: ["S", "M", "L", "XL"],
        colors: ["blue", "black"],
        image: "assets/product-1.jpg",
        description: "Classic denim jacket perfect for casual outings",
        rating: 4.5,
        reviews: 128,
        inStock: true,
        isNew: true,
        isSale: false
    },
    {
        id: 2,
        name: "Elegant Evening Dress",
        category: "women",
        gender: "women",
        price: 149.99,
        originalPrice: 199.99,
        sizes: ["XS", "S", "M", "L"],
        colors: ["black", "red"],
        image: "assets/product-2.jpg",
        description: "Stunning evening dress for special occasions",
        rating: 4.8,
        reviews: 89,
        inStock: true,
        isNew: true,
        isSale: true
    },
    {
        id: 3,
        name: "Classic White Shirt",
        category: "formal",
        gender: "unisex",
        price: 59.99,
        originalPrice: 79.99,
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: ["white", "blue"],
        image: "assets/product-3.jpg",
        description: "Timeless white shirt for professional settings",
        rating: 4.6,
        reviews: 156,
        inStock: true,
        isNew: false,
        isSale: true
    },
    {
        id: 4,
        name: "Trendy Sneakers",
        category: "accessories",
        gender: "unisex",
        price: 79.99,
        originalPrice: 99.99,
        sizes: ["7", "8", "9", "10", "11", "12"],
        colors: ["white", "black", "red"],
        image: "assets/product-4.jpg",
        description: "Comfortable and stylish sneakers for everyday wear",
        rating: 4.4,
        reviews: 203,
        inStock: true,
        isNew: false,
        isSale: true
    }
];

// Global variables
let filteredProducts = [...products];
let currentPage = 1;
let productsPerPage = 12;
let currentView = 'grid';

// DOM elements
const productsGrid = document.getElementById('products-grid');
const productsCount = document.getElementById('products-count');
const sortSelect = document.getElementById('sort-select');
const viewButtons = document.querySelectorAll('.view-btn');
const filterInputs = document.querySelectorAll('input[name="category"], input[name="gender"], input[name="size"], input[name="color"]');
const priceMinSlider = document.getElementById('price-min');
const priceMaxSlider = document.getElementById('price-max');
const priceMinInput = document.getElementById('price-min-input');
const priceMaxInput = document.getElementById('price-max-input');
const clearFiltersBtn = document.querySelector('.clear-filters-btn');
const applyFiltersBtn = document.querySelector('.apply-filters-btn');

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    initializeProductsPage();
    setupEventListeners();
    loadProducts();
});

// Initialize products page
function initializeProductsPage() {
    console.log('Products page initialized');
    
    // Check URL parameters for category filter
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        const categoryCheckbox = document.querySelector(`input[name="category"][value="${category}"]`);
        if (categoryCheckbox) {
            categoryCheckbox.checked = true;
            applyFilters();
        }
    }
}

// Setup event listeners
function setupEventListeners() {
    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
    
    // View toggle
    viewButtons.forEach(btn => {
        btn.addEventListener('click', handleViewToggle);
    });
    
    // Filter inputs
    filterInputs.forEach(input => {
        input.addEventListener('change', handleFilterChange);
    });
    
    // Price range inputs
    if (priceMinSlider && priceMaxSlider) {
        priceMinSlider.addEventListener('input', handlePriceRangeChange);
        priceMaxSlider.addEventListener('input', handlePriceRangeChange);
    }
    
    if (priceMinInput && priceMaxInput) {
        priceMinInput.addEventListener('input', handlePriceInputChange);
        priceMaxInput.addEventListener('input', handlePriceInputChange);
    }
    
    // Filter buttons
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearAllFilters);
    }
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }
    
    // Pagination
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('pagination-btn')) {
            handlePagination(e.target);
        }
    });
}

// Load products
function loadProducts() {
    displayProducts();
    updateProductsCount();
    updatePagination();
}

// Display products
function displayProducts() {
    if (!productsGrid) return;
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products">
                <i data-feather="package" class="no-products-icon"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button class="btn btn-secondary" onclick="clearAllFilters()">Clear Filters</button>
            </div>
        `;
        feather.replace();
        return;
    }
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    feather.replace();
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = `product-card ${currentView === 'list' ? 'product-card-list' : ''}`;
    
    const saleBadge = product.isSale ? `<div class="sale-badge">Sale</div>` : '';
    const newBadge = product.isNew ? `<div class="new-badge">New</div>` : '';
    const originalPrice = product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : '';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-overlay">
                <button class="quick-view-btn" data-product="${product.id}">Quick View</button>
                <button class="add-to-wishlist-btn" data-product="${product.id}">
                    <i data-feather="heart"></i>
                </button>
            </div>
            ${saleBadge}
            ${newBadge}
        </div>
        <div class="product-content">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-rating">
                <div class="stars">
                    ${generateStars(product.rating)}
                </div>
                <span class="review-count">(${product.reviews})</span>
            </div>
            <div class="product-price">
                <span class="current-price">$${product.price}</span>
                ${originalPrice}
            </div>
            <div class="product-colors">
                ${generateColorSwatches(product.colors)}
            </div>
            <div class="product-actions">
                <button class="btn btn-primary add-to-cart" data-product="${product.id}">
                    ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button class="btn btn-secondary quick-view-btn" data-product="${product.id}">
                    Quick View
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i data-feather="star" class="star filled"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i data-feather="star" class="star half"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i data-feather="star" class="star"></i>';
    }
    
    return stars;
}

// Generate color swatches
function generateColorSwatches(colors) {
    const colorMap = {
        black: '#000',
        white: '#fff',
        blue: '#3B82F6',
        red: '#EF4444',
        green: '#10B981',
        pink: '#EC4899',
        gray: '#6B7280',
        brown: '#8B4513',
        navy: '#1E3A8A'
    };
    
    return colors.map(color => `
        <span class="color-swatch" style="background-color: ${colorMap[color] || color};" title="${color}"></span>
    `).join('');
}

// Handle sort change
function handleSort() {
    const sortValue = sortSelect.value;
    
    switch (sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.isNew - a.isNew);
            break;
        case 'popular':
            filteredProducts.sort((a, b) => b.reviews - a.reviews);
            break;
        default:
            // Featured - restore original order
            filteredProducts = [...products];
            break;
    }
    
    currentPage = 1;
    loadProducts();
}

// Handle view toggle
function handleViewToggle(e) {
    const targetView = e.target.closest('.view-btn').dataset.view;
    
    // Update active state
    viewButtons.forEach(btn => btn.classList.remove('active'));
    e.target.closest('.view-btn').classList.add('active');
    
    // Update view
    currentView = targetView;
    productsGrid.className = `products-grid ${targetView === 'list' ? 'products-grid-list' : ''}`;
    
    // Reload products with new view
    loadProducts();
}

// Handle filter change
function handleFilterChange() {
    // Debounce filter application
    clearTimeout(window.filterTimeout);
    window.filterTimeout = setTimeout(applyFilters, 300);
}

// Handle price range change
function handlePriceRangeChange() {
    if (priceMinInput && priceMaxInput) {
        priceMinInput.value = priceMinSlider.value;
        priceMaxInput.value = priceMaxSlider.value;
    }
}

// Handle price input change
function handlePriceInputChange() {
    if (priceMinSlider && priceMaxSlider) {
        priceMinSlider.value = priceMinInput.value;
        priceMaxSlider.value = priceMaxInput.value;
    }
}

// Apply filters
function applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(input => input.value);
    const selectedGender = document.querySelector('input[name="gender"]:checked')?.value;
    const selectedSizes = Array.from(document.querySelectorAll('input[name="size"]:checked')).map(input => input.value);
    const selectedColors = Array.from(document.querySelectorAll('input[name="color"]:checked')).map(input => input.value);
    const minPrice = parseFloat(priceMinInput?.value || priceMinSlider?.value || 0);
    const maxPrice = parseFloat(priceMaxInput?.value || priceMaxSlider?.value || 500);
    
    filteredProducts = products.filter(product => {
        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
            return false;
        }
        
        // Gender filter
        if (selectedGender && product.gender !== selectedGender && product.gender !== 'unisex') {
            return false;
        }
        
        // Size filter
        if (selectedSizes.length > 0 && !selectedSizes.some(size => product.sizes.includes(size))) {
            return false;
        }
        
        // Color filter
        if (selectedColors.length > 0 && !selectedColors.some(color => product.colors.includes(color))) {
            return false;
        }
        
        // Price filter
        if (product.price < minPrice || product.price > maxPrice) {
            return false;
        }
        
        return true;
    });
    
    currentPage = 1;
    loadProducts();
}

// Clear all filters
function clearAllFilters() {
    // Uncheck all checkboxes
    filterInputs.forEach(input => {
        if (input.type === 'checkbox') {
            input.checked = false;
        } else if (input.type === 'radio') {
            input.checked = false;
        }
    });
    
    // Reset price range
    if (priceMinSlider && priceMaxSlider) {
        priceMinSlider.value = 0;
        priceMaxSlider.value = 500;
    }
    
    if (priceMinInput && priceMaxInput) {
        priceMinInput.value = '';
        priceMaxInput.value = '';
    }
    
    // Reset products
    filteredProducts = [...products];
    currentPage = 1;
    loadProducts();
}

// Update products count
function updateProductsCount() {
    if (productsCount) {
        productsCount.textContent = filteredProducts.length;
    }
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const paginationContainer = document.querySelector('.pagination-numbers');
    
    if (!paginationContainer) return;
    
    let paginationHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += '<span class="pagination-ellipsis">...</span>';
        }
    }
    
    paginationContainer.innerHTML = paginationHTML;
    
    // Update prev/next buttons
    const prevBtn = document.querySelector('.pagination-btn.prev');
    const nextBtn = document.querySelector('.pagination-btn.next');
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
    }
}

// Handle pagination
function handlePagination(button) {
    if (button.disabled) return;
    
    if (button.classList.contains('prev')) {
        currentPage = Math.max(1, currentPage - 1);
    } else if (button.classList.contains('next')) {
        const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
        currentPage = Math.min(totalPages, currentPage + 1);
    } else {
        currentPage = parseInt(button.textContent);
    }
    
    loadProducts();
    
    // Scroll to top of products section
    document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
}

// Export functions for use in other scripts
window.productsModule = {
    products,
    filteredProducts,
    applyFilters,
    clearAllFilters
};
