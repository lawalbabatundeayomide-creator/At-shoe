// support.js

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Utility Function: Inject Arrow SVG ---
    function injectArrowSvg(element) {
        const svg = `
            <svg class="arrow-icon w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
        `;
        element.innerHTML = svg;
    }


    // -----------------------------------------------------------------
    // 1. FAQ Accordion Functionality
    // -----------------------------------------------------------------

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        // Replace the placeholder SVG with the actual icon
        injectArrowSvg(question.querySelector('.arrow-icon'));

        question.addEventListener('click', () => {
            // Close other open answers first
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherQuestion.classList.remove('active');
                    otherAnswer.classList.remove('active');
                    otherAnswer.style.maxHeight = 0; // Collapse visually
                }
            });

            // Toggle the clicked answer
            question.classList.toggle('active');
            answer.classList.toggle('active');
            
            if (answer.classList.contains('active')) {
                // Set max-height to the actual scroll height + padding for smooth animation
                // 50px is a safe buffer for the 1.5rem padding defined in CSS
                answer.style.maxHeight = answer.scrollHeight + 50 + "px"; 
            } else {
                answer.style.maxHeight = 0;
            }
        });
    });


    // -----------------------------------------------------------------
    // 2. Search Functionality
    // -----------------------------------------------------------------

    const searchInput = document.getElementById('supportSearch');
    const noResultsDiv = document.getElementById('noResults');
    const searchOutputDiv = document.getElementById('searchOutput');
    const allQuestions = document.querySelectorAll('.faq-item');
    const allTitles = document.querySelectorAll('.faq-title');

    // Use 'input' event for real-time filtering as the user types
    searchInput.addEventListener('input', filterFAQs);

    function filterFAQs() {
        const query = searchInput.value.toLowerCase().trim();
        let resultsCount = 0;

        // Hide search output/no results until filtering is complete
        searchOutputDiv.classList.add('hidden');
        noResultsDiv.classList.add('hidden');

        // Hide all elements initially
        allQuestions.forEach(q => q.style.display = 'none');
        allTitles.forEach(t => t.style.display = 'none');

        if (query.length === 0) {
            // Show all when search is empty
            allQuestions.forEach(q => q.style.display = 'block');
            allTitles.forEach(t => t.style.display = 'block');
            return;
        }

        // Filter and show matching questions
        allQuestions.forEach(item => {
            const questionText = item.querySelector('.faq-question span').textContent.toLowerCase();
            const answerText = item.querySelector('.faq-answer p').textContent.toLowerCase();
            const title = item.previousElementSibling; // Get the category title

            if (questionText.includes(query) || answerText.includes(query)) {
                item.style.display = 'block';
                // Ensure the category title is visible for the result
                if (title && title.classList.contains('faq-title')) {
                    title.style.display = 'block';
                }
                resultsCount++;
            }
        });

        // Update results message
        if (resultsCount > 0) {
            searchOutputDiv.textContent = `Showing ${resultsCount} results for "${searchInput.value}"`;
            searchOutputDiv.classList.remove('hidden');
        } else {
            noResultsDiv.classList.remove('hidden');
        }
    }

    // -----------------------------------------------------------------
    // 3. Contact Button Alert 
    // -----------------------------------------------------------------

    // Make the alert function globally accessible for the inline onclick handler
    window.alertMessage = function(message) {
        alert(message);
    }
});
// --- Logo Style Change on Hover ---
logo.addEventListener("mouseenter", () => {
    logo.style.backgroundColor = "#1062ab"; // A blue background
    logoText.style.color = "#ffffff"; // White text 
    logo.style.boxShadow = "0 0 15px rgba(16, 98, 171, 0.8)";
});

logo.addEventListener("mouseleave", () => {
    // Resetting the styles
    logo.style.backgroundColor = "";
    logoText.style.color = "";
    logo.style.boxShadow = "";
});
