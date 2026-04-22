const ShoppingCart = require("./cart");
const rules = require("./rules");

const pricingRules = [
    rules.threeForTwo,
    rules.bulkDiscount,
    rules.freeDataPack,
    rules.promoCode,
];

function test(label, actual, expected) {
    if (actual !== expected) {
        console.log(`${label} FAILED → Expected: ${expected}, Got: ${actual}`);
    } else {
        console.log(`${label} PASSED`);
    }
}

// Scenario 1
const cart1 = new ShoppingCart(pricingRules);
cart1.add("ult_small");
cart1.add("ult_small");
cart1.add("ult_small");
cart1.add("ult_large");

test("Scenario 1", cart1.total(), 94.7);
console.log(cart1.total()); // 94.70

// Scenario 2
const cart2 = new ShoppingCart(pricingRules);
cart2.add("ult_small");
cart2.add("ult_small");
cart2.add("ult_large");
cart2.add("ult_large");
cart2.add("ult_large");
cart2.add("ult_large");

test("Scenario 2", cart2.total(), 209.4);
console.log(cart2.total()); // 209.40

// Scenario 3
const cart3 = new ShoppingCart(pricingRules);
cart3.add("ult_small");
cart3.add("ult_medium");
cart3.add("ult_medium");

test("Scenario 3", cart3.total(), 84.7);
console.log(cart3.total()); // 84.70
console.log(cart3.getItems()); // includes 2 free 1gb

// Scenario 4
const cart4 = new ShoppingCart(pricingRules);
cart4.add("ult_small");
cart4.add("1gb", "I<3AMAYSIM");

test("Scenario 4", cart4.total(), 31.32);
console.log(cart4.total()); // 31.32
