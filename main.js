// DOM Elements
const productsPage = document.getElementById('products-page');
const productDetailsPage = document.getElementById('product-details-page');
const cartPage = document.getElementById('cart-page');
const checkoutPage = document.getElementById('checkout-page');
const orderConfirmationPage = document.getElementById('order-confirmation-page');
const navLinks = document.querySelectorAll('.nav-link');
const backToProductsBtn = document.getElementById('back-to-products');

// Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show the selected page
    document.getElementById(`${pageId}-page`).classList.add('active');
}

// Event listeners for navigation
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        showPage(pageId);
    });
});

backToProductsBtn.addEventListener('click', () => {
    showPage('products');
});

document.getElementById('continue-shopping').addEventListener('click', () => {
    showPage('products');
});

// Format price
function formatPrice(price) {
    return price.toFixed(2);
}

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
});