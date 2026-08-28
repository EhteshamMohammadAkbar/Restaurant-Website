const cartContainer = document.getElementById("cart-container");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Add some delicious food from our menu.</p>

                <a href="/menu" class="primary-btn">
                    Explore Menu
                </a>
            </div>
        `;

        return;
    }

    let total = 0;

    let html = `
        <div class="cart-box">
    `;

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        html += `
            <div class="cart-item">

                <div>
                    <h3>${item.name}</h3>
                    <p>Rs. ${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <strong>Rs. ${itemTotal}</strong>

                    <button
                        class="remove-btn"
                        onclick="removeItem(${index})"
                    >
                        Remove
                    </button>
                </div>

            </div>
        `;

    });

    html += `

            <div class="cart-total">

                <h2>
                    Total: Rs. ${total}
                </h2>

            </div>

        </div>
    `;

    cartContainer.innerHTML = html;
}


function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}


displayCart();


const orderForm = document.getElementById("order-form");

if (orderForm) {

    orderForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const customerName =
            document.getElementById("customerName").value;

        const phone =
            document.getElementById("phone").value;

        const address =
            document.getElementById("address").value;

        const total = cart.reduce(
            (sum, item) => sum + (item.price * item.quantity),
            0
        );

        try {

            const response = await fetch("/order", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    customerName,
                    phone,
                    address,
                    items: cart,
                    total
                })

            });

            const data = await response.json();

            if (data.success) {

                alert("Order placed successfully! 🎉");

                localStorage.removeItem("cart");

                window.location.href = "/";

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.error(error);

            alert("Something went wrong while placing the order.");

        }

    });

}