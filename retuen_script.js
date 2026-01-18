// --- Modal Message Popup ---

function alertMessage(message) {
    const container = document.body;

    // Remove previous modal if exists
    const existingModal = document.getElementById("customModal");
    if (existingModal) existingModal.remove();

    const modalHtml = `
        <div id="customModal"
             class="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div class="bg-white rounded-lg p-6 shadow-2xl max-w-sm w-full">
                <h4 class="text-xl font-bold text-indigo-600 mb-4">Action Noted</h4>
                <p class="text-gray-700 mb-6">${message}</p>
                <button onclick="document.getElementById('customModal').remove()"
                        class="w-full py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700">
                    Close
                </button>
            </div>
        </div>
    `;

    container.insertAdjacentHTML("beforeend", modalHtml);
}

// --- Logo Style Change on Hover (FIXED: Element selection) ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the elements from the DOM using their IDs
    const logo = document.getElementById("shoeLogo");
    const logoTextDiv = document.getElementById("logoText");

    if (logo && logoTextDiv) {
        logo.addEventListener("mouseenter", () => {
            logo.style.backgroundColor = "#1062ab"; // A blue background
            logo.style.boxShadow = "0 0 15px rgba(16, 98, 171, 0.8)";
            
            // Change color of the two text spans inside the logo-text div
            logoTextDiv.querySelector('.text-shoe').style.color = "#ffffff";
            logoTextDiv.querySelector('.text-layers').style.color = "#ffffff";
        });

        logo.addEventListener("mouseleave", () => {
            // Resetting the styles
            logo.style.backgroundColor = "";
            logo.style.boxShadow = "";

            // Reset text colors by clearing the inline style, allowing CSS to take over
            logoTextDiv.querySelector('.text-shoe').style.color = "";
            logoTextDiv.querySelector('.text-layers').style.color = "";
        });
    } else {
        console.error("Logo elements (shoeLogo or logoText) not found on page load.");
    }
});