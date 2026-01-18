console.log("Ay Shoe Collection Shipping Information page loaded.");

// --- Order Tracking Logic ---

function trackOrder() {
    // Note: prompt() is generally discouraged for modern web development, 
    // but kept here as per your original code.
    const trackingNumber = prompt('Please enter your order tracking number:'); 
    if (trackingNumber) {
        showMessage(`Searching for tracking number: ${trackingNumber}. Check your email for the official tracking link.`);
    } else {
        showMessage('Tracking canceled or number not entered.');
    }
}

function showMessage(message) {
    const old = document.getElementById('customModal');
    if (old) old.remove();

    const modal = `
        <div id="customModal" class="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div class="bg-white rounded-lg p-6 shadow-2xl max-w-sm w-full">
                <h4 class="text-xl font-bold text-indigo-600 mb-4">Shipping Notification</h4>
                <p class="text-gray-700 mb-6">${message}</p>
                <button onclick="document.getElementById('customModal').remove()" 
                        class="w-full py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition">
                    Close
                </button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modal);
}

// Attach event listener to the "Track Order" button
document.getElementById("trackOrderBtn").addEventListener("click", function (e) {
    e.preventDefault();
    trackOrder();
});

// --- Logo Hover/Interaction Logic ---

const logo = document.getElementById("shoeLogo");
const logoText = document.getElementById("logoText"); // Now correctly selected since we added the ID in HTML

if (logo && logoText) { 
    logo.addEventListener("mouseenter", () => {
        // Apply hover styles defined in the original script
        logo.style.backgroundColor = "#1062ab"; 
        logo.style.boxShadow = "0 0 15px rgba(16, 98, 171, 0.8)";

        // Change text color to white
        // Use querySelector to target the spans inside logoText
        const textShoe = logoText.querySelector('.text-shoe');
        const textLayers = logoText.querySelector('.text-layers');

        if (textShoe) textShoe.style.color = "#ffffff";
        if (textLayers) textLayers.style.color = "#ffffff";
    });

    logo.addEventListener("mouseleave", () => {
        // Resetting the styles
        logo.style.backgroundColor = "";
        logo.style.boxShadow = "";
        
        // Reset text colors by clearing the inline style, allowing CSS variables to take over
        const textShoe = logoText.querySelector('.text-shoe');
        const textLayers = logoText.querySelector('.text-layers');

        if (textShoe) textShoe.style.color = "";
        if (textLayers) textLayers.style.color = "";
    });
} else {
    console.error("One or more logo elements (shoeLogo or logoText) were not found.");
}