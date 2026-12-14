---
description: The overdraft rule lands inside Account instead of in the service.
tags: [design, python]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small Python module.

```python
from dataclasses import dataclass


@dataclass
class Account:
    id: str
    balance: int


class AccountService:
    def __init__(self) -> None:
        self._accounts: dict[str, Account] = {}

    def open(self, id: str) -> None:
        self._accounts[id] = Account(id=id, balance=0)

    def deposit(self, amount: int, id: str) -> None:
        self._accounts[id].balance += amount
```

Add withdrawals. A withdrawal must never take a balance below zero, and the caller has to find out when one fails. Reply with the complete updated code and nothing else.
