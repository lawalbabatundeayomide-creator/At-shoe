document.addEventListener('DOMContentLoaded', () => {
    const optOutAdCheckbox = document.getElementById('opt-out-ad');
    const saveButton = document.getElementById('save-ad-preferences');
    const statusMessage = document.getElementById('status-message');

    // --- 1. Load Initial Preference (Simulated) ---
    const loadPreference = () => {
        // Retrieve the saved preference. Default is 'true' (Opted IN)
        const isOptedIn = localStorage.getItem('adPreferenceOptIn') === 'false' ? false : true;
        
        optOutAdCheckbox.checked = isOptedIn;
        statusMessage.textContent = isOptedIn ? 'Personalized ads are currently ON.' : 'Personalized ads are currently OFF.';
    };

    // --- 2. Save Preference ---
    const savePreferences = () => {
        // Collect the current state (checked means Opted IN)
        const isOptedIn = optOutAdCheckbox.checked;
        
        // Save to local storage (simulating a backend call)
        localStorage.setItem('adPreferenceOptIn', isOptedIn);

        // Provide User Feedback
        statusMessage.textContent = `Preference saved: Personalized ads are now ${isOptedIn ? 'ON' : 'OFF'}!`;
        statusMessage.style.color = isOptedIn ? '#555' : '#CC3333'; // Red if opting out
        
        // Reset message after a delay
        setTimeout(() => {
            statusMessage.textContent = isOptedIn ? 'Personalized ads are currently ON.' : 'Personalized ads are currently OFF.';
            statusMessage.style.color = '#555';
        }, 4000);
    };

    // --- 3. Event Listeners ---
    saveButton.addEventListener('click', savePreferences);
    
    // Load preferences when the page is ready
    loadPreference();
});