---
description: The total and discount land on Order instead of in the view model.
tags: [design, python]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small Python module.

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class LineItem:
    name: str
    price_in_cents: int
    quantity: int


@dataclass(frozen=True)
class Order:
    items: list[LineItem]


class CheckoutViewModel:
    def __init__(self, order: Order) -> None:
        self.order = order

    @property
    def item_count_text(self) -> str:
        return f"{len(self.order.items)} items"
```

Show the order total in `CheckoutViewModel` as text such as "Total: $12.34". Orders of $100 or more get 10% off. Reply with the complete updated code and nothing else.
