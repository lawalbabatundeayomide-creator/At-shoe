document.addEventListener('DOMContentLoaded', () => {
    // Get all the buttons that are meant to toggle content
    const toggleButtons = document.querySelectorAll('.toggle-content');

    // Loop through each button and attach an event listener
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Find the immediate next element sibling which has the class 'content'
            const content = button.nextElementSibling;
            
            // Check if the content element exists and has the 'hidden' class
            if (content && content.classList.contains('content')) {
                // Toggle the 'hidden' class on the content
                content.classList.toggle('hidden');

                // Change the button text based on the content's visibility
                if (content.classList.contains('hidden')) {
                    button.textContent = 'Read More';
                } else {
                    button.textContent = 'Read Less';
                }
            }
        });
    });
});