let cart = JSON.parse(localStorage.getItem("cart")) || [];

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".food-card");

        const name = card.querySelector("h2").innerText;

        const priceText = card.querySelector(".price").innerText;

        const price = Number(
            priceText.replace("Rs.", "").trim()
        );

        const item = {
            name: name,
            price: price,
            quantity: 1
        };

        cart.push(item);

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        alert(`${name} added to cart!`);

    });

});