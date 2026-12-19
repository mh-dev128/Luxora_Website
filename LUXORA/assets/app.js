/*
 * LUXORA storefront interactions
 * --------------------------------
 * Product catalogue, collection filters, product details and shopping bag.
 * This is a front-end demonstration: checkout does not collect payment.
 */

const PRODUCTS = [
    {
        id: "noir",
        name: "Noir Éternel",
        category: "Signature",
        price: 1890,
        old: 2190,
        tag: "Bestseller",
        color: "Obsidian / Gold",
        movement: "Automatic calibre L08",
        water: "5 ATM",
        desc: "A study in contrast. Deep obsidian tones meet warm gold accents in a quietly confident silhouette made for evenings that become stories.",
        img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: "aurelia",
        name: "Aurelia 38",
        category: "Classic",
        price: 1450,
        tag: "New arrival",
        color: "Champagne / Gold",
        movement: "Automatic calibre A12",
        water: "3 ATM",
        desc: "A luminous champagne dial, refined proportions and a softly polished case. An everyday heirloom with an unmistakable presence.",
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: "midnight",
        name: "Midnight Steel",
        category: "Sport",
        price: 2150,
        color: "Steel / Midnight",
        movement: "Automatic calibre M21",
        water: "10 ATM",
        desc: "A modern instrument with crisp geometry and a midnight dial. Built for movement, finished for the moments in between.",
        img: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: "heritage",
        name: "Heritage 1948",
        category: "Classic",
        price: 1680,
        color: "Silver / Ivory",
        movement: "Manual wind H48",
        water: "3 ATM",
        desc: "Inspired by the enduring language of vintage watchmaking: elegant numerals, a balanced dial and thoughtful restraint.",
        img: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: "sable",
        name: "Sable Moonphase",
        category: "Signature",
        price: 2890,
        tag: "Limited",
        color: "Black / Rose gold",
        movement: "Automatic moonphase",
        water: "5 ATM",
        desc: "A poetic complication framed by a sculpted rose-gold case. The moonphase display brings a little wonder to every day.",
        img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: "atlas",
        name: "Atlas Chronograph",
        category: "Sport",
        price: 2390,
        color: "Graphite / Steel",
        movement: "Automatic chronograph",
        water: "10 ATM",
        desc: "Purposeful chronograph detailing, tactile pushers and a confident stance. Precision with a distinctly contemporary edge.",
        img: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: "celeste",
        name: "Céleste 32",
        category: "Classic",
        price: 1290,
        color: "Pearl / Silver",
        movement: "Swiss quartz C32",
        water: "3 ATM",
        desc: "A delicate expression of clarity and light. The Céleste pairs graceful proportions with a clean, beautifully legible face.",
        img: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=1000&q=85"
    },
    {
        id: "onyx",
        name: "Onyx Reserve",
        category: "Signature",
        price: 3250,
        tag: "Exclusive",
        color: "Onyx / Platinum",
        movement: "Automatic calibre OR9",
        water: "5 ATM",
        desc: "The collection’s most dramatic expression. A dark, architectural dial and platinum-tone finishing create a piece that speaks softly and carries presence.",
        img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85"
    }
];

const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
});

function formatPrice(amount) {
    return currency.format(amount);
}

function readCart() {
    try {
        return JSON.parse(localStorage.getItem("luxora-cart") || "[]");
    } catch (error) {
        console.warn("The saved LUXORA bag could not be read.", error);
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("luxora-cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const itemCount = readCart().reduce((total, item) => total + item.qty, 0);

    document.querySelectorAll(".cart-count").forEach((counter) => {
        counter.textContent = itemCount;
    });
}

function showToast(message) {
    let toast = document.querySelector(".toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast";
        document.body.append(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(window.luxoraToastTimer);
    window.luxoraToastTimer = window.setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function addToCart(productId, quantity = 1) {
    const cart = readCart();
    const existingItem = cart.find((item) => item.id === productId);
    const product = PRODUCTS.find((item) => item.id === productId);

    if (!product) return;

    if (existingItem) {
        existingItem.qty += quantity;
    } else {
        cart.push({ id: productId, qty: quantity });
    }

    saveCart(cart);
    showToast(`${product.name} added to your bag.`);
}

function createProductCard(product) {
    const tag = product.tag
        ? `<span class="tag">${product.tag}</span>`
        : "";

    return `
        <article class="product-card">
            <a href="product.html?id=${product.id}" aria-label="View ${product.name}">
                <div class="product-image">
                    ${tag}
                    <img src="${product.img}" alt="${product.name}" loading="lazy">
                </div>
            </a>
            <div class="product-info">
                <span class="category">${product.category} collection</span>
                <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
                <div class="stars" aria-label="Rated 4.9 out of 5">
                    ★★★★★ <span>(4.9)</span>
                </div>
                <div class="product-bottom">
                    <span class="price">${formatPrice(product.price)}</span>
                    <button class="filter" type="button" data-add="${product.id}">＋ Add</button>
                </div>
            </div>
        </article>
    `;
}

function renderProductCards(container, products) {
    if (!container) return;

    container.innerHTML = products.map(createProductCard).join("");

    container.querySelectorAll("[data-add]").forEach((button) => {
        button.addEventListener("click", () => addToCart(button.dataset.add));
    });
}

function renderFeaturedProducts() {
    const featuredGrid = document.querySelector("#featured-grid");
    renderProductCards(featuredGrid, PRODUCTS.slice(0, 4));
}

function renderCollection() {
    const collectionGrid = document.querySelector("#collection-grid");
    if (!collectionGrid) return;

    let selectedCategory = "All";
    let selectedSort = "featured";

    function drawCollection() {
        let visibleProducts = PRODUCTS.filter((product) => {
            return selectedCategory === "All" || product.category === selectedCategory;
        });

        if (selectedSort === "low") {
            visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
        } else if (selectedSort === "high") {
            visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
        }

        renderProductCards(collectionGrid, visibleProducts);
    }

    document.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
            document.querySelectorAll("[data-filter]").forEach((filter) => {
                filter.classList.remove("active");
            });

            button.classList.add("active");
            selectedCategory = button.dataset.filter;
            drawCollection();
        });
    });

    document.querySelector("#sort")?.addEventListener("change", (event) => {
        selectedSort = event.target.value;
        drawCollection();
    });

    drawCollection();
}

function renderProductDetails() {
    const productRoot = document.querySelector("#product-detail");
    if (!productRoot) return;

    const requestedId = new URLSearchParams(window.location.search).get("id");
    const product = PRODUCTS.find((item) => item.id === requestedId) || PRODUCTS[0];
    const nameParts = product.name.split(" ");
    const title = nameParts.slice(0, -1).join(" ");
    const finalWord = nameParts.slice(-1).join(" ");

    productRoot.innerHTML = `
        <div class="detail-image">
            <img src="${product.img}" alt="${product.name}">
        </div>
        <div class="detail-copy">
            <p class="eyebrow">${product.category} COLLECTION · REF. LX-${product.id.toUpperCase()}</p>
            <h1>${title} <i class="gold">${finalWord}</i></h1>
            <div class="stars">★★★★★ <span>4.9 · 38 reviews</span></div>
            <div class="detail-price">${formatPrice(product.price)} USD</div>
            <p class="muted">${product.desc}</p>
            <div class="specs">
                <div class="spec"><span>Movement</span><b>${product.movement}</b></div>
                <div class="spec"><span>Case & dial</span><b>${product.color}</b></div>
                <div class="spec"><span>Water resistance</span><b>${product.water}</b></div>
                <div class="spec"><span>Warranty</span><b>2 years international</b></div>
            </div>
            <div class="buy-row">
                <div class="qty">
                    <button id="minus" type="button" aria-label="Decrease quantity">−</button>
                    <span id="qty">1</span>
                    <button id="plus" type="button" aria-label="Increase quantity">＋</button>
                </div>
                <button class="btn" id="add-detail" type="button">ADD TO BAG ↗</button>
            </div>
            <p class="notice">Complimentary insured delivery · 30-day returns · Secure checkout</p>
            <a class="text-link" href="collection.html">← Back to collection</a>
        </div>
    `;

    let quantity = 1;
    const quantityDisplay = document.querySelector("#qty");

    document.querySelector("#minus").addEventListener("click", () => {
        quantity = Math.max(1, quantity - 1);
        quantityDisplay.textContent = quantity;
    });

    document.querySelector("#plus").addEventListener("click", () => {
        quantity += 1;
        quantityDisplay.textContent = quantity;
    });

    document.querySelector("#add-detail").addEventListener("click", () => {
        addToCart(product.id, quantity);
    });
}

function renderShoppingBag() {
    const cartRoot = document.querySelector("#cart-content");
    if (!cartRoot) return;

    const cart = readCart();

    if (cart.length === 0) {
        cartRoot.innerHTML = `
            <div class="empty">
                <p class="eyebrow">YOUR SELECTION</p>
                <h2>Your bag is waiting.</h2>
                <p class="muted">Discover a timepiece that feels unmistakably yours.</p>
                <a class="btn" href="collection.html">EXPLORE THE COLLECTION ↗</a>
            </div>
        `;
        return;
    }

    const subtotal = cart.reduce((total, item) => {
        const product = PRODUCTS.find((entry) => entry.id === item.id);
        return total + (product ? product.price * item.qty : 0);
    }, 0);

    const itemCount = cart.reduce((total, item) => total + item.qty, 0);

    cartRoot.innerHTML = `
        <div class="cart-layout">
            <div>
                <p class="eyebrow">YOUR SELECTION · ${itemCount} ITEMS</p>
                ${cart.map((item) => {
                    const product = PRODUCTS.find((entry) => entry.id === item.id);
                    if (!product) return "";

                    return `
                        <div class="cart-item">
                            <img src="${product.img}" alt="${product.name}">
                            <div>
                                <h3>${product.name}</h3>
                                <small>${product.color} · Qty ${item.qty}</small><br>
                                <button class="remove" type="button" data-remove="${product.id}">Remove</button>
                            </div>
                            <b class="price">${formatPrice(product.price * item.qty)}</b>
                        </div>
                    `;
                }).join("")}
            </div>
            <aside class="summary">
                <h3>Order summary</h3>
                <div class="summary-row"><span>Subtotal</span><b>${formatPrice(subtotal)}</b></div>
                <div class="summary-row"><span>Insured delivery</span><b>Complimentary</b></div>
                <div class="summary-row"><span>Estimated tax</span><b>Calculated at checkout</b></div>
                <div class="summary-row total"><span>Total</span><b>${formatPrice(subtotal)}</b></div>
                <button class="btn" id="checkout" type="button">PROCEED TO CHECKOUT ↗</button>
                <p class="notice">This is a concept storefront. Checkout is a demo and no payment will be collected.</p>
                <div id="checkout-form"></div>
            </aside>
        </div>
    `;

    cartRoot.querySelectorAll("[data-remove]").forEach((button) => {
        button.addEventListener("click", () => {
            const updatedCart = readCart().filter((item) => item.id !== button.dataset.remove);
            saveCart(updatedCart);
            renderShoppingBag();
        });
    });

    document.querySelector("#checkout").addEventListener("click", () => {
        const formRoot = document.querySelector("#checkout-form");

        formRoot.innerHTML = `
            <form class="checkout-form" id="demo-checkout">
                <input required name="name" placeholder="Full name" autocomplete="name">
                <input required name="email" type="email" placeholder="Email address" autocomplete="email">
                <input required name="address" placeholder="Shipping address" autocomplete="street-address">
                <select name="country" aria-label="Country">
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Germany</option>
                    <option>Canada</option>
                    <option>Other</option>
                </select>
                <button class="btn" type="submit">PLACE DEMO ORDER</button>
            </form>
            <p class="notice">Demo only — no real order or payment is created.</p>
        `;

        document.querySelector("#demo-checkout").addEventListener("submit", (event) => {
            event.preventDefault();
            saveCart([]);
            renderShoppingBag();
            showToast("Demo order received. Thank you.");
        });
    });
}

function initialiseStorefront() {
    updateCartCount();
    renderFeaturedProducts();
    renderCollection();
    renderProductDetails();
    renderShoppingBag();

    document.querySelector(".menu")?.addEventListener("click", () => {
        document.querySelector(".nav")?.classList.toggle("open");
    });

    document.querySelectorAll(".newsletter-form").forEach((form) => {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            showToast("Thank you for joining the LUXORA journal.");
            form.reset();
        });
    });
}

document.addEventListener("DOMContentLoaded", initialiseStorefront);
