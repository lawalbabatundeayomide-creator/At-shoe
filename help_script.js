document.addEventListener('DOMContentLoaded', () => {
    // Select all FAQ question buttons
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            // Get the parent item of the clicked button
            const faqItem = question.parentElement;
            
            // Find the hidden answer content (the element right after the button)
            const answer = question.nextElementSibling;

            // Toggle the 'active' class on the parent item for styling
            faqItem.classList.toggle('active');

            // Toggle the 'hidden' class on the answer content
            answer.classList.toggle('hidden');

            // Optional: If you want only ONE answer open at a time (Uncomment this block):
            /*
            faqQuestions.forEach(otherQuestion => {
                const otherItem = otherQuestion.parentElement;
                const otherAnswer = otherQuestion.nextElementSibling;

                if (otherItem !== faqItem && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherAnswer.classList.add('hidden');
                }
            });
            */
        });
    });

    console.log("FAQ accordion script loaded.");
});