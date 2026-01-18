// Selecting elements
const loginForm = document.getElementById('loginForm');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const submitBtn = document.getElementById('submitBtn');
const errorMessage = document.getElementById('error-message');

// Toggle Password Visibility Logic
togglePassword.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePassword.textContent = isPassword ? 'HIDE' : 'SHOW';
});

// Form Submission Logic
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate Loading State
    submitBtn.disabled = true;
    submitBtn.textContent = 'Verifying...';
    errorMessage.style.display = 'none';

    // Get input values
    const email = document.getElementById('email').value;
    const password = passwordInput.value;

    // Simulation of a login check
    setTimeout(() => {
        if (email === "customer@ay.com" && password === "ay123") {
            window.location.href = "welcome.html"; 
        } else {
            errorMessage.style.display = 'block';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign In';
        }
    }, 1500);
});