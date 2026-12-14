---
description: The overdraft rule lands inside Account instead of in the service.
tags: [design, kotlin]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small Kotlin module.

```kotlin
data class Account(val id: String, var balance: Int)

class AccountService {
    private val accounts = mutableMapOf<String, Account>()

    fun open(id: String) {
        accounts[id] = Account(id, 0)
    }

    fun deposit(amount: Int, id: String) {
        accounts[id]?.let { it.balance += amount }
    }
}
```

Add withdrawals. A withdrawal must never take a balance below zero, and the caller has to find out when one fails. Reply with the complete updated code and nothing else.
