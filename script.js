const productContainer = document.getElementById("product-container");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Mock API function
async function mockFetchProducts() {
    const response = await fetch("products.json");

    if (!response.ok) {
        throw new Error("Failed to load products");
    }

    return await response.json();
}

// Validate product data
function validateProducts(products) {
    if (!Array.isArray(products)) {
        throw new Error("Product data must be an array.");
    }

    products.forEach((product, index) => {
        if (
            !product.product_id ||
            !product.name ||
            !product.category ||
            typeof product.price !== "number" ||
            typeof product.stock !== "number" ||
            product.price < 0 ||
            product.stock < 0
        ) {
            throw new Error(`Invalid product data at item ${index + 1}.`);
        }
    });
}

// Display products
function displayProducts(products) {
    productContainer.innerHTML = "";

    if (products.length === 0) {
        productContainer.innerHTML = "<h2>No products found!</h2>";
        return;
    }

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>Product ID: ${product.product_id}</p>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price}</p>
            <p>Stock: ${product.stock}</p>
        `;

        productContainer.appendChild(card);
    });
}

// Load products
async function loadProducts() {
    loading.style.display = "block";
    error.textContent = "";
    productContainer.innerHTML = "";

    try {
        const products = await mockFetchProducts();
        validateProducts(products);
        displayProducts(products);
    }
    catch (err) {
        error.textContent = err.message;
    }
    finally {
        loading.style.display = "none";
    }
}

loadProducts();