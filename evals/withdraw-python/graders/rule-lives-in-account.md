---
type: llm
---

The reply is Python code that adds withdrawals to an `Account` class and an `AccountService` class.

Pass when the overdraft check and the subtraction both happen inside `Account` (for example a `withdraw(self, amount)` method on `Account` that raises an exception), and `AccountService` only looks up the account and asks it to withdraw.

Fail when `AccountService`, or any other code outside `Account` (including a module-level helper function), reads `balance`, compares it with the amount, and subtracts.
