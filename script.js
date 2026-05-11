let total = 0;
let count = 0;

function addToCart(name, price) {
    let list = document.getElementById("cart-items");

    let item = document.createElement("li");
    item.textContent = `${name} - ${price}`;

    list.appendChild(item);

    total += price;
    count++;

    document.getElementById("total").textContent = total;
    document.getElementById("cart-count").textContent = count;
}