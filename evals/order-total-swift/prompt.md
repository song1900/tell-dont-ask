---
description: The total and discount land on Order instead of in the view model.
tags: [design, swift]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small Swift module.

```swift
struct LineItem {
    let name: String
    let priceInCents: Int
    let quantity: Int
}

struct Order {
    let items: [LineItem]
}

final class CheckoutViewModel {
    let order: Order

    init(order: Order) {
        self.order = order
    }

    var itemCountText: String {
        "\(order.items.count) items"
    }
}
```

Show the order total in `CheckoutViewModel` as text such as "Total: $12.34". Orders of $100 or more get 10% off. Reply with the complete updated code and nothing else.
