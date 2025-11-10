// DOM Elements
const orderForm = document.getElementById('order-form');
const orderSummaryContainer = document.getElementById('order-summary');
const orderTotalElement = document.getElementById('order-total');
const orderConfirmationDetails = document.getElementById('order-confirmation-details');

// Prepare checkout
function prepareCheckout(cart, total) {
    // Display order summary
    orderSummaryContainer.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        
        const orderItemElement = document.createElement('div');
        orderItemElement.className = 'cart-item';
        orderItemElement.innerHTML = `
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
        `;
        
        orderSummaryContainer.appendChild(orderItemElement);
    });
    
    // Update total
    orderTotalElement.textContent = formatPrice(total);
    
    // Show checkout page
    showPage('checkout');
}

// Place order
async function placeOrder(orderData) {
    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });
        
        const order = await response.json();
        displayOrderConfirmation(order);
    } catch (error) {
        console.error('Error placing order:', error);
        alert('There was an error processing your order. Please try again.');
    }
}

// Display order confirmation
function displayOrderConfirmation(order) {
    // Format date
    const orderDate = new Date(order.date);
    const formattedDate = orderDate.toLocaleDateString() + ' ' + orderDate.toLocaleTimeString();
    
    // Create order details HTML
    let orderItemsHTML = '';
    
    order.items.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        
        orderItemsHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.product.image}" alt="${item.product.name}" onerror="this.src='https://via.placeholder.com/80'">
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
            </div>
        `;
    });
    
    orderConfirmationDetails.innerHTML = `
        <h3>Order #${order.id}</h3>
        <p><strong>Date:</strong> ${formattedDate}</p>
        <p><strong>Name:</strong> ${order.customerName}</p>
        <p><strong>Email:</strong> ${order.email}</p>
        <p><strong>Shipping Address:</strong> ${order.address}</p>
        
        <h4>Order Items:</h4>
        ${orderItemsHTML}
        
        <p class="order-total"><strong>Total:</strong> $${formatPrice(order.total)}</p>
    `;
    
    // Show order confirmation page
    showPage('order-confirmation');
}

// Event listener for order form submission
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const orderData = {
        customerName: document.getElementById('name').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value
    };
    
    placeOrder(orderData);
});