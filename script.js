// ----- SELECT ALL NEEDED ELEMENTS -----
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const quantities = document.querySelectorAll(".quantity");
const unitPrices = document.querySelectorAll(".unit-price");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const totalPriceElement = document.querySelector(".total");

// ----- FUNCTION TO UPDATE TOTAL PRICE -----
function updateTotal() {
    let total = 0;

    const quantities = document.querySelectorAll(".quantity");
    const unitPrices = document.querySelectorAll(".unit-price");

    for (let i = 0; i < quantities.length; i++) {
        let qty = parseInt(quantities[i].textContent);
        let price = parseInt(unitPrices[i].textContent);

        total += qty * price;
    }

    totalPriceElement.textContent = total + " $";
}

// ----- INCREASE QUANTITY -----
plusBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        quantities[index].textContent = parseInt(quantities[index].textContent) + 1;
        updateTotal();
    });
});

// ----- DECREASE QUANTITY -----
minusBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        let current = parseInt(quantities[index].textContent);
        if (current > 0) {
            quantities[index].textContent = current - 1;
            updateTotal();
        }
    });
});

// ----- DELETE PRODUCT -----
deleteBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        // Remove entire product card
        btn.closest(".card-body").remove();

        // Update after removal
        updateTotal();
    });
});

// ----- LIKE BUTTON -----
likeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        btn.classList.toggle("text-danger"); // Color changes to red
    });
});

