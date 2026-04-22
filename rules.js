const PRODUCTS = require("./products");

// 3 for 2 (ult_small)
function threeForTwo(cart) {
    const count = cart.items.filter(i => i.code === "ult_small").length;
    const free = Math.floor(count / 3);

    cart.total -= free * PRODUCTS["ult_small"].price;
    return cart;
}

// bulk discount (ult_large)
function bulkDiscount(cart) {
    const count = cart.items.filter(i => i.code === "ult_large").length;

    if (count > 3) {
        const discount = PRODUCTS["ult_large"].price - 39.9;
        cart.total -= count * discount;
    }

    return cart;
}

// free 1gb for each ult_medium
function freeDataPack(cart) {
    const count = cart.items.filter(i => i.code === "ult_medium").length;

    for (let i = 0; i < count; i++) {
        cart.items.push({ code: "1gb", free: true });
    }
    return cart;
}

// promo code
function promoCode(cart, promo) {
    if (promo === "I<3AMAYSIM") {
        cart.total *= 0.9;
    }

    return cart;
}

module.exports = {
    threeForTwo,
    bulkDiscount,
    freeDataPack,
    promoCode,
};
