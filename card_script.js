document.addEventListener('DOMContentLoaded', () => {
    const cardLogos = document.querySelectorAll('.card-logo');
    const indicator = document.getElementById('card-name-indicator');

    cardLogos.forEach(logo => {
        // Event for when the mouse enters the logo area
        logo.addEventListener('mouseenter', () => {
            const cardName = logo.getAttribute('data-name');
            indicator.textContent = `Pay securely with ${cardName}.`;
            indicator.style.color = '#007bff'; // Highlight text color
        });

        // Event for when the mouse leaves the logo area
        logo.addEventListener('mouseleave', () => {
            // Revert to the default text when not hovering
            indicator.textContent = 'Hover over a card to see the name';
            indicator.style.color = '#888';
        });
    });
});