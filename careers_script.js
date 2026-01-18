// support_script.js

document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------------------------------
    // 1. FAQ Accordion Functionality
    // -----------------------------------------------------------------

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        // Add SVG for the arrow icon
        const arrowSvg = `
            <svg class="arrow-icon w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
        `;
        question.querySelector('.arrow-icon').innerHTML = arrowSvg;


        question.addEventListener('click', () => {
            // Close other open answers
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherQuestion.classList.remove('active');
                    otherAnswer.classList.remove('active');
                }
            });

            // Toggle the clicked answer
            question.classList.toggle('active');
            answer.classList.toggle('active');
            
            // Adjust max-height for smooth transition based on content height
            if (answer.classList.contains('active')) {
                // Set the max-height to the scroll height for the transition to work
                answer.style.maxHeight = answer.scrollHeight + 50 + "px"; // +50px for padding
            } else {
                answer.style.maxHeight = 0;
            }
        });
    });

    // -----------------------------------------------------------------
    // 2. Search Functionality
    // -----------------------------------------------------------------

    const searchInput = document.getElementById('supportSearch');
    const faqContainer = document.getElementById('faqContainer');
    const noResultsDiv = document.getElementById('noResults');
    const searchOutputDiv = document.getElementById('searchOutput');
    const allQuestions = document.querySelectorAll('.faq-item');
    const allTitles = document.querySelectorAll('.faq-title');

    searchInput.addEventListener('input', simulateSearch);

    function simulateSearch() {
        const query = searchInput.value.toLowerCase().trim();
        let resultsCount = 0;

        // Hide all elements initially
        allQuestions.forEach(q => q.style.display = 'none');
        allTitles.forEach(t => t.style.display = 'none');

        if (query.length === 0) {
            // Show all when search is empty
            allQuestions.forEach(q => q.style.display = 'block');
            allTitles.forEach(t => t.style.display = 'block');
            noResultsDiv.classList.add('hidden');
            searchOutputDiv.classList.add('hidden');
            return;
        }

        // Filter and show matching questions
        allQuestions.forEach(item => {
            const questionText = item.querySelector('.faq-question span').textContent.toLowerCase();
            const answerText = item.querySelector('.faq-answer p').textContent.toLowerCase();
            const title = item.previousElementSibling; // Get the category title

            if (questionText.includes(query) || answerText.includes(query)) {
                item.style.display = 'block';
                // Also show the category title for the result
                if (title && title.classList.contains('faq-title')) {
                    title.style.display = 'block';
                }
                resultsCount++;
            }
        });

        // Update results display
        if (resultsCount > 0) {
            noResultsDiv.classList.add('hidden');
            searchOutputDiv.textContent = `Showing ${resultsCount} results for "${searchInput.value}"`;
            searchOutputDiv.classList.remove('hidden');
        } else {
            noResultsDiv.classList.remove('hidden');
            searchOutputDiv.classList.add('hidden');
        }
    }

    // -----------------------------------------------------------------
    // 3. Contact Button Alert (Kept for completeness)
    // -----------------------------------------------------------------

    window.alertMessage = function(message) {
        alert(message);
    }
});