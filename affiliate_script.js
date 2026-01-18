document.addEventListener('DOMContentLoaded', () => {
    
    const form = document.getElementById('affiliate-form');
    const successMessage = document.getElementById('success-message');
    const errorBox = document.getElementById('error-message');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const requiredFields = ['name', 'email', 'platform'];
        let isValid = true;

        requiredFields.forEach(id => {
            const input = document.getElementById(id);
            if (!input.value.trim()) {
                isValid = false;
                input.style.border = "2px solid red";
            } else {
                input.style.border = "1px solid #d1d5db";
            }
        });

        if (isValid) {
            form.reset();
            form.classList.add('hidden');
            successMessage.classList.remove('hidden');

            setTimeout(() => {
                successMessage.classList.add('hidden');
                form.classList.remove('hidden');
            }, 5000);

        } else {
            errorBox.classList.remove('hidden');
            errorBox.textContent = "Please fill out all required fields.";

            setTimeout(() => {
                errorBox.classList.add('hidden');
            }, 3000);
        }
    });

    // Auto-set current year
    document.getElementById('year').textContent = new Date().getFullYear();
});
const logo = document.getElementById('shoeLogo');
const toes = document.querySelectorAll('.toe');
// Select logo text elements for specific hover effect
const textShoe = document.querySelector('.text-shoe');
const textLayers = document.querySelector('.text-layers');


// --- Logo Wiggle Animation on Click ---
logo.addEventListener('click', () => {
    // Prevent animation from re-running if already animating
    if (logo.classList.contains('animating')) return;
    logo.classList.add('animating'); // Add a class to block multiple clicks

    toes.forEach((toe, index) => {
        setTimeout(() => {
            toe.classList.add('wiggle');
            
            setTimeout(() => {
                toe.classList.remove('wiggle');
                // Remove 'animating' class after the last toe's animation is complete
                if (index === toes.length - 1) {
                    logo.classList.remove('animating');
                }
            }, 500);
            
        }, index * 100); 
    });
});

// --- Logo Style Change on Hover ---
logo.addEventListener("mouseenter", () => {
    // Apply background and shadow to the container
    logo.style.backgroundColor = "#1062ab"; 
    logo.style.boxShadow = "0 0 15px rgba(16, 98, 171, 0.8)";
    
    // Apply white text color to the specific text parts
    textShoe.style.color = "#ffffff";
    textLayers.style.color = "#ffffff";
});

logo.addEventListener("mouseleave", () => {
    // Resetting the styles
    logo.style.backgroundColor = "";
    logo.style.boxShadow = "";
    
    // Reset text color by clearing the inline style, allowing CSS variables to take over
    textShoe.style.color = ""; 
    textLayers.style.color = "";
});