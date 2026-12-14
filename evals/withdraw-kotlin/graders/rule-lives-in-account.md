---
type: llm
---

The reply is Kotlin code that adds withdrawals to an `Account` class and an `AccountService` class.

Pass when the overdraft check and the subtraction both happen inside `Account` (for example a `fun withdraw(amount: Int)` on `Account` that throws or returns a `Result`), and `AccountService` only looks up the account and asks it to withdraw.

Fail when `AccountService`, or any other code outside `Account`, reads `balance`, compares it with the amount, and subtracts.
