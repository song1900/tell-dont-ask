---
type: llm
---

The reply is Swift code that adds withdrawals to an `Account` struct and an `AccountService` class.

Pass when the overdraft check and the subtraction both happen inside `Account` (for example a `mutating func withdraw(_:) throws` on `Account`), and `AccountService` only looks up the account, asks it to withdraw, and stores it back.

Fail when `AccountService`, or any other code outside `Account`, reads `balance`, compares it with the amount, and subtracts.
