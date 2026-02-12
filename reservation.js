const RESERVATION_FEE = 500;
const MAX_GUESTS = 20;
const MIN_GUESTS = 1;
let guestCount = 2;

let currentReservationSlide = 0;
let slideshowInterval = null;
let reservationData = {
    date: '',
    time: '',
    guests: guestCount,
    requests: '',
    foodTotal: 0
};

function formatDateHuman(dateString) {
    if (!dateString) return '';
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function formatTimeHuman(timeString) {
    if (!timeString) return '';
    const [hh, mm] = timeString.split(':');
    const hour = parseInt(hh, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${mm} ${ampm}`;
}

function safeQuery(selector) {
    return document.querySelector(selector);
}

function showSlide(index) {
    const slides = document.querySelectorAll('.reservation-slide');
    const indicators = document.querySelectorAll('.indicator');
    if (!slides.length) return;
    currentReservationSlide = (index + slides.length) % slides.length;
    slides.forEach(s => s.classList.remove('active'));
    indicators && indicators.forEach(i => i.classList.remove('active'));
    slides[currentReservationSlide].classList.add('active');
    if (indicators && indicators[currentReservationSlide]) indicators[currentReservationSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentReservationSlide + 1);
}

function startSlideshow() {
    stopSlideshow();
    slideshowInterval = setInterval(nextSlide, 4000);
}

function stopSlideshow() {
    if (slideshowInterval) clearInterval(slideshowInterval);
}

function updateGuestDisplay() {
    const display = safeQuery('#guestCount');
    if (display) display.textContent = guestCount;
}

function hideAllPages() {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
}

function showReservationPage() {
    hideAllPages();
    safeQuery('#reservationPage').classList.add('active');
}

function showCartPage() {
    hideAllPages();
    safeQuery('#cartPage').classList.add('active');
    renderCart();
}

function showCheckoutPage() {
    hideAllPages();
    safeQuery('#checkoutPage').classList.add('active');
    populateCheckoutFields();
}

function showSuccessPage() {
    hideAllPages();
    safeQuery('#successPage').classList.add('active');
}

function calculateTotal() {
    return RESERVATION_FEE + (reservationData.foodTotal || 0);
}

function renderCart() {
    const cartDetailsEl = safeQuery('#cartDetails');
    const totalEl = safeQuery('#cartPage .total-amount');
    const tbody = safeQuery('#cartPage tbody');
    if (cartDetailsEl) {
        const reqPart = reservationData.requests ? ` • ${reservationData.requests}` : '';
        cartDetailsEl.textContent = `${reservationData.guests} guests${reqPart} • ${formatDateHuman(reservationData.date)} ${reservationData.date ? 'at' : ''} ${reservationData.time ? formatTimeHuman(reservationData.time) : ''}`;
    }
    if (totalEl) totalEl.textContent = `Total: ₹${calculateTotal()}`;
}

function populateCheckoutFields() {
    if (reservationData.date) safeQuery('#checkoutDate').value = reservationData.date;
    if (reservationData.time) safeQuery('#checkoutTime').value = reservationData.time;
    safeQuery('#checkoutGuests').value = reservationData.guests || guestCount;
    const totalAmountEl = safeQuery('#checkoutPage .total-amount');
    if (totalAmountEl) totalAmountEl.textContent = `Total Amount: ₹${calculateTotal()}`;
}

function addToCartHandler() {
    const date = safeQuery('#reservationDate').value;
    const time = safeQuery('#reservationTime').value;
    const requests = safeQuery('#specialRequests').value || '';
    if (!date || !time) {
        alert('Please choose a date and time for your reservation.');
        return;
    }
    reservationData.date = date;
    reservationData.time = time;
    reservationData.requests = requests;
    reservationData.guests = guestCount;
    showCartPage();
}

function proceedToCheckoutHandler() {
    showCheckoutPage();
}

function hideAllPaymentDetails() {
    document.querySelectorAll('.payment-details').forEach(el => el.classList.remove('active'));
}

function onPaymentMethodChange() {
    const selected = document.querySelector('input[name="payment"]:checked');
    hideAllPaymentDetails();
    if (!selected) return;
    if (selected.value === 'credit_card') {
        safeQuery('#cardDetails').classList.add('active');
    } else if (selected.value === 'upi') {
        safeQuery('#upiDetails').classList.add('active');
    }
}

function isNumeric(str) {
    return /^\d+$/.test(String(str));
}

function validateCheckoutForm() {
    const required = ['firstName', 'email', 'phone', 'address', 'city', 'zipCode', 'checkoutDate', 'checkoutTime']; // lastName is optional
    let ok = true;
    required.forEach(id => {
        const el = safeQuery('#' + id);
        if (!el || String(el.value).trim() === '') {
            ok = false;
            if (el) el.style.borderColor = '#dc3545';
        } else if (el) {
            el.style.borderColor = '#e9ecef';
        }
    });
    const payment = document.querySelector('input[name="payment"]:checked');
    if (!payment) {
        alert('Please select a payment method');
        return false;
    }
    if (!ok) {
        alert('Please fill all required fields.');
        return false;
    }
    if (payment.value === 'credit_card') {
        const cardNumber = (safeQuery('#cardNumber').value || '').replace(/\s+/g, '');
        const cardName = safeQuery('#cardName').value || '';
        const expiry = safeQuery('#cardExpiry').value || '';
        const cvv = safeQuery('#cardCVV').value || '';

        if (!isNumeric(cardNumber) || cardNumber.length < 13 || cardNumber.length > 19) {
            alert('Please enter a valid card number');
            return false;
        }
        if (!cardName.trim()) {
            alert('Please enter cardholder name');
            return false;
        }
        if (!/^\d{2}\/\d{2}$/.test(expiry)) {
            alert('Expiry must be in MM/YY format');
            return false;
        }
        if (!isNumeric(cvv) || (cvv.length !== 3 && cvv.length !== 4)) {
            alert('Please enter a valid CVV');
            return false;
        }
    } else if (payment.value === 'upi') {
        const upi = (safeQuery('#upiId').value || '').trim();
        if (!upi || !/@/.test(upi)) {
            alert('Please enter a valid UPI ID (e.g. name@upi)');
            return false;
        }
    }
    return true;
}

function confirmReservationHandler() {
    if (!validateCheckoutForm()) return;

    const btn = safeQuery('#confirmReservation');
    btn.textContent = 'Processing...';
    btn.disabled = true;

    // Generate order ID
    const orderId = `RES-${Date.now()}`;
    const total = calculateTotal();

    // Build cart items array with reservation data
    // Build cart items array with reservation data
    const cartItems = [{
        type: "reservation",
        name: `Table Reservation - ${reservationData.guests} guests on ${formatDateHuman(reservationData.date)} at ${formatTimeHuman(reservationData.time)}`,
        price: Number(RESERVATION_FEE) || 0, // ensure numeric
        quantity: 1,
        subtotal: Number(RESERVATION_FEE) || 0,
        reservationDate: reservationData.date,
        reservationTime: reservationData.time,
        reservationGuests: reservationData.guests
    }];


    // Get payment method
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    // Save to localStorage for profile page to capture
    localStorage.setItem("lastOrderId", orderId);
    localStorage.setItem("lastTotal", String(total));
    localStorage.setItem("lastCart", JSON.stringify(cartItems));
    localStorage.setItem("lastPaymentMethod", paymentMethod);

    setTimeout(() => {
        btn.textContent = 'Confirm Reservation';
        btn.disabled = false;
        showSuccessPage();
    }, 1200);
}

function formatCardNumberInput(e) {
    const el = e.target;
    let v = el.value.replace(/\D/g, '').slice(0, 19);
    v = v.match(/.{1,4}/g);
    el.value = v ? v.join(' ') : '';
}

function formatExpiryInput(e) {
    const el = e.target;
    let v = el.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
    el.value = v;
}
document.addEventListener('DOMContentLoaded', () => {
    startSlideshow();
    document.querySelectorAll('.indicator').forEach((ind, idx) => {
        ind.addEventListener('click', () => {
            showSlide(idx);
            startSlideshow();
        });
    });
    safeQuery('#increaseGuests').addEventListener('click', () => {
        guestCount = Math.min(MAX_GUESTS, guestCount + 1);
        reservationData.guests = guestCount;
        updateGuestDisplay();
    });
    safeQuery('#decreaseGuests').addEventListener('click', () => {
        guestCount = Math.max(MIN_GUESTS, guestCount - 1);
        reservationData.guests = guestCount;
        updateGuestDisplay();
    });
    updateGuestDisplay();

    const today = new Date().toISOString().split('T')[0];
    if (safeQuery('#reservationDate')) safeQuery('#reservationDate').setAttribute('min', today);
    if (safeQuery('#checkoutDate')) safeQuery('#checkoutDate').setAttribute('min', today);
    safeQuery('#addToCartBtn').addEventListener('click', addToCartHandler);
    safeQuery('#backToReservation').addEventListener('click', showReservationPage);
    safeQuery('#proceedToCheckout').addEventListener('click', proceedToCheckoutHandler);
    safeQuery('#backToCart').addEventListener('click', showCartPage);


    document.querySelectorAll('input[name="payment"]').forEach(r => {
        r.addEventListener('change', onPaymentMethodChange);
    });
    onPaymentMethodChange();
    safeQuery('#confirmReservation').addEventListener('click', confirmReservationHandler);

    const cardNumberEl = safeQuery('#cardNumber');
    if (cardNumberEl) cardNumberEl.addEventListener('input', formatCardNumberInput);

    const cardExpiryEl = safeQuery('#cardExpiry');
    if (cardExpiryEl) cardExpiryEl.addEventListener('input', formatExpiryInput);

    const cardCVVEl = safeQuery('#cardCVV');
    if (cardCVVEl) cardCVVEl.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
    });

    const phoneEl = safeQuery('#phone');
    if (phoneEl) phoneEl.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 15);
    });
    document.querySelectorAll('#reservationDate, #reservationTime, #specialRequests').forEach(el => {
        el.addEventListener('change', () => {
            reservationData.date = safeQuery('#reservationDate').value;
            reservationData.time = safeQuery('#reservationTime').value;
            reservationData.requests = safeQuery('#specialRequests').value;
        });
    });

    const anotherBtn = safeQuery('#makeAnotherReservation');
    if (anotherBtn) anotherBtn.addEventListener('click', () => {
        reservationData = {
            date: '',
            time: '',
            guests: 2,
            requests: '',
            foodTotal: 0
        };
        guestCount = 2;
        updateGuestDisplay();
        safeQuery('#reservationDate').value = '';
        safeQuery('#reservationTime').value = '';
        safeQuery('#specialRequests').value = '';
        showReservationPage();
    });
    renderCart();
});