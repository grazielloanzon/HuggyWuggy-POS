let products = JSON.parse(localStorage.getItem("products"));


// ALL PRODUCTS LISTED
if (!products) {
    products = [
        { id: 1001, title: "Benjamin Clawhauser", price: 269, stock: 30 },
        { id: 1002, title: "Dr. Fuzzby", price: 299, stock: 30 },
        { id: 1003, title: "Nibbles Maplestick", price: 299, stock: 30 },
        { id: 1004, title: "Finnick", price: 359, stock: 30 },
        { id: 1005, title: "Pawbert Lynxley", price: 359, stock: 30 },
        { id: 1006, title: "Flash the Sloth", price: 379, stock: 30 },
        { id: 1007, title: "Juddy Hopps", price: 399, stock: 30 },
        { id: 1008, title: "Nick Wilde", price: 399, stock: 30 },
        { id: 1009, title: "Grey De'Snake", price: 399, stock: 30 }
    ];
    localStorage.setItem("products", JSON.stringify(products));
}

// ALL ICONS USED
const cartIcon = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const cartClose = document.querySelector("#cart-close");
const cartContent = document.querySelector(".cart-content");
const addCartButtons = document.querySelectorAll(".add-cart");

let cartItemCount = 0;
let currentReceipt = []; 

// FEATURE OF RECEIPT BUTTON
cartIcon.addEventListener("click", () => {
    const cartBoxes = document.querySelectorAll(".cart-box");

    if (cartBoxes.length === 0) {
        alert("Cart is empty!");
        return;
    }

    let receiptData = [];
    let total = 0;

    cartBoxes.forEach(box => {
        const title = box.querySelector(".cart-product-title").textContent;
        const price = parseFloat(box.querySelector(".cart-price").textContent.replace("₱", ""));
        const qty = parseInt(box.querySelector(".number").textContent);

        const itemTotal = price * qty;
        total += itemTotal;

        receiptData.push({ title, qty, total: itemTotal });
    });

    showReceipt(receiptData, total);
});

cartClose.addEventListener("click", () => cart.classList.remove("active"));

addCartButtons.forEach((button, index) => {
    button.addEventListener("click", event => {
        const productBox = event.target.closest(".product-box");
        const id = products[index].id;
        addToCart(productBox, id);
    });
});

// ADD TO CART FUNCTION
function addToCart(productBox, id) {
    const product = products.find(p => p.id === id);

    if (!product) return alert("Product not found!");
    if (product.stock <= 0) return alert("Out of stock!");

    const title = productBox.querySelector(".product-title").textContent;
    const price = productBox.querySelector(".price").textContent;
    const imgSrc = productBox.querySelector("img").src;

    const existing = cartContent.querySelectorAll(".cart-product-title");
for (let item of existing) {
    if (item.textContent === title) {
        alert("Item already in cart.");
        return;
    }
}

    const cartBox = document.createElement("div");
    cartBox.classList.add("cart-box");
    cartBox.dataset.id = product.id;

    cartBox.innerHTML = `
        <img src="${imgSrc}" class="cart-img">
        <div class="cart-detail">
            <h2 class="cart-product-title">${title}</h2>
            <span class="cart-price">${price}</span>
            <div class="cart-quantity">
                <button class="decrement">-</button>
                <span class="number">1</span>
                <button class="increment">+</button>
            </div>
        </div>
        <i class="bx bx-trash-x cart-remove"></i>
    `;

    cartContent.appendChild(cartBox);

    cartBox.querySelector(".cart-remove").addEventListener("click", () => {
        cartBox.remove();
        updateCartCount(-1);
    });

    const numberEl = cartBox.querySelector(".number");

    cartBox.querySelector(".cart-quantity").addEventListener("click", e => {
        let quantity = parseInt(numberEl.textContent);

        if (e.target.classList.contains("decrement") && quantity > 1) {
            quantity--;
        }

        if (e.target.classList.contains("increment")) {
            if (quantity >= product.stock) {
                alert("Not enough stock!");
                return;
            }
            quantity++;
        }

        numberEl.textContent = quantity;
    });

    updateCartCount(1);
}


function updateCartCount(change) {
    const badge = document.querySelector(".cart-item-count");

    cartItemCount += change;

    if (cartItemCount <= 0) {
        cartItemCount = 0;
        badge.style.visibility = "hidden";
        badge.textContent = "";
    } else {
        badge.style.visibility = "visible";
        badge.textContent = cartItemCount;
    }
}

// HIDE RECEIPT AND ACTUAL RECEIPT
function showReceipt(data, total) {
    currentReceipt = data;

    const itemsContainer = document.getElementById("items");
    itemsContainer.innerHTML = "";

    currentReceipt.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("item");

        div.innerHTML = `
            <span>${item.title}</span>
            <span class="qty-control">
                <button onclick="changeQty(${index}, -1)">−</button>
                <span class="qty-number">${item.qty}</span>
                <button onclick="changeQty(${index}, 1)">+</button>
            </span>
            <span class="receipt-price">₱${item.total.toFixed(2)}</span>
            <span class="remove-btn" onclick="removeReceiptItem(${index})">✖</span>
        `;

        itemsContainer.appendChild(div);
    });

    updateTotals(total);

    document.getElementById("receiptModal").classList.add("active");
    document.getElementById("datetime").textContent = new Date().toLocaleString();
    document.getElementById("receipt-no").textContent = Math.floor(100000 + Math.random() * 900000);

    document.getElementById("cashier-name").textContent =
    localStorage.getItem("cashierName") || "Unknown";
}

// REMOVE AN ITEM FROM THE RECEIPT
function removeReceiptItem(index) {
    currentReceipt.splice(index, 1);

    let total = 0;
    currentReceipt.forEach(item => total += item.total);

    showReceipt(currentReceipt, total);

    document.getElementById("cash").textContent = "₱0.00";
    document.getElementById("change").textContent = "₱0.00";
}

// TOTAL RECEIPT
function updateTotals(total) {
    const netSales = total / 1.12;
    const vat = total - netSales;

    document.getElementById("net-sales").textContent = "₱" + netSales.toFixed(2);
    document.getElementById("vat").textContent = "₱" + vat.toFixed(2);
    document.getElementById("grand-total").textContent = "₱" + total.toFixed(2);
}

// ENTER CASH FUNCTION
function enterCash() {
    const total = parseFloat(document.getElementById("grand-total").textContent.replace("₱", ""));
    const cash = parseFloat(prompt("Enter cash:"));

    if (isNaN(cash) || cash < total) {
        alert("Invalid or insufficient cash");
        return;
    }

    const change = cash - total;

    document.getElementById("cash").textContent = "₱" + cash.toFixed(2);
    document.getElementById("change").textContent = "₱" + change.toFixed(2);
}

// CONFIRM SALE FUNTION - UPDATES SALES LOGS
function confirmSale() {
    if (currentReceipt.length === 0) {
        alert("No items to confirm!");
        return;
    }

    let products = JSON.parse(localStorage.getItem("products")) || [];

    for (let item of currentReceipt) {
        let product = products.find(p => p.title === item.title);

        if (product) {
            if (product.stock < item.qty) {
                alert(`Not enough stock for ${item.title}`);
                return; 
            }
        }
    }

    currentReceipt.forEach(item => {
        let product = products.find(p => p.title === item.title);
        if (product) product.stock -= item.qty;
    });

    let history = JSON.parse(localStorage.getItem("inventoryHistory")) || [];

currentReceipt.forEach(item => {
    let product = products.find(p => p.title === item.title);
    if (!product) return;

    history.push({
        date: new Date().toLocaleString(),
        item: item.title,
        action: "Sold",
        quantity: item.qty,
        stockAfter: product.stock
    });
});

localStorage.setItem("inventoryHistory", JSON.stringify(history));

    localStorage.setItem("products", JSON.stringify(products));

    let sales = JSON.parse(localStorage.getItem("sales")) || [];

    sales.push({
        receiptNo: document.getElementById("receipt-no").textContent,
        cashier: localStorage.getItem("cashierName") || "Unknown",
        date: document.getElementById("datetime").textContent,
        items: currentReceipt.map(i => ({
            title: i.title,
            quantity: i.qty
        })),
        total: parseFloat(document.getElementById("grand-total").textContent.replace("₱","")),

        cash: parseFloat(document.getElementById("cash").textContent.replace("₱","")) || 0,
        change: parseFloat(document.getElementById("change").textContent.replace("₱","")) || 0
    });

    localStorage.setItem("sales", JSON.stringify(sales));

    document.querySelector(".cart-content").innerHTML = "";
    currentReceipt = [];

    cartItemCount = 0;
    updateCartCount(0);

    document.getElementById("cash").textContent = "₱0.00";
    document.getElementById("change").textContent = "₱0.00";

    alert("Sale confirmed!");

    document.getElementById("receiptModal").classList.remove("active");
}


function changeQty(index, change) {
    let item = currentReceipt[index];

    item.qty += change;

    if (item.qty <= 0) {
        currentReceipt.splice(index, 1);
    } else {
        item.total = (item.total / (item.qty - change)) * item.qty;
    }

    let total = 0;
    currentReceipt.forEach(i => total += i.total);

    showReceipt(currentReceipt, total);
}