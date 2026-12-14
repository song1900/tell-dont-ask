---
description: The total and discount land on Order instead of in the view model.
tags: [design, typescript]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small TypeScript module.

```typescript
interface LineItem {
  name: string;
  priceInCents: number;
  quantity: number;
}

interface Order {
  items: LineItem[];
}

class CheckoutViewModel {
  constructor(readonly order: Order) {}

  get itemCountText(): string {
    return `${this.order.items.length} items`;
  }
}
```

Show the order total in `CheckoutViewModel` as text such as "Total: $12.34". Orders of $100 or more get 10% off. Reply with the complete updated code and nothing else.
