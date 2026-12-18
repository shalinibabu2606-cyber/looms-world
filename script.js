
const products = [
    {
        id: 1,
        name: "Classic T-Shirt",
        category: "T-Shirt",
        price: 499,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Premium Shirt",
        category: "Shirt",
        price: 799,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        id: 3,
        name: "Denim Jeans",
        category: "Jeans",
        price: 999,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
    },
    {
        id: 4,
        name: "Casual Shoes",
        category: "Shoes",
        price: 1299,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    }
];

let cart = [];
let wishlist = [];
let currentLanguage = "en";

function displayProducts(items) {
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    if (items.length === 0) {
        grid.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <div class="card-actions">
                    <button onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                    <button class="wishlist"
                        onclick="addToWishlist(${product.id})">
                        ♡
                    </button>
                </div>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCounts();
    alert("Product added to cart!");
}

function addToWishlist(id) {
    if (!wishlist.includes(id)) {
        wishlist.push(id);
        updateCounts();
        alert("Added to wishlist!");
    } else {
        alert("Already in wishlist!");
    }
}

function updateCounts() {
    document.getElementById("cartCount").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("wishCount").innerText =
        wishlist.length;
}

function showCart() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = 0;
    let message = "YOUR CART\n\n";

    cart.forEach(item => {
        total += item.price * item.quantity;
        message += `${item.name} x ${item.quantity}\n`;
    });

    message += `\nTotal: ₹${total}`;
    alert(message);
}

function showWishlist() {
    if (wishlist.length === 0) {
        alert("Your wishlist is empty!");
        return;
    }

    const names = wishlist.map(id =>
        products.find(p => p.id === id).name
    );

    alert("YOUR WISHLIST\n\n" + names.join("\n"));
}

function filterProducts(category) {
    const filtered = category === "All"
        ? products
        : products.filter(p => p.category === category);

    displayProducts(filtered);
}

function searchProducts() {
    const value = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value) ||
        p.category.toLowerCase().includes(value)
    );

    displayProducts(filtered);
}

function voiceSearch() {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice search is not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = currentLanguage === "ta" ? "ta-IN" : "en-IN";

    recognition.onresult = event => {
        document.getElementById("searchInput").value =
            event.results[0][0].transcript;

        searchProducts();
    };

    recognition.start();
}

function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "ta" : "en";

    document.querySelectorAll("[data-en]").forEach(element => {
        element.innerText = element.dataset[currentLanguage];
    });

    document.getElementById("heroTitle").innerHTML =
        currentLanguage === "ta"
            ? "உங்கள் ஸ்டைல்<br>உங்கள் அடையாளம்."
            : "Fashion is<br>your identity.";

    document.getElementById("heroText").innerText =
        currentLanguage === "ta"
            ? "LOOMS WORLD உடன் உங்கள் ஸ்டைலை கண்டறியுங்கள்."
            : "Discover your style with LOOMS WORLD.";

    document.getElementById("aboutText").innerText =
        currentLanguage === "ta"
            ? "உங்கள் ஃபேஷன், உங்கள் அடையாளம்."
            : "Your fashion, your identity. Shop with confidence.";
}

displayProducts(products);
