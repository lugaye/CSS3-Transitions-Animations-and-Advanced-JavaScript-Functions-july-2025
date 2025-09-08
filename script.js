// Global scope variable
let totalOrders = 0;

// Function with parameters and return value
function createOrderMessage(flavor) {
    return `You ordered a refreshing ${flavor} juice! 🍹`;
}

// Function demonstrating local scope and DOM manipulation
function handleOrder(flavor) {
    const message = createOrderMessage(flavor); // local scope
    showConfirmation(message);
    animateBox();
    totalOrders++;
    console.log(`Total orders: ${totalOrders}`);
}

// Reusable function to show confirmation message
function showConfirmation(text) {
    const confirmation = document.getElementById('confirmation');
    confirmation.textContent = text;
    confirmation.classList.remove('hidden');

    // Re-trigger fadeIn animation
    confirmation.style.animation = 'none';
    confirmation.offsetHeight; // force reflow
    confirmation.style.animation = null;
}

// Reusable function to trigger box animation
function animateBox() {
    const box = document.getElementById('juice-box');
    box.classList.remove('animate-box');

    // Re-trigger bounce animation
    void box.offsetWidth; // force reflow
    box.classList.add('animate-box');
}