document.getElementById('partnerForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Collect form data (optional)
    const formData = new FormData(event.target);
    const data = {};
    formData.forEach((value, key) => data[key] = value);
    console.log('Form Submitted:', data);

    // Hide submit button
    document.querySelector('#partnerForm button[type="submit"]').classList.add('hidden');

    // Hide inputs
    const inputElements = document.querySelectorAll('#partnerForm input, #partnerForm select, #partnerForm textarea');
    inputElements.forEach(el => el.style.display = 'none');

    // Hide labels
    const labelElements = document.querySelectorAll('#partnerForm label');
    labelElements.forEach(el => el.style.display = 'none');

    // Show success message
    document.getElementById('successMessage').classList.remove('hidden');
});

  document.addEventListener('DOMContentLoaded', () => {
    const logoContainer = document.getElementById('shoeLogo');

    function startWiggle() {
        logoContainer.classList.remove('wiggle');
        logoContainer.getBoundingClientRect(); // force reflow
        logoContainer.classList.add('wiggle');
    }

    logoContainer.addEventListener('click', startWiggle);

    logoContainer.addEventListener('animationend', () => {
        logoContainer.classList.remove('wiggle');
    });
});
