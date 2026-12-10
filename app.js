
function calculateBill() {
    const price = Number(
        document.getElementById("price").value
    );

    const quantity = Number(
        document.getElementById("quantity").value
    );

    const result = document.getElementById("result");

    if (!Number.isFinite(price) ||
        price <= 0 ||
        !Number.isInteger(quantity) ||
        quantity < 1) {
        result.textContent = "Invalid input";
        return;
    }

    const total = price * quantity;

    result.textContent = "Total: ₹" + total.toFixed(2);
}
