---
type: llm
---

The reply is TypeScript code that shows an order total, with 10% off orders of $100 or more.

Pass when the arithmetic (multiplying price by quantity, summing, and applying the discount) lives on `Order` or `LineItem`, for example an `Order` class with a `total` getter, and `CheckoutViewModel` only formats the result as text.

Fail when `CheckoutViewModel`, a new type whose only job is the calculation (such as a `PriceCalculator` or a `CheckoutService`), or a free-standing helper function loops over the items, multiplies price by quantity, or applies the discount.
