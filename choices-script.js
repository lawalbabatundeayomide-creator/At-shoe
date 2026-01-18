document.addEventListener('DOMContentLoaded', () => {
    const optOutSaleCheckbox = document.getElementById('opt-out-sale');
    const marketingEmailCheckbox = document.getElementById('marketing-email');
    const analyticsTrackingCheckbox = document.getElementById('analytics-tracking');
    const saveButton = document.getElementById('save-preferences');
    const statusMessage = document.getElementById('status-message');

    // --- 1. Load Initial Preferences (Simulated) ---
    const loadPreferences = () => {
        // In a real application, you would make an AJAX call to your backend
        // to retrieve the user's actual saved preferences.
        const savedPrefs = JSON.parse(localStorage.getItem('userPrivacyChoices')) || {
            optOutSale: true,
            marketingEmail: true,
            analyticsTracking: true
        };

        // Note: The opt-out sale checkbox is often interpreted inversely:
        // checked = user *wants* to receive/allow.
        // We set the checkbox checked status based on the loaded preferences.
        optOutSaleCheckbox.checked = savedPrefs.optOutSale;
        marketingEmailCheckbox.checked = savedPrefs.marketingEmail;
        analyticsTrackingCheckbox.checked = savedPrefs.analyticsTracking;
        
        statusMessage.textContent = 'Preferences loaded from your last session.';
    };

    // --- 2. Save Preferences ---
    const savePreferences = () => {
        // Collect the current state of the toggles
        const newPrefs = {
            optOutSale: optOutSaleCheckbox.checked,
            marketingEmail: marketingEmailCheckbox.checked,
            analyticsTracking: analyticsTrackingCheckbox.checked
        };
        
        // In a real application, you would send 'newPrefs' to your backend via an API call (e.g., fetch())
        // For this demo, we use local storage.
        localStorage.setItem('userPrivacyChoices', JSON.stringify(newPrefs));

        // Provide User Feedback
        statusMessage.textContent = 'Preferences successfully saved!';
        statusMessage.style.color = '#28a745'; // Success green

        // Reset message after a delay
        setTimeout(() => {
            statusMessage.textContent = 'Preferences are currently loaded.';
            statusMessage.style.color = '#555';
        }, 3000);
    };

    // --- 3. Event Listeners ---
    saveButton.addEventListener('click', savePreferences);
    
    // Load preferences when the page is ready
    loadPreferences();
});