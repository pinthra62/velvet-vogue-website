// Shopping Cart JavaScript for Velvet Vogue

// Cart state
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let appliedPromo = null;

// Promo codes (in a real application, this would come from a database)
const promoCodes = {
    'SAVE10': { discount: 0.10, description: '10% off your order' },
    'FREESHIP': { discount: 0, shipping: 0, description: 'Free shipping' },
    'WELCOME20': { discount: 0.20, description: '20% off for new customers' }
};

// DOM elements
const cartItemsContainer = document.getElementById('cart-items-container');
const emptyCart = document.getElementById('empty-cart');
const cartItemsCount = document.getElementById('cart-items-count');
const subtotalElement = document.getElementById('subtotal');
const shippingElement = document.getElementById('shipping');
const taxElement = document.getElementById('tax');
const discountElement = document.getElementById('discount');
const discountItem = document.getElementById('discount-item');
const totalElement = document.getElementById('total');
const promoInput = document.getElementById('promo-input');
const applyPromoBtn = document.getElementById('apply-promo-btn');
const promoMessage = document.getElementById('promo-message');
const checkoutBtn = document.getElementById('checkout-btn');
const relatedProductsContainer = document.getElementById('related-products');

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    initializeCartPage();
    setupEventListeners();
    loadCart();
    loadRelatedProducts();
});

// Initialize cart page
function initializeCartPage() {
    console.log('Cart page initialized');
    
    // Load cart from localStorage
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Update cart count in header
    updateCartCount();
}

// Setup event listeners
function setupEventListeners() {
    // Promo code application
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', applyPromoCode);
    }
    
    if (promoInput) {
        promoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyPromoCode();
            }
        });
    }
    
    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
    
    // Cart item events (delegated)
    cartItemsContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('quantity-btn')) {
            handleQuantityChange(e);
        } else if (e.target.classList.contains('remove-item-btn')) {
            handleRemoveItem(e);
        } else if (e.target.classList.contains('move-to-wishlist-btn')) {
            handleMoveToWishlist(e);
        }
    });
}

// Load cart
function loadCart() {
    if (cart.length === 0) {
        showEmptyCart();
    } else {
        showCartItems();
        updateOrderSummary();
    }
}

// Show empty cart
function showEmptyCart() {
    if (cartItemsContainer) cartItemsContainer.style.display = 'none';
    if (emptyCart) emptyCart.style.display = 'block';
    if (checkoutBtn) checkoutBtn.disabled = true;
}

// Show cart items
function showCartItems() {
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartItemsContainer) {
        cartItemsContainer.style.display = 'block';
        cartItemsContainer.innerHTML = '';
        
        cart.forEach((item, index) => {
            const cartItem = createCartItemElement(item, index);
            cartItemsContainer.appendChild(cartItem);
        });
    }
    
    if (checkoutBtn) checkoutBtn.disabled = false;
}

// Create cart item element
function createCartItemElement(item, index) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.dataset.index = index;
    
    const originalPrice = item.originalPrice ? `<span class="original-price">$${item.originalPrice}</span>` : '';
    const saleBadge = item.originalPrice ? `<div class="sale-badge">Sale</div>` : '';
    
    cartItem.innerHTML = `
        <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            ${saleBadge}
        </div>
        <div class="cart-item-details">
            <h3 class="cart-item-title">${item.name}</h3>
            <div class="cart-item-meta">
                <span class="cart-item-size">Size: ${item.size}</span>
                <span class="cart-item-color">Color: ${item.color}</span>
            </div>
            <div class="cart-item-price">
                <span class="current-price">$${item.price}</span>
                ${originalPrice}
            </div>
        </div>
        <div class="cart-item-quantity">
            <button class="quantity-btn minus" data-action="decrease">-</button>
            <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="99" data-index="${index}">
            <button class="quantity-btn plus" data-action="increase">+</button>
        </div>
        <div class="cart-item-total">
            $${(item.price * item.quantity).toFixed(2)}
        </div>
        <div class="cart-item-actions">
            <button class="move-to-wishlist-btn" title="Move to Wishlist">
                <i data-feather="heart"></i>
            </button>
            <button class="remove-item-btn" title="Remove Item">
                <i data-feather="trash-2"></i>
            </button>
        </div>
    `;
    
    return cartItem;
}

// Handle quantity change
function handleQuantityChange(e) {
    const action = e.target.dataset.action;
    const cartItem = e.target.closest('.cart-item');
    const index = parseInt(cartItem.dataset.index);
    const quantityInput = cartItem.querySelector('.quantity-input');
    let newQuantity = parseInt(quantityInput.value);
    
    if (action === 'increase') {
        newQuantity = Math.min(99, newQuantity + 1);
    } else if (action === 'decrease') {
        newQuantity = Math.max(1, newQuantity - 1);
    }
    
    // Update quantity
    quantityInput.value = newQuantity;
    cart[index].quantity = newQuantity;
    
    // Update cart
    updateCart();
    updateOrderSummary();
}

// Handle remove item
function handleRemoveItem(e) {
    const cartItem = e.target.closest('.cart-item');
    const index = parseInt(cartItem.dataset.index);
    
    // Remove item from cart
    cart.splice(index, 1);
    
    // Update cart
    updateCart();
    loadCart();
    updateOrderSummary();
}

// Handle move to wishlist
function handleMoveToWishlist(e) {
    const cartItem = e.target.closest('.cart-item');
    const index = parseInt(cartItem.dataset.index);
    const item = cart[index];
    
    // Add to wishlist
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlist.push({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category
    });
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    // Remove from cart
    cart.splice(index, 1);
    
    // Update cart
    updateCart();
    loadCart();
    updateOrderSummary();
    
    // Show success message
    showMessage('Item moved to wishlist!', 'success');
}

// Update cart
function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
    
    if (cartItemsCount) {
        cartItemsCount.textContent = totalItems;
    }
}

// Update order summary
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = calculateShipping(subtotal);
    const tax = calculateTax(subtotal);
    const discount = calculateDiscount(subtotal);
    const total = subtotal + shipping + tax - discount;
    
    // Update display
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingElement) shippingElement.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    if (taxElement) taxElement.textContent = `$${tax.toFixed(2)}`;
    
    if (discount > 0) {
        if (discountElement) discountElement.textContent = `-$${discount.toFixed(2)}`;
        if (discountItem) discountItem.style.display = 'flex';
    } else {
        if (discountItem) discountItem.style.display = 'none';
    }
    
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

// Calculate shipping
function calculateShipping(subtotal) {
    if (appliedPromo && appliedPromo.shipping === 0) {
        return 0;
    }
    
    if (subtotal >= 100) {
        return 0; // Free shipping over $100
    }
    
    return 9.99; // Standard shipping
}

// Calculate tax
function calculateTax(subtotal) {
    const taxRate = 0.08; // 8% tax rate
    return subtotal * taxRate;
}

// Calculate discount
function calculateDiscount(subtotal) {
    if (!appliedPromo) return 0;
    
    if (appliedPromo.discount > 0) {
        return subtotal * appliedPromo.discount;
    }
    
    return 0;
}

// Apply promo code
function applyPromoCode() {
    const code = promoInput.value.trim().toUpperCase();
    
    if (!code) {
        showPromoMessage('Please enter a promo code', 'error');
        return;
    }
    
    if (promoCodes[code]) {
        appliedPromo = { ...promoCodes[code], code };
        showPromoMessage(`Promo code applied: ${promoCodes[code].description}`, 'success');
        promoInput.value = '';
        updateOrderSummary();
    } else {
        showPromoMessage('Invalid promo code', 'error');
    }
}

// Show promo message
function showPromoMessage(message, type) {
    if (promoMessage) {
        promoMessage.textContent = message;
        promoMessage.className = `promo-message ${type}`;
        
        setTimeout(() => {
            promoMessage.textContent = '';
            promoMessage.className = 'promo-message';
        }, 3000);
    }
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty', 'error');
        return;
    }
    
    // In a real application, this would redirect to a checkout page
    // For now, we'll show a success message
    showMessage('Redirecting to checkout...', 'success');
    
    // Simulate redirect delay
    setTimeout(() => {
        // This would be the actual checkout redirect
        console.log('Redirecting to checkout page');
        // window.location.href = 'checkout.html';
    }, 1500);
}

// Load related products
function loadRelatedProducts() {
    if (!relatedProductsContainer) return;
    
    // Get products from products module if available
    let relatedProducts = [];
    
    if (window.productsModule && window.productsModule.products) {
        // Get random products for demonstration
        const allProducts = window.productsModule.products;
        const shuffled = allProducts.sort(() => 0.5 - Math.random());
        relatedProducts = shuffled.slice(0, 4);
    } else {
        // Fallback sample products
        relatedProducts = [
            {
                id: 9,
                name: "Casual Blazer",
                price: 129.99,
                image: "assets/product-9.jpg"
            },
            {
                id: 10,
                name: "Summer Dress",
                price: 79.99,
                image: "assets/product-10.jpg"
            },
            {
                id: 11,
                name: "Leather Belt",
                price: 49.99,
                image: "assets/product-11.jpg"
            },
            {
                id: 12,
                name: "Denim Jeans",
                price: 89.99,
                image: "assets/product-12.jpg"
            }
        ];
    }
    
    // Display related products
    relatedProductsContainer.innerHTML = '';
    relatedProducts.forEach(product => {
        const productCard = createRelatedProductCard(product);
        relatedProductsContainer.appendChild(productCard);
    });
    
    feather.replace();
}

// Create related product card
function createRelatedProductCard(product) {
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
            <button class="btn btn-primary add-to-cart" data-product="${product.id}">Add to Cart</button>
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
            document.body.removeChild(messageElement);
        }, 300);
    }, 3000);
}

// Export functions for use in other scripts
window.cartModule = {
    cart,
    updateCart,
    updateOrderSummary,
    applyPromoCode
};
