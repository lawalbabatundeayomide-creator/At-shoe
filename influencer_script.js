document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('influencerForm');
    const successMessage = document.getElementById('successMessage');
    const formCard = document.querySelector('.form-card');
    const nav = document.getElementById('mainNav');
    const menuButton = document.getElementById('menuButton');

    // Mobile nav toggle
    menuButton.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // Form submission handler
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        form.style.display = "none";

        const tempMsg = document.createElement('p');
        tempMsg.textContent = "Processing application...";
        tempMsg.style.textAlign = "center";
        tempMsg.style.color = "var(--color-brand-indigo)";
        tempMsg.id = "tempMsg";
        tempMsg.style.padding = "1rem";
        formCard.insertBefore(tempMsg, successMessage);

        setTimeout(() => {
            document.getElementById("tempMsg").remove();
            successMessage.style.display = "block";
            successMessage.scrollIntoView({ behavior: "smooth" });
        }, 1500);
    });
});
