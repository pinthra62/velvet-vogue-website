// Wishlist JavaScript for Velvet Vogue

// Wishlist state
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// DOM elements
const wishlistItems = document.getElementById('wishlist-items');
const emptyWishlist = document.getElementById('empty-wishlist');
const clearWishlistBtn = document.getElementById('clear-wishlist-btn');
const addAllToCartBtn = document.getElementById('add-all-to-cart-btn');
const recommendationsContainer = document.getElementById('recommendations');

// Initialize wishlist page
document.addEventListener('DOMContentLoaded', function() {
    initializeWishlistPage();
    setupEventListeners();
    loadWishlist();
    loadRecommendations();
});

// Initialize wishlist page
function initializeWishlistPage() {
    console.log('Wishlist page initialized');
    
    // Load wishlist from localStorage
    wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    // Update wishlist count in header
    updateWishlistCount();
}

// Setup event listeners
function setupEventListeners() {
    // Clear wishlist button
    if (clearWishlistBtn) {
        clearWishlistBtn.addEventListener('click', clearWishlist);
    }
    
    // Add all to cart button
    if (addAllToCartBtn) {
        addAllToCartBtn.addEventListener('click', addAllToCart);
    }
    
    // Wishlist item events (delegated)
    wishlistItems.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart-btn')) {
            handleAddToCart(e);
        } else if (e.target.classList.contains('remove-from-wishlist-btn')) {
            handleRemoveFromWishlist(e);
        } else if (e.target.classList.contains('quick-view-btn')) {
            handleQuickView(e);
        }
    });
}

// Load wishlist
function loadWishlist() {
    if (wishlist.length === 0) {
        showEmptyWishlist();
    } else {
        showWishlistItems();
        updateActionButtons();
    }
}

// Show empty wishlist
function showEmptyWishlist() {
    if (wishlistItems) wishlistItems.style.display = 'none';
    if (emptyWishlist) emptyWishlist.style.display = 'block';
    if (clearWishlistBtn) clearWishlistBtn.disabled = true;
    if (addAllToCartBtn) addAllToCartBtn.disabled = true;
}

// Show wishlist items
function showWishlistItems() {
    if (emptyWishlist) emptyWishlist.style.display = 'none';
    if (wishlistItems) {
        wishlistItems.style.display = 'block';
        wishlistItems.innerHTML = '';
        
        wishlist.forEach((item, index) => {
            const wishlistItem = createWishlistItemElement(item, index);
            wishlistItems.appendChild(wishlistItem);
        });
    }
}

// Create wishlist item element
function createWishlistItemElement(item, index) {
    const wishlistItem = document.createElement('div');
    wishlistItem.className = 'wishlist-item';
    wishlistItem.dataset.index = index;
    
    const originalPrice = item.originalPrice ? `<span class="original-price">$${item.originalPrice}</span>` : '';
    const saleBadge = item.originalPrice ? `<div class="sale-badge">Sale</div>` : '';
    
    wishlistItem.innerHTML = `
        <div class="wishlist-item-image">
            <img src="${item.image}" alt="${item.name}" class="wishlist-item-img">
            ${saleBadge}
            <div class="wishlist-item-overlay">
                <button class="quick-view-btn" data-product="${item.id}">Quick View</button>
            </div>
        </div>
        <div class="wishlist-item-details">
            <h3 class="wishlist-item-title">${item.name}</h3>
            <div class="wishlist-item-meta">
                ${item.category ? `<span class="wishlist-item-category">${item.category}</span>` : ''}
                ${item.size ? `<span class="wishlist-item-size">Size: ${item.size}</span>` : ''}
                ${item.color ? `<span class="wishlist-item-color">Color: ${item.color}</span>` : ''}
            </div>
            <div class="wishlist-item-price">
                <span class="current-price">$${item.price}</span>
                ${originalPrice}
            </div>
            <div class="wishlist-item-actions">
                <button class="btn btn-primary add-to-cart-btn" data-product="${item.id}">
                    Add to Cart
                </button>
                <button class="btn btn-secondary quick-view-btn" data-product="${item.id}">
                    Quick View
                </button>
                <button class="remove-from-wishlist-btn" title="Remove from Wishlist">
                    <i data-feather="trash-2"></i>
                </button>
            </div>
        </div>
    `;
    
    return wishlistItem;
}

// Handle add to cart
function handleAddToCart(e) {
    const productId = parseInt(e.target.dataset.product);
    const wishlistItem = e.target.closest('.wishlist-item');
    const index = parseInt(wishlistItem.dataset.index);
    const item = wishlist[index];
    
    // Add to cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if item already exists in cart
    const existingCartItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingCartItem) {
        existingCartItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1,
            size: item.size || 'M', // Default size if not specified
            color: item.color || 'Black' // Default color if not specified
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count in header
    updateCartCount();
    
    // Show success message
    showMessage('Item added to cart!', 'success');
    
    // Remove from wishlist
    wishlist.splice(index, 1);
    updateWishlist();
    loadWishlist();
}

// Handle remove from wishlist
function handleRemoveFromWishlist(e) {
    const wishlistItem = e.target.closest('.wishlist-item');
    const index = parseInt(wishlistItem.dataset.index);
    
    // Remove item from wishlist
    wishlist.splice(index, 1);
    
    // Update wishlist
    updateWishlist();
    loadWishlist();
    
    // Show success message
    showMessage('Item removed from wishlist', 'success');
}

// Handle quick view
function handleQuickView(e) {
    const productId = parseInt(e.target.dataset.product);
    
    // In a real application, this would open a quick view modal
    // For now, redirect to products page
    window.location.href = `products.html?product=${productId}`;
}

// Clear wishlist
function clearWishlist() {
    if (wishlist.length === 0) return;
    
    // Show confirmation dialog
    if (confirm('Are you sure you want to clear your entire wishlist? This action cannot be undone.')) {
        wishlist = [];
        updateWishlist();
        loadWishlist();
        showMessage('Wishlist cleared', 'success');
    }
}

// Add all to cart
function addAllToCart() {
    if (wishlist.length === 0) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let addedCount = 0;
    
    wishlist.forEach(item => {
        // Check if item already exists in cart
        const existingCartItem = cart.find(cartItem => cartItem.id === item.id);
        
        if (existingCartItem) {
            existingCartItem.quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1,
                size: item.size || 'M',
                color: item.color || 'Black'
            });
        }
        addedCount++;
    });
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count in header
    updateCartCount();
    
    // Clear wishlist
    wishlist = [];
    updateWishlist();
    loadWishlist();
    
    // Show success message
    showMessage(`${addedCount} items added to cart!`, 'success');
}

// Update wishlist
function updateWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

// Update wishlist count
function updateWishlistCount() {
    const wishlistCountElements = document.querySelectorAll('.wishlist-count');
    wishlistCountElements.forEach(element => {
        element.textContent = wishlist.length;
    });
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Update action buttons
function updateActionButtons() {
    if (clearWishlistBtn) {
        clearWishlistBtn.disabled = wishlist.length === 0;
    }
    if (addAllToCartBtn) {
        addAllToCartBtn.disabled = wishlist.length === 0;
    }
}

// Load recommendations
function loadRecommendations() {
    if (!recommendationsContainer) return;
    
    // Get products from products module if available
    let recommendedProducts = [];
    
    if (window.productsModule && window.productsModule.products) {
        // Get random products for demonstration
        const allProducts = window.productsModule.products;
        const shuffled = allProducts.sort(() => 0.5 - Math.random());
        recommendedProducts = shuffled.slice(0, 4);
    } else {
        // Fallback sample products
        recommendedProducts = [
            {
                id: 13,
                name: "Classic Blazer",
                price: 159.99,
                image: "assets/product-13.jpg"
            },
            {
                id: 14,
                name: "Summer Maxi Dress",
                price: 89.99,
                image: "assets/product-14.jpg"
            },
            {
                id: 15,
                name: "Leather Wallet",
                price: 39.99,
                image: "assets/product-15.jpg"
            },
            {
                id: 16,
                name: "Casual Hoodie",
                price: 69.99,
                image: "assets/product-16.jpg"
            }
        ];
    }
    
    // Display recommended products
    recommendationsContainer.innerHTML = '';
    recommendedProducts.forEach(product => {
        const productCard = createRecommendationCard(product);
        recommendationsContainer.appendChild(productCard);
    });
    
    feather.replace();
}

// Create recommendation card
function createRecommendationCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-overlay">
                <button class="quick-view-btn" data-product="${product.id}">Quick View</button>
            </div>
        </div>
        <div class="product-content">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">$${product.price}</p>
            <div class="product-actions">
                <button class="btn btn-primary add-to-cart" data-product="${product.id}">Add to Cart</button>
                <button class="btn btn-secondary add-to-wishlist" data-product="${product.id}">
                    <i data-feather="heart"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Show message
function showMessage(message, type) {
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `message message-${type}`;
    messageElement.textContent = message;
    
    // Add to page
    document.body.appendChild(messageElement);
    
    // Show message
    setTimeout(() => {
        messageElement.classList.add('show');
    }, 100);
    
    // Remove message
    setTimeout(() => {
        messageElement.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(messageElement)) {
                document.body.removeChild(messageElement);
            }
        }, 300);
    }, 3000);
}

// Export functions for use in other scripts
window.wishlistModule = {
    wishlist,
    updateWishlist,
    addToWishlist: function(item) {
        // Check if item already exists in wishlist
        const existingItem = wishlist.find(wishlistItem => wishlistItem.id === item.id);
        if (!existingItem) {
            wishlist.push(item);
            updateWishlist();
            return true;
        }
        return false;
    }
};
