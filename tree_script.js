document.addEventListener('DOMContentLoaded', () => {
    // Target the element where the tree count will be displayed
    const treeCountElement = document.getElementById('trees-planted');
    
    // Set the target number (use a realistic, dynamic number from your backend in a real scenario)
    const targetTrees = 7650; // Example target number
    const duration = 2000; // Duration of the animation in milliseconds (2 seconds)
    const framesPerSecond = 60;
    const intervalTime = 1000 / framesPerSecond;
    
    let currentCount = 0;
    const increment = Math.ceil(targetTrees / (duration / intervalTime));

    const counter = setInterval(() => {
        currentCount += increment;
        
        // Stop the counter once it reaches or exceeds the target
        if (currentCount >= targetTrees) {
            currentCount = targetTrees;
            clearInterval(counter);
        }
        
        // Update the display, formatted with locale strings for commas
        treeCountElement.textContent = currentCount.toLocaleString();
    }, intervalTime);
    
    console.log(`Starting counter animation to reach ${targetTrees} trees.`);
});