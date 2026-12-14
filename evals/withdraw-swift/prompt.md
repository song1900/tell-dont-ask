---
description: The overdraft rule lands inside Account instead of in the service.
tags: [design, swift]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small Swift module.

```swift
struct Account {
    let id: String
    var balance: Int
}

final class AccountService {
    private var accounts: [String: Account] = [:]

    func open(id: String) {
        accounts[id] = Account(id: id, balance: 0)
    }

    func deposit(_ amount: Int, to id: String) {
        accounts[id]?.balance += amount
    }
}
```

Add withdrawals. A withdrawal must never take a balance below zero, and the caller has to find out when one fails. Reply with the complete updated code and nothing else.
