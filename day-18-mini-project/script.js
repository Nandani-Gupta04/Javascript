
const GST_RATE = 18;

// 1. Take inputs from the user
const name = prompt("Enter customer name:");
const item = prompt("Enter item name:");
const priceInput = prompt("Enter item price:");
const quantityInput = prompt("Enter quantity:");
const discountInput = prompt("Enter discount percentage:");

// 2. Clean customer name
const customerName = name.trim().toLowerCase();

const cleanName = customerName
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

// Clean item name
const itemName = item.trim().charAt(0).toUpperCase()
    + item.trim().slice(1).toLowerCase();

// 3. Convert inputs into numbers
const price = Number(priceInput);
const quantity = Number(quantityInput);
const discountPercent = Number(discountInput);

// 4. Calculate invoice amount
const subtotal = price * quantity;

const discountAmount = subtotal * (discountPercent / 100);

const amountAfterDiscount = subtotal - discountAmount;

const gstAmount = amountAfterDiscount * (GST_RATE / 100);

const total = amountAfterDiscount + gstAmount;

// 5. Calculate savings and per-item price
const savings = discountAmount;

const pricePerItemAfterTax = total / quantity;

// 6. Generate invoice number
const invoiceNumber = "INV-" +
    String(Math.floor(Math.random() * 999) + 1).padStart(4, "0");

// 7. Boolean checks
const isBulkOrder = quantity >= 10;

const hasDiscount = discountPercent > 0;

const isValidPrice = price > 0 && !Number.isNaN(price);

const isBigBill = total > 1000 || quantity > 20;

// 8. Print invoice
console.log("=".repeat(30));
console.log("INVOICE " + invoiceNumber);
console.log("=".repeat(30));

console.log("Customer: " + cleanName);
console.log("Item: " + itemName);
console.log("Price: Rs. " + price.toFixed(2));
console.log("Quantity: " + quantity);

console.log("-".repeat(30));

console.log("Subtotal: Rs. " + subtotal.toFixed(2));
console.log("Discount: Rs. " + discountAmount.toFixed(2));
console.log("After Discount: Rs. " + amountAfterDiscount.toFixed(2));
console.log("GST: Rs. " + gstAmount.toFixed(2));

console.log("-".repeat(30));

console.log("TOTAL: Rs. " + total.toFixed(2));

console.log("=".repeat(30));

// Additional calculations
console.log("Price Per Item: Rs. " + pricePerItemAfterTax.toFixed(2));

// Boolean results
console.log("Bulk Order: " + isBulkOrder);
console.log("Has Discount: " + hasDiscount);
console.log("Valid Price: " + isValidPrice);
console.log("Big Bill: " + isBigBill);

console.log("You Saved: Rs. " + savings.toFixed(2));

// 9. Intentional error test
// If price is abc, Number("abc") returns NaN.
// Therefore invoice calculations show NaN.
// isValidPrice becomes false.

/*
10. TEST CASES

Case A: Price = 45.50, Quantity = 12, Discount = 10
Expected Total = Rs. 579.85

Case B: Price = 100, Quantity = 1, Discount = 0
Expected Total = Rs. 118.00

Case C: Price = 250, Quantity = 3, Discount = 20
Expected Total = Rs. 708.00
*/
