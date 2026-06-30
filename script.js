let cartCount = 0;

const buttons = document.querySelectorAll(".cartBtn");
const count = document.getElementById("count");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;
        count.textContent = cartCount;
        alert("Product added to cart!");
    });
});