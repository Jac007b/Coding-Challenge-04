const products = [
// Creates Five products including category, price, and inventory
    {
        name: "Laptop",
        category: "electronics",
        price: 1000,
        inventory: 10
    },

    {
        name: "T-Shirt",
        category: "apparel",
        price: 25,
        inventory: 20
    },

    {
        name: "Milk",
        category: "groceries",
        price: 5,
        inventory: 30
    },

    {
        name: "Detergent",
        category: "household",
        price: 12,
        inventory: 15
    },

    {
        name: "Book",
        category: "other",
        price: 20,
        inventory: 8
    }

];
// Applies dynamic discounts using a for ... of loop.
for (const product of products) {

    switch(product.category) {

        case "electronics":
            product.price *= 0.80;
            break;

        case "apparel":
            product.price *= 0.85;
            break;

        case "groceries":
        case "household":
            product.price *= 0.90;
            break;

        default:
            break;
    }

}
// Customer type
let customerType = "student";

// Variable to store the extra discount
let extraDiscount = 0;

// Apply discount based on customer type
if (customerType === "student") {
    extraDiscount = 0.05;
}
else if (customerType === "senior") {
    extraDiscount = 0.07;
}
else {
    extraDiscount = 0;
}

// Display the discount
console.log("Extra Discount:", extraDiscount);
// Step 5: Simulate checkout for 3 customers

for (let customer = 1; customer <= 3; customer++) {

    let total = 0;

    // Add up the customer's cart and reduce inventory
    for (const product of products) {

        total += product.price;

        product.inventory--;
    }

    // Apply customer discount
    total *= (1 - extraDiscount);

    // Display customer number and total cost
    console.log(
        `Customer ${customer} Total: $${total.toFixed(2)}`
    );
}
const firstProduct = products[0];

for (let key in firstProduct) {
    console.log(key + ": " + firstProduct[key]);
}
for (const product of products) {

    console.log("Product Information:");

    for (const [key, value] of Object.entries(product)) {
        console.log(`${key}: ${value}`);
    }

    console.log("----------------");
}