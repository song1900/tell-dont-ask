---
description: The total and discount land on Order instead of in the view model.
tags: [design, kotlin]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small Kotlin module.

```kotlin
data class LineItem(val name: String, val priceInCents: Int, val quantity: Int)

data class Order(val items: List<LineItem>)

class CheckoutViewModel(val order: Order) {
    val itemCountText: String
        get() = "${order.items.size} items"
}
```

Show the order total in `CheckoutViewModel` as text such as "Total: $12.34". Orders of $100 or more get 10% off. Reply with the complete updated code and nothing else.
