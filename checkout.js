// checkout.js
import { CartManager } from './cart.js';

const cartManager = new CartManager();

if (cartManager.getCartCount() === 0) {
    window.location.href = 'index.html';
}

// DOM
const orderItemsDiv = document.getElementById('orderItems');
const orderSubtotalSpan = document.getElementById('orderSubtotal');
const orderShippingSpan = document.getElementById('orderShipping');
const orderTotalSpan = document.getElementById('orderTotal');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const wilayaSelect = document.getElementById('wilaya');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const address = document.getElementById('address');
const phone = document.getElementById('phone');
const paymentMethods = document.querySelectorAll('input[name="payment"]');

const shippingCosts = {
    '16': 300,
    '31': 500,
    '25': 500,
    '23': 500,
    '30': 800,
    // يمكن إضافة المزيد
};

function calculateShipping(wilaya) {
    if (!wilaya) return 500;
    return shippingCosts[wilaya] || 500;
}

function renderOrderSummary() {
    const cart = cartManager.cart;
    let itemsHtml = '';
    cart.forEach(item => {
        itemsHtml += `
      <div class="order-item">
        <span class="order-item-name">${item.name} x${item.quantity}</span>
        <span class="order-item-price">${cartManager.formatPrice(item.price * item.quantity)}</span>
      </div>
    `;
    });
    orderItemsDiv.innerHTML = itemsHtml;

    const subtotalUSD = cartManager.getSubtotal();
    const subtotalDZD = subtotalUSD * cartManager.exchangeRate;
    const shipping = calculateShipping(wilayaSelect.value);
    const total = subtotalDZD + shipping;

    orderSubtotalSpan.textContent = `${subtotalDZD.toFixed(0)} DA`;
    orderShippingSpan.textContent = `${shipping} DA`;
    orderTotalSpan.textContent = `${total.toFixed(0)} DA`;

    cartManager.shippingCost = shipping;
}

wilayaSelect.addEventListener('change', renderOrderSummary);

placeOrderBtn.addEventListener('click', (e) => {
    e.preventDefault();

    if (!firstName.value || !lastName.value || !address.value || !wilayaSelect.value || !phone.value) {
        alert('يرجى ملء جميع الحقول');
        return;
    }

    const payment = document.querySelector('input[name="payment"]:checked').value;
    const paymentMethod = payment === 'cod' ? 'الدفع عند الاستلام' : 'بطاقة ائتمان';

    const orderDetails = `
    ✅ تم تأكيد طلبك بنجاح!
    -------------------------
    الاسم: ${firstName.value} ${lastName.value}
    العنوان: ${address.value}
    الولاية: ${wilayaSelect.options[wilayaSelect.selectedIndex].text}
    الهاتف: ${phone.value}
    طريقة الدفع: ${paymentMethod}
    الإجمالي: ${orderTotalSpan.textContent}
    -------------------------
    شكراً لتسوقك مع VERDE SKIN ♥
  `;

    alert(orderDetails);
    cartManager.clearCart();
    window.location.href = 'index.html';
});

// Cart sidebar (same as before)
const cartToggle = document.getElementById('cartToggle');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const checkoutBtn = document.getElementById('checkoutBtn');

cartToggle.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
    cartManager.renderCartItems();
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
});

checkoutBtn.addEventListener('click', () => {
    if (cartManager.getCartCount() === 0) {
        alert('سلتك فارغة');
        return;
    }
    window.location.href = 'checkout.html';
});

// Initial render
renderOrderSummary();
cartManager.updateCartCount();