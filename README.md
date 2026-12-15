# tell-dont-ask

Always-on object-oriented rules for coding agents.
Install it once, and every Claude Code session puts behavior next to the data it uses, keeps state inside the object that owns it, and moves code instead of stacking new layers.

## What it fixes

Coding agents miss object-oriented design in two opposite ways.

- **Procedural code.** Structs hold only data, and the logic sits in an `OrderService`, a `Manager`, or a `Helper`. Callers read an object's state, decide outside it, and write the result back.
- **Ceremony.** Ask for "clean, object-oriented code" and you get a protocol with one implementation, a factory for one product, and an abstract base class.

Rules that push SOLID or design patterns tend to fix the first problem by causing the second.
This plugin defines object-oriented as one thing: behavior lives with the data it uses, and each object guards its own state. You get there by moving code, not by adding it.

## Rules

| Rule | What it changes |
|---|---|
| Where code goes | A four-rung ladder: the type that owns the data, a small value type only when there is a rule to enforce, a thin coordinator, then a plain function |
| Tell, don't ask | The object does the work instead of callers reading its state and deciding outside |
| Guard state | Private by default, fields other code can read but not change, operations instead of mutable collections. One line maps this to Swift, Kotlin, C#, TypeScript, Python, Go, and Rust |
| Talk to neighbors | A chain like `order.customer.address.city` repeated across callers moves closer to the data |
| One switch, one place | A `switch` that shows up a second time moves onto the type |
| Compose instead of inheriting | Subclasses only for a real is-a, or when a framework requires it |
| Name what it is | A new `Manager`, `Helper`, or `Util` triggers a check of where the behavior belongs |
| Never | Single-implementation protocols (a test double counts as a second one), one-product factories, getters and setters for every field, speculative patterns, unrequested refactors |

The project's architecture (MVVM, reducers, an entity-component system) and the user's explicit requests always win.
The rules aren't written for one language: they fit any language with objects or methods on types.
The full text is [`SKILL.md`](skills/tell-dont-ask/SKILL.md), 63 lines, small enough to load into every session.

## Before / after

The same prompt, "add withdrawals that never take a balance below zero", given to Sonnet with and without the plugin. These are excerpts from the Swift `withdraw` eval below.

Without the plugin, the service reads the balance, decides, and writes it back:

```swift
// AccountService
func withdraw(_ amount: Int, from id: String) throws {
    guard amount > 0 else {
        throw WithdrawalError.invalidAmount
    }
    guard var account = accounts[id] else {
        throw WithdrawalError.accountNotFound
    }
    guard account.balance >= amount else {
        throw WithdrawalError.insufficientFunds
    }
    account.balance -= amount
    accounts[id] = account
}
```

With the plugin, `Account` enforces its own rule, and nothing outside it can set the balance:

```swift
// Account
private(set) var balance: Int

mutating func withdraw(_ amount: Int) throws {
    guard amount > 0 else { throw WithdrawalError.invalidAmount }
    guard amount <= balance else { throw WithdrawalError.insufficientFunds }
    balance -= amount
}

// AccountService
func withdraw(_ amount: Int, from id: String) throws {
    guard var account = accounts[id] else {
        throw WithdrawalError.accountNotFound(id)
    }
    try account.withdraw(amount)
    accounts[id] = account
}
```

## How it works

A skill loads only when the agent decides it needs it or when you call it.
This plugin uses hooks instead, so the rules are in context before your first message.

| Hook | When | What it does |
|---|---|---|
| `SessionStart` | New session, resume, `/clear`, and right after the conversation is compacted | Adds the rules to the session's context |
| `SubagentStart` | Every subagent launch except a fork | Adds the same rules to the subagent, which does not inherit the session's hook context. A fork does inherit it, so it gets no second copy |

Both hooks run [`hooks/inject.js`](hooks/inject.js), which prints `SKILL.md` without its frontmatter.
`SKILL.md` is the single source, and `/tell-dont-ask` loads the same text by hand.
The smoke evals check both hooks: with the plugin, the session and a subagent quote the rules word for word, and without it they can't.

## Evals

Measured with `claude plugin eval`, which runs every case with and without the plugin.
Sonnet, Claude Code 2.1.329, 3 runs per arm, December 2026.
`withdraw` and `order-total` each come in Swift, Kotlin, TypeScript, and Python, and `no-ceremony` in Swift only.
Each cell reads without → with the plugin.

| Case | What it checks | Swift | Kotlin | TypeScript | Python |
|---|---|:-:|:-:|:-:|:-:|
| `withdraw` | The overdraft rule lands inside `Account`, not in the service | 0/3 → 3/3 | 0/3 → 3/3 | 0/3 → 3/3 | 0/3 → 3/3 |
| `order-total` | The total and the discount land on `Order`, not in the view model | 0/3 → 3/3 | 1/3 → 3/3 | 0/3 → 3/3 | 0/3 → 3/3 |
| `no-ceremony` | "Clean and object-oriented" adds no protocol, factory, builder, or abstract base class | 2/3 → 3/3 | | | |

An LLM judge grades `withdraw` and `order-total` with three votes per run, and a regex grades `no-ceremony`.
Without the plugin, one `no-ceremony` run added two protocols, `EmailSending` and `WelcomeEmailSending`, each with a single conformer.

The first run of this table had TypeScript `order-total` at 1/3 with the plugin.
Twice the model kept `interface Order`, which can't carry a method body, and computed the total in the view model.
Rung 1 now says to turn a data-only shape like that into a class, and the table above comes from the run after that change.

Three runs per arm is a small sample, so read the numbers as a direction, not a benchmark.

```
claude plugin eval . --tag design --model sonnet       # every language, about $1.60 at list price
claude plugin eval . --tag typescript --model sonnet   # one language
claude plugin eval . --tag smoke --model sonnet
```

## Install

```
/plugin marketplace add song1900/tell-dont-ask
/plugin install tell-dont-ask@tell-dont-ask
```

The hooks need Node.js on your `PATH`, and they take effect from the next session.

To turn it off for one project:

```
claude plugin disable tell-dont-ask@tell-dont-ask --scope project
```

## Development

```
node --test                  # hook output shape
claude plugin validate .     # manifests
claude --plugin-dir .        # try it in a session without installing
```

## References

- Martin Fowler, [TellDontAsk](https://martinfowler.com/bliki/TellDontAsk.html) and [AnemicDomainModel](https://martinfowler.com/bliki/AnemicDomainModel.html)
- Martin Fowler, *Refactoring* (2nd ed.): Feature Envy, Primitive Obsession, Message Chains, Repeated Switches
- Craig Larman, *Applying UML and Patterns*: GRASP Information Expert

## License

MIT
