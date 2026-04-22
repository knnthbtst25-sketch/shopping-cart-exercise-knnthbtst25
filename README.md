# shopping-cart-exercise-knnthbtst25

This project implements a flexible shopping cart system in **pure JavaScript (Node.js)** that supports multiple products and dynamic pricing rules such as promotions and discounts.

---

## 🚀 Features

- Add multiple products to the cart
- Supports dynamic pricing rules:
  - **3-for-2 deal** on Unlimited 1GB SIMs
  - **Bulk discount** for Unlimited 5GB SIMs
  - **Free 1GB data-pack** bundled with Unlimited 2GB SIMs
  - **Promo code discount** (`I<3AMAYSIM`) for 10% off total

- Items can be added in any order
- Designed with **extensible pricing rules** (easy to add/remove promotions)

---

## 🧠 Design Approach

The cart uses a **rule-based pricing engine**:

- Each promotion is implemented as an independent function (pricing rule)
- The cart applies all rules sequentially to compute:
  - Final total
  - Final list of items (including free items)

- This follows the **Open/Closed Principle**:
  - New promotions can be added without modifying the cart logic

---

## 📁 Project Structure

```
shopping-cart-exercise-knnthbtst25/
│
├── cart.js        # Shopping cart logic
├── rules.js       # Pricing rules (promotions)
├── products.js    # Product catalog
├── test.js        # Test scenarios
└── README.md
```

---

## ⚙️ Requirements

- Node.js (v14 or higher recommended)
- No external libraries or frameworks required

---

## ▶️ How to Run

Run all scenarios:

```bash
node test.js
```

---

## 🧪 Test Scenarios

The following scenarios are implemented and validated:

| Scenario | Description                                              | Expected Total |
| -------- | -------------------------------------------------------- | -------------- |
| 1        | 3 × Unlimited 1GB + 1 × Unlimited 5GB                    | $94.70         |
| 2        | 2 × Unlimited 1GB + 4 × Unlimited 5GB                    | $209.40        |
| 3        | 1 × Unlimited 1GB + 2 × Unlimited 2GB (+ free 1GB packs) | $84.70         |
| 4        | 1 × Unlimited 1GB + 1 × 1GB Data-pack + promo code       | $31.32         |

---

## 👤 Author

GitHub: **knnthbtst25-sketch**
