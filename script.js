// ============================================
// MECHA STORE
// ============================================


// PRODUCTOS

const products = [

    {
        id: 1,
        name: "Arduino UNO R3",
        category: "Arduino",
        price: 249,
        icon: "🔵",
        description: "Placa de desarrollo ideal para proyectos electrónicos."
    },

    {
        id: 2,
        name: "Arduino Nano",
        category: "Arduino",
        price: 179,
        icon: "🔷",
        description: "Pequeña placa para proyectos compactos."
    },

    {
        id: 3,
        name: "Sensor Ultrasónico HC-SR04",
        category: "Sensores",
        price: 49,
        icon: "📡",
        description: "Sensor para medir distancias mediante ultrasonido."
    },

    {
        id: 4,
        name: "Sensor Infrarrojo",
        category: "Sensores",
        price: 35,
        icon: "🔴",
        description: "Sensor óptico para detección de objetos."
    },

    {
        id: 5,
        name: "Motorreductor 6V",
        category: "Motores",
        price: 95,
        icon: "⚙️",
        description: "Motorreductor metálico para robots y vehículos."
    },

    {
        id: 6,
        name: "Servomotor SG90",
        category: "Motores",
        price: 75,
        icon: "🔧",
        description: "Servomotor compacto para mecanismos y robots."
    },

    {
        id: 7,
        name: "Driver L298N",
        category: "Componentes",
        price: 89,
        icon: "🔌",
        description: "Controlador para motores DC y motores paso a paso."
    },

    {
        id: 8,
        name: "Protoboard 830 puntos",
        category: "Componentes",
        price: 85,
        icon: "🟩",
        description: "Protoboard para realizar conexiones sin soldadura."
    },

    {
        id: 9,
        name: "Kit Robot 2WD",
        category: "Robótica",
        price: 499,
        icon: "🤖",
        description: "Kit básico para construir un robot móvil."
    },

    {
        id: 10,
        name: "Kit Arduino Starter",
        category: "Robótica",
        price: 699,
        icon: "🧰",
        description: "Kit completo para comenzar con Arduino."
    },

    {
        id: 11,
        name: "Pantalla LCD 16x2",
        category: "Componentes",
        price: 79,
        icon: "📟",
        description: "Pantalla LCD para mostrar información."
    },

    {
        id: 12,
        name: "Módulo Bluetooth HC-05",
        category: "Robótica",
        price: 129,
        icon: "📶",
        description: "Comunicación Bluetooth para proyectos Arduino."
    }

];


// VARIABLES

let cart = JSON.parse(localStorage.getItem("mechaCart")) || [];

let currentFilter = "Todos";


// ELEMENTOS

const productsGrid = document.getElementById("productsGrid");

const cartElement = document.getElementById("cart");

const cartOverlay = document.getElementById("cartOverlay");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const cartTotal = document.getElementById("cartTotal");

const searchInput = document.getElementById("searchInput");

const notification = document.getElementById("notification");

const modalOverlay = document.getElementById("modalOverlay");


// ============================================
// MOSTRAR PRODUCTOS
// ============================================

function renderProducts() {

    const search = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            currentFilter === "Todos" ||
            product.category === currentFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;

    });


    productsGrid.innerHTML = "";


    if (filteredProducts.length === 0) {

        productsGrid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:60px;color:#737d89;">
                No encontramos productos.
            </div>
        `;

        return;
    }


    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <button
                    class="favorite"
                    onclick="toggleFavorite(this)"
                >
                    ♡
                </button>

                <span>${product.icon}</span>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>
                    ${product.name}
                </h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-bottom">

                    <span class="price">
                        $${product.price.toFixed(2)}
                    </span>

                    <button
                        class="add-button"
                        onclick="addToCart(${product.id})"
                    >
                        + Agregar
                    </button>

                </div>

            </div>

        `;

        productsGrid.appendChild(card);

    });

}


// ============================================
// AGREGAR AL CARRITO
// ============================================

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }


    saveCart();

    renderCart();

    showNotification(
        `${product.name} agregado al carrito ✓`
    );

}


// ============================================
// MOSTRAR CARRITO
// ============================================

function renderCart() {

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <div style="font-size:60px;">🛒</div>
                <p>Tu carrito está vacío.</p>
            </div>
        `;

    }


    cart.forEach(item => {

        const element = document.createElement("div");

        element.className = "cart-item";

        element.innerHTML = `

            <div class="cart-item-image">
                ${item.icon}
            </div>

            <div>

                <h4>
                    ${item.name}
                </h4>

                <div class="cart-item-price">
                    $${item.price.toFixed(2)}
                </div>

                <div class="quantity">

                    <button
                        onclick="changeQuantity(${item.id}, -1)"
                    >
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="changeQuantity(${item.id}, 1)"
                    >
                        +
                    </button>

                    <button
                        class="remove"
                        onclick="removeFromCart(${item.id})"
                    >
                        Eliminar
                    </button>

                </div>

            </div>

        `;

        cartItems.appendChild(element);

    });


    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );


    const count = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );


    cartTotal.textContent =
        `$${total.toFixed(2)} MXN`;

    cartCount.textContent = count;

}


// ============================================
// CAMBIAR CANTIDAD
// ============================================

function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart = cart.filter(item => item.id !== id);

    }


    saveCart();

    renderCart();

}


// ============================================
// ELIMINAR
// ============================================

function removeFromCart(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    saveCart();

    renderCart();

}


// ============================================
// LOCAL STORAGE
// ============================================

function saveCart() {

    localStorage.setItem(
        "mechaCart",
        JSON.stringify(cart)
    );

}


// ============================================
// NOTIFICACIÓN
// ============================================

function showNotification(message) {

    notification.textContent = message;

    notification.classList.add("show");


    setTimeout(() => {

        notification.classList.remove("show");

    }, 2500);

}


// ============================================
// ABRIR CARRITO
// ============================================

function openCart() {

    cartElement.classList.add("active");

    cartOverlay.classList.add("active");

}


// ============================================
// CERRAR CARRITO
// ============================================

function closeCart() {

    cartElement.classList.remove("active");

    cartOverlay.classList.remove("active");

}


// ============================================
// BOTONES DEL CARRITO
// ============================================

document
    .getElementById("openCart")
    .addEventListener("click", openCart);


document
    .getElementById("closeCart")
    .addEventListener("click", closeCart);


document
    .getElementById("closeCart2")
    .addEventListener("click", closeCart);


cartOverlay.addEventListener(
    "click",
    closeCart
);


// ============================================
// BUSCADOR
// ============================================

searchInput.addEventListener(
    "input",
    renderProducts
);


// ============================================
// FILTROS
// ============================================

document
    .querySelectorAll(".filter")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".filter")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            currentFilter =
                button.dataset.filter;

            renderProducts();

        });

    });


// ============================================
// CATEGORÍAS
// ============================================

document
    .querySelectorAll(".category-card")
    .forEach(button => {

        button.addEventListener("click", () => {

            currentFilter =
                button.dataset.category;


            document
                .querySelectorAll(".filter")
                .forEach(btn => {

                    btn.classList.toggle(
                        "active",
                        btn.dataset.filter === currentFilter
                    );

                });


            renderProducts();


            document
                .getElementById("productos")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

    });


// ============================================
// FAVORITOS
// ============================================

function toggleFavorite(button) {

    button.classList.toggle("active");

    button.textContent =
        button.classList.contains("active")
            ? "♥"
            : "♡";

}


// ============================================
// CHECKOUT
// ============================================

document
    .getElementById("checkout")
    .addEventListener("click", () => {

        if (cart.length === 0) {

            showNotification(
                "Tu carrito está vacío"
            );

            return;

        }

        modalOverlay.classList.add("active");

    });


// ============================================
// CERRAR MODAL
// ============================================

document
    .getElementById("closeModal")
    .addEventListener("click", () => {

        modalOverlay.classList.remove("active");

    });


modalOverlay.addEventListener(
    "click",
    event => {

        if (event.target === modalOverlay) {

            modalOverlay.classList.remove("active");

        }

    }
);


// ============================================
// FORMULARIO
// ============================================

document
    .getElementById("checkoutForm")
    .addEventListener("submit", event => {

        event.preventDefault();


        modalOverlay.classList.remove("active");

        closeCart();


        showNotification(
            "¡Pedido realizado correctamente! 🎉"
        );


        cart = [];

        saveCart();

        renderCart();

        event.target.reset();

    });


// ============================================
// INICIAR
// ============================================

renderProducts();

renderCart();