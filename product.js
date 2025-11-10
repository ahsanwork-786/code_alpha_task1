// DOM Elements
const productsContainer = document.getElementById('products-container');
const productDetailsContainer = document.getElementById('product-details-container');

// Fetch all products
async function fetchProducts() {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}

// Display products in grid
function displayProducts(products) {
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${formatPrice(product.price)}</p>
                <button class="btn btn-primary view-product" data-id="${product.id}">View Details</button>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
        
        // Add event listener to view product button
        productCard.querySelector('.view-product').addEventListener('click', () => {
            fetchProductDetails(product.id);
        });
    });
}

// Fetch product details
async function fetchProductDetails(productId) {
    try {
        const response = await fetch(`/api/products/${productId}`);
        const product = await response.json();
        displayProductDetails(product);
        showPage('product-details');
    } catch (error) {
        console.error('Error fetching product details:', error);
    }
}

// Display product details
function displayProductDetails(product) {
    productDetailsContainer.innerHTML = `
        <div class="product-details">
            <div class="product-details-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-details-info">
                <h3>${product.name}</h3>
                <p class="product-details-price">$${formatPrice(product.price)}</p>
                <p class="product-details-description">${product.description}</p>
                
                <div class="quantity-control">
                    <button class="quantity-btn decrease">-</button>
                    <input type="number" class="quantity-input" value="1" min="1" max="10">
                    <button class="quantity-btn increase">+</button>
                </div>
                
                <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;
    
    // Add event listeners for quantity buttons
    const quantityInput = productDetailsContainer.querySelector('.quantity-input');
    
    productDetailsContainer.querySelector('.decrease').addEventListener('click', () => {
        if (quantityInput.value > 1) {
            quantityInput.value = parseInt(quantityInput.value) - 1;
        }
    });
    
    productDetailsContainer.querySelector('.increase').addEventListener('click', () => {
        if (quantityInput.value < 10) {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        }
    });
    
    // Add event listener for add to cart button
    productDetailsContainer.querySelector('.add-to-cart').addEventListener('click', () => {
        const quantity = parseInt(quantityInput.value);
        addToCart(product.id, quantity);
    });
}