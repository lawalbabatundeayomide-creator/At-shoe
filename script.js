// ------- SHOE DATA -------// 
const shoes = [
    {
        name: "Chelsea Boot",
        image: "IMG-20251122-ayshoe....1.jpg",
    },
    {
        name: "Glossy Loafer",
        image: "IMG-20251122-ay shoe....16.jpg",
    },
    {
        name: "Oran Sandals",
        image: "IMG-2025112-ay shoe....4.jpg",
    },
    {
        name: "Penny Loafer Sneakers",
        image: "IMG-20251122-ay shoe....15.jpg",
    },
    {
        name: "Classic Sneakers",
        image: "IMG-20251122-ay shjoe....9.jpg",
    },
    {
        name: "Men's Suede-Leather",
        image: "IMG-20251122-ay shoe....7.jpg",
    },
    
    {
        name: "Gucci Slide",
        image: "IMG-20251122-ay shoe....8.jpg",
    },
    {
        name: "Classic Sneakers",
        image: "IMG-20251122-ayshoes....3.jpg",
    },
    {
        name: "Classic Sneakers",
        image: "IMG-20251122-ayshoes....5.jpg",
    },
    {
        name: "Leather Boot",
        image: "IMG-20251122-ayshoe....2.jpg",
    },
    {
        name: "Classic Sneakers",
        image: "IMG-20251122-ay shoe....11.jpg",
    }, {
        name: "Slide Sandal",
        image: "IMG-20251122-ay shoe....13.jpg",
    }, {
        name: "Classic Loafer Silhouette",
        image: "IMG-20251122-ay shoe....17.jpg",
    }, {
        name: "Chunky Sneaker",
        image: "IMG-20251122-ay shoe....22.jpg",
    }, {
        name: "Slide Sandal",
        image: "IMG-20251122-ay shoe....18.jpg",
    }, {
        name: "Men's Slide",
        image: "IMG-20251122-ay shoe....10.jpg",
    },
];

// Select the logo and the toes elements
const logo = document.getElementById('shoeLogo');
const toes = document.querySelectorAll('.toe');
// Select logo text elements for hover effect
const logoText = document.querySelector('.logo-text');

// --- Logo Wiggle Animation on Click ---
logo.addEventListener('click', () => {
    
    toes.forEach((toe, index) => {
        
        setTimeout(() => {
            toe.classList.add('wiggle');
            
            setTimeout(() => {
                toe.classList.remove('wiggle');
            }, 500);
            
        }, index * 100); // 100ms delay between each toe wiggle
    });
});

// --- Logo Style Change on Hover ---
logo.addEventListener("mouseenter", () => {
    logo.style.backgroundColor = "#1062ab"; // A blue background
    logoText.style.color = "#ffffff"; // White text 
    logo.style.boxShadow = "0 0 15px rgba(16, 98, 171, 0.8)";
});

logo.addEventListener("mouseleave", () => {
    // Resetting the styles
    logo.style.backgroundColor = "";
    logoText.style.color = "";
    logo.style.boxShadow = "";
});


// ------- FUNCTION TO DISPLAY SHOES -------
function loadProducts() {
    const grid = document.getElementById("productGrid");

    shoes.forEach((shoe) => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${shoe.image}" alt="${shoe.name}">
            <h3>${shoe.name}</h3>

            <select>
                <option selected disabled>Select Size</option>
                <option>38</option>
                <option>39</option>
                <option>40</option>
                <option>41</option>
                <option>42</option>
                <option>43</option>
            </select>

            <select>
                <option selected disabled>Select Color</option>
                <option>Black</option>
                <option>White</option>
                <option>Red</option>
                <option>Blue</option>
            </select>

            <select>
                <option selected disabled>Select Length</option>
                <option>Short</option>
                <option>Medium</option>
                <option>Long</option>
            </select>
            <a href="add_to_cart.html">
                <button>Add to Cart</button>
            </a>
        `;

        grid.appendChild(card);
    });
}

// --- Simple hover animation for social icons ---
document.querySelectorAll(".footer-social i").forEach(icon => {
    icon.addEventListener("mouseover", () => {
        icon.style.transform = "scale(1.2)";
    });

    icon.addEventListener("mouseout", () => {
        icon.style.transform = "scale(1)";
    });
});


// Initialize the product loading when the script runs
loadProducts();

document.addEventListener('DOMContentLoaded', function () {

    // Add "is-loaded" class to footer (footer id might be missing, but keeping the logic)
    const footer = document.getElementById('main-footer');
    if (footer) {
        footer.classList.add('is-loaded');
    }

    // Event Delegation for Payment Icons (prevents errors)
    document.addEventListener('click', function (event) {
        if (event.target.classList.contains('payment-icon-img')) {
            const iconAlt = event.target.alt || 'Unknown Icon';
            console.log('Payment icon clicked:', iconAlt);
        }
    });
});