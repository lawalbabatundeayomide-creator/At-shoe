// 1. Get the logo container and the toes element
const logo = document.getElementById('shoeLogo');
const toes = document.querySelector('.toes'); // Get the toes container

if (logo && toes) {
    // 2. Add an event listener for when the mouse enters (hovers over)
    logo.addEventListener('mouseenter', () => {
        // Start the wiggle animation on the toes
        toes.classList.add('wiggle'); 
        
        // This log helps confirm the script is running
        console.log("Logo hovered: Toes wiggling."); 
    });

    // 3. Add an event listener for when the animation ends
    toes.addEventListener('animationend', () => {
        // Remove the class so the animation can play again on next hover
        toes.classList.remove('wiggle');
    });

    // We don't need a mouseleave listener for the animation since it removes itself
    // after it completes via 'animationend'
    
} else {
    // Log an error if the element is not found, which helps in debugging
    console.error("Error: Required elements (shoeLogo and .toes) not found. Check your HTML.");
}