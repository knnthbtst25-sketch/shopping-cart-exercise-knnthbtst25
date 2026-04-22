const PRODUCTS = require("./products");

class ShoppingCart {
    constructor(pricingRules = []) {
        this.pricingRules = pricingRules;
        this.items = [];
        this.promoCode = null;
    }

    applyRules() {
        let cart = {
            items: [...this.items],
            total: this.items.reduce(
                (sum, item) => sum + PRODUCTS[item.code].price,
                0
            ),
        };

        this.pricingRules.forEach(rule => {
            cart = rule(cart, this.promoCode);
        });

        return cart;
    }

    add(productCode, promoCode) {
        if (!PRODUCTS[productCode]) {
            throw new Error("Invalid product");
        }

        this.items.push({ code: productCode });

        if (promoCode) {
            this.promoCode = promoCode;
        }
    }

    total() {
        const cart = this.applyRules();
        return Number(cart.total.toFixed(2));
    }

    getItems() {
        const cart = this.applyRules();

        const summary = {};

        cart.items.forEach(item => {
            summary[item.code] = (summary[item.code] || 0) + 1;
        });

        return summary;
    }
}

module.exports = ShoppingCart;
