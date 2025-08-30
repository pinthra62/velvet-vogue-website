// Velvet Vogue E-commerce Website - Main JavaScript

// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// DOM elements
const cartCountElement = document.querySelector('.cart-count');
const wishlistCountElement = document.querySelector('.wishlist-count');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const quickViewModal = document.getElementById('quickViewModal');
const modalClose = document.querySelector('.close');
const modalBody = document.querySelector('.modal-body');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateCartAndWishlistCounts();
});

// Initialize application
function initializeApp() {
    console.log('Velvet Vogue website initialized');
    
    // Check if user is logged in (simplified for demo)
    checkUserStatus();
    
    // Initialize any saved state
    loadSavedState();
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
    
    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Modal functionality
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (quickViewModal) {
        quickViewModal.addEventListener('click', function(e) {
            if (e.target === quickViewModal) {
                closeModal();
            }
        });
    }
    
    // Add to cart buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            handleAddToCart(e);
        }
        
        if (e.target.classList.contains('quick-view-btn')) {
            handleQuickView(e);
        }
        
        if (e.target.classList.contains('add-to-wishlist')) {
            handleAddToWishlist(e);
        }
    });
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSignup);
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && quickViewModal.style.display === 'block') {
            closeModal();
        }
    });
}

// Search functionality
function handleSearch() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        // In a real application, this would redirect to a search results page
        // For demo purposes, we'll show an alert
        alert(`Searching for: ${searchTerm}`);
        
        // You could also implement live search here
        // performSearch(searchTerm);
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    
    // Update button icon
    const icon = mobileMenuBtn.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.setAttribute('data-feather', 'x');
    } else {
        icon.setAttribute('data-feather', 'menu');
    }
    
    // Reinitialize Feather icons
    feather.replace();
}

// Shopping cart functionality
function handleAddToCart(event) {
    const productId = event.target.getAttribute('data-product');
    const product = getProductById(productId);
    
    if (product) {
        addToCart(product);
        showNotification('Product added to cart!', 'success');
        updateCartAndWishlistCounts();
    }
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Save to localStorage
    saveCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartAndWishlistCounts();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartAndWishlistCounts();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Wishlist functionality
function handleAddToWishlist(event) {
    const productId = event.target.getAttribute('data-product');
    const product = getProductById(productId);
    
    if (product) {
        addToWishlist(product);
        showNotification('Product added to wishlist!', 'success');
        updateCartAndWishlistCounts();
    }
}

function addToWishlist(product) {
    if (!wishlist.find(item => item.id === product.id)) {
        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });
        
        saveWishlist();
    }
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    updateCartAndWishlistCounts();
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Quick view modal
function handleQuickView(event) {
    const productId = event.target.getAttribute('data-product');
    const product = getProductById(productId);
    
    if (product) {
        showQuickViewModal(product);
    }
}

function showQuickViewModal(product) {
    modalBody.innerHTML = `
        <div class="quick-view-content">
            <div class="quick-view-image">
                <img src="${product.image}" alt="${product.name}" class="quick-view-img">
            </div>
            <div class="quick-view-details">
                <h3 class="quick-view-title">${product.name}</h3>
                <p class="quick-view-price">$${product.price}</p>
                <p class="quick-view-description">${product.description || 'A stylish and trendy piece from our collection.'}</p>
                
                <div class="quick-view-options">
                    <div class="size-selection">
                        <label for="size">Size:</label>
                        <select id="size" class="size-select">
                            <option value="">Select Size</option>
                            <option value="XS">XS</option>
                            <option value="S">S</option>
                            <option value="M">M</option>
                            <option value="L">L</option>
                            <option value="XL">XL</option>
                            <option value="XXL">XXL</option>
                        </select>
                    </div>
                    
                    <div class="quantity-selection">
                        <label for="quantity">Quantity:</label>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                            <input type="number" id="quantity" value="1" min="1" max="10" class="quantity-input">
                            <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                        </div>
                    </div>
                </div>
                
                <div class="quick-view-actions">
                    <button class="btn btn-primary add-to-cart-modal" data-product="${product.id}">
                        Add to Cart
                    </button>
                    <button class="btn btn-secondary add-to-wishlist-modal" data-product="${product.id}">
                        Add to Wishlist
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add event listeners to modal buttons
    const addToCartBtn = modalBody.querySelector('.add-to-cart-modal');
    const addToWishlistBtn = modalBody.querySelector('.add-to-wishlist-modal');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const size = document.getElementById('size').value;
            const quantity = parseInt(document.getElementById('quantity').value);
            
            if (!size) {
                showNotification('Please select a size', 'error');
                return;
            }
            
            addToCart({...product, size, quantity});
            showNotification('Product added to cart!', 'success');
            updateCartAndWishlistCounts();
            closeModal();
        });
    }
    
    if (addToWishlistBtn) {
        addToWishlistBtn.addEventListener('click', function() {
            addToWishlist(product);
            showNotification('Product added to wishlist!', 'success');
            updateCartAndWishlistCounts();
        });
    }
    
    quickViewModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    quickViewModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Quantity controls for modal
function changeQuantity(delta) {
    const quantityInput = document.getElementById('quantity');
    const newQuantity = parseInt(quantityInput.value) + delta;
    
    if (newQuantity >= 1 && newQuantity <= 10) {
        quantityInput.value = newQuantity;
    }
}

// Newsletter signup
function handleNewsletterSignup(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('.newsletter-input').value;
    
    if (validateEmail(email)) {
        // In a real application, this would send the email to a server
        showNotification('Thank you for subscribing!', 'success');
        event.target.reset();
    } else {
        showNotification('Please enter a valid email address', 'error');
    }
}

// Utility functions
function getProductById(id) {
    // Mock product data - in a real application, this would come from a database
    const products = {
        '1': {
            id: '1',
            name: 'Casual Denim Jacket',
            price: 89.99,
            image: 'assets/product-1.jpg',
            description: 'A comfortable and stylish denim jacket perfect for casual outings.'
        },
        '2': {
            id: '2',
            name: 'Elegant Evening Dress',
            price: 149.99,
            image: 'assets/product-2.jpg',
            description: 'A sophisticated evening dress for special occasions and formal events.'
        },
        '3': {
            id: '3',
            name: 'Classic White Shirt',
            price: 59.99,
            image: 'assets/product-3.jpg',
            description: 'A timeless white shirt that goes with everything in your wardrobe.'
        },
        '4': {
            id: '4',
            name: 'Trendy Sneakers',
            price: 79.99,
            image: 'assets/product-4.jpg',
            description: 'Comfortable and stylish sneakers for everyday wear.'
        }
    };
    
    return products[id];
}

function updateCartAndWishlistCounts() {
    if (cartCountElement) {
        cartCountElement.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
    
    if (wishlistCountElement) {
        wishlistCountElement.textContent = wishlist.length;
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#48BB78';
            break;
        case 'error':
            notification.style.backgroundColor = '#F56565';
            break;
        case 'warning':
            notification.style.backgroundColor = '#F6AD55';
            break;
        default:
            notification.style.backgroundColor = '#6B46C1';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function checkUserStatus() {
    // Check if user is logged in (simplified for demo)
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (isLoggedIn) {
        // Update UI for logged-in user
        const loginBtn = document.querySelector('.action-btn[aria-label="Login"]');
        if (loginBtn) {
            loginBtn.innerHTML = '<i data-feather="user-check"></i>';
            loginBtn.setAttribute('aria-label', 'User Profile');
            loginBtn.href = 'profile.html';
        }
    }
}

function loadSavedState() {
    // Load any saved user preferences or state
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
}

// Performance optimization: Debounce search input
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if supported
if ('IntersectionObserver' in window) {
    document.addEventListener('DOMContentLoaded', setupLazyLoading);
}

// Export functions for use in other scripts
window.VelvetVogue = {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartTotal,
    addToWishlist,
    removeFromWishlist,
    showNotification,
    cart,
    wishlist
};