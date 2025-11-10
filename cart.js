// DOM Elements
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const emptyCartMessage = document.getElementById('empty-cart-message');
const checkoutBtn = document.getElementById('checkout-btn');

// Add to cart
async function addToCart(productId, quantity) {
    try {
        const response = await fetch('/api/cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ productId, quantity })
        });
        
        const cart = await response.json();
        updateCartUI(cart);
        
        // Show confirmation message
        alert('Product added to cart!');
    } catch (error) {
        console.error('Error adding to cart:', error);
    }
}

// Remove from cart
async function removeFromCart(productId) {
    try {
        const response = await fetch(`/api/cart/${productId}`, {
            method: 'DELETE'
        });
        
        const cart = await response.json();
        updateCartUI(cart);
    } catch (error) {
        console.error('Error removing from cart:', error);
    }
}

// Fetch cart
async function fetchCart() {
    try {
        const response = await fetch('/api/cart');
        const cart = await response.json();
        updateCartUI(cart);
    } catch (error) {
        console.error('Error fetching cart:', error);
    }
}

// Update cart UI
function updateCartUI(cart) {
    // Update cart count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    
    // Update cart items
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        cartItemsContainer.style.display = 'none';
        document.getElementById('cart-summary').style.display = 'none';
        checkoutBtn.disabled = true;
        return;
    }
    
    emptyCartMessage.style.display = 'none';
    cartItemsContainer.style.display = 'block';
    document.getElementById('cart-summary').style.display = 'block';
    checkoutBtn.disabled = false;
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        total += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.product.image}" alt="${item.product.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.product.name}</h4>
                <p class="cart-item-price">$${formatPrice(item.product.price)}</p>
            </div>
            <div class="cart-item-quantity">
                <span>Qty: ${item.quantity}</span>
            </div>
            <div class="cart-item-total">
                $${formatPrice(itemTotal)}
            </div>
            <button class="remove-item" data-id="${item.product.id}">&times;</button>
        `;
        
        cartItemsContainer.appendChild(cartItemElement);
        
        // Add event listener to remove button
        cartItemElement.querySelector('.remove-item').addEventListener('click', () => {
            removeFromCart(item.product.id);
        });
    });
    
    // Update total
    cartTotalElement.textContent = formatPrice(total);
    
    // Update checkout button
    checkoutBtn.addEventListener('click', () => {
        prepareCheckout(cart, total);
    });
}

// Load cart on page load
document.addEventListener('DOMContentLoaded', () => {
    fetchCart();
});