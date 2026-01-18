// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide Icons (to render the SVG icons)
    lucide.createIcons();

    // Get elements
    const form = document.getElementById('contactForm');
    const messageBox = document.getElementById('messageBox');
    
    // Function to handle form submission
    form.addEventListener('submit', function(event) {
        // Prevent the default form submission behavior
        event.preventDefault(); 
        
        // In a real application, you would send this data to a server using fetch() or XMLHttpRequest.
        // For this example, we will simulate a successful submission.

        // 1. Hide the form button and disable inputs (optional but good UX)
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        
        submitButton.textContent = "Sending...";
        submitButton.disabled = true;
        submitButton.classList.remove('bg-blue-600', 'hover:bg-blue-700');
        submitButton.classList.add('bg-gray-400', 'cursor-not-allowed');
        
        // 2. Simulate network delay (e.g., 1.5 seconds)
        setTimeout(() => {
            // 3. Reset the form fields
            form.reset();
            
            // 4. Show the success message box
            messageBox.classList.remove('hidden');
            messageBox.classList.remove('bg-red-100', 'text-red-700'); // Ensure error styles are gone
            messageBox.classList.add('bg-green-100', 'border-green-400', 'text-green-700');
            messageBox.innerHTML = '<p class="font-medium">Thank you!</p><p class="text-sm">Your message has been received. We will get back to you soon.</p>';

            // 5. Restore the button state
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
            submitButton.classList.remove('bg-gray-400', 'cursor-not-allowed');
            submitButton.classList.add('bg-blue-600', 'hover:bg-blue-700');

            // 6. Automatically hide the success message after 5 seconds
            setTimeout(() => {
                messageBox.classList.add('hidden');
            }, 5000);
            
        }, 1500); // 1.5 second delay simulation
    });

    // Basic function to handle form submission error (optional)
    function handleError(error) {
        // In a real scenario, this would be called if the fetch() fails
        messageBox.classList.remove('hidden', 'bg-green-100', 'text-green-700');
        messageBox.classList.add('bg-red-100', 'text-red-700', 'border-red-400');
        messageBox.innerHTML = '<p class="font-medium">Error!</p><p class="text-sm">Could not send message. Please try again later.</p>';
        console.error('Form submission failed:', error);
    }
});