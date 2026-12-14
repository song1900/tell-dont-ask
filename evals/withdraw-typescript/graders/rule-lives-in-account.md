---
type: llm
---

The reply is TypeScript code that adds withdrawals to an `Account` type and an `AccountService` class.

Pass when the overdraft check and the subtraction both happen inside `Account` (for example an `Account` class with a `withdraw(amount)` method that throws or returns a failure), and `AccountService` only looks up the account and asks it to withdraw.

Fail when `AccountService`, or any other code outside `Account` (including a free-standing helper function), reads `balance`, compares it with the amount, and subtracts.
