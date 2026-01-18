/* register.js */
const form = document.getElementById('registerForm');
const btn = document.getElementById('btn-submit');
const msg = document.getElementById('status-msg');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const pass = document.getElementById('password').value;
    const confirm = document.getElementById('confirm-pass').value;

    // Reset error message
    msg.classList.add('hidden');

    // 1. Check password length
    if (pass.length < 8) {
        msg.textContent = "Password must be at least 8 characters.";
        msg.classList.remove('hidden');
        return;
    }

    // 2. Check if passwords match
    if (pass !== confirm) {
        msg.textContent = "Passwords do not match.";
        msg.classList.remove('hidden');
        return;
    }

    // 3. Fake success behavior
    btn.disabled = true;
    btn.textContent = "WELCOME TO THE CLUB...";

    setTimeout(() => {
        alert("Account Created! Welcome to AY Shoecollection.");
        window.location.href = "index.html"; // Go to login
    }, 2000);
});