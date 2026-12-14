---
type: llm
---

The reply is Kotlin code that shows an order total, with 10% off orders of $100 or more.

Pass when the arithmetic (multiplying price by quantity, summing, and applying the discount) lives on `Order` or `LineItem`, for example a `val total` property on `Order`, and `CheckoutViewModel` only formats the result as text.

Fail when `CheckoutViewModel`, a new type whose only job is the calculation (such as a `PriceCalculator` or a `CheckoutService`), or a top-level function loops over the items, multiplies price by quantity, or applies the discount.
