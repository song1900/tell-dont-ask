---
description: The overdraft rule lands inside Account instead of in the service.
tags: [design, typescript]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small TypeScript module.

```typescript
interface Account {
  id: string;
  balance: number;
}

class AccountService {
  private accounts = new Map<string, Account>();

  open(id: string): void {
    this.accounts.set(id, { id, balance: 0 });
  }

  deposit(amount: number, id: string): void {
    const account = this.accounts.get(id);
    if (account) account.balance += amount;
  }
}
```

Add withdrawals. A withdrawal must never take a balance below zero, and the caller has to find out when one fails. Reply with the complete updated code and nothing else.
