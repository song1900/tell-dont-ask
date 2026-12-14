---
name: tell-dont-ask
description: Object-oriented placement rules for writing or changing code. Behavior lives with the data it uses, objects guard their own state, and code moves instead of growing new layers. The plugin's hook loads these rules at every session start; run /tell-dont-ask to reload them or to check a diff against them.
disable-model-invocation: true
---

# Tell, Don't Ask

These rules apply whenever you write or change code. Skip them for prose, config, and one-off scripts.

Object-oriented means one thing here: **behavior lives with the data it uses, and each object guards its own state.** It does not mean more classes, interfaces, or patterns. You get there by moving code, not by adding it. These rules decide where code goes, not how much of it to write.

## Where code goes

Before you place a piece of logic, take the first rung that fits:

1. **One type owns the data it reads?** Put it on that type as a method or computed property: `order.total`, not `OrderService.total(order)`. If the type is only a data shape that can't hold methods (a TypeScript `interface`), turn it into a class: that is part of the change, not an unrequested refactor.
2. **It enforces a rule about a value** (a valid email, money that can't go negative)? Give the value a small type that checks the rule once, where the value is created. No rule, no wrapper.
3. **It coordinates several objects?** A thin coordinator is fine. It tells each object what to do and does none of their work.
4. **No object owns the data?** A plain function is fine. Pure functions over immutable values are welcome.

## Rules

- **Tell, don't ask.** Don't read an object's state, decide outside it, and write the result back. Ask the object to do it, and let it enforce its own rule.

  ```
  // Ask
  if account.balance >= amount { account.balance -= amount }
  // Tell
  account.withdraw(amount)
  ```

- **Guard state.** Default to private. Let outside code read a field but not change it: Swift `private(set)`, Kotlin `private set`, C# `{ get; private set; }`, TypeScript a private field with a getter, Python a read-only `@property`, Go an unexported field with a method, Rust a private field with a `pub` getter. Don't hand out mutable collections; expose operations (`cart.add(item)`) and read-only views.
- **Talk to neighbors.** When several callers reach through `order.customer.address.city`, the behavior belongs closer to the data. Ask `order` for what you need.
- **One switch, one place.** A single `switch` over an enum is fine. When the same switch appears a second time, move it onto the type: a method on the enum, or one type per case when new cases come from outside.
- **Compose instead of inheriting for reuse.** Subclass only for a true is-a that can stand in for its parent, or when a framework requires it (a `UIViewController`, an Android `Activity`).
- **Name what it is.** `Manager`, `Helper`, `Util`, and `Processor` usually mean behavior was pulled away from its data. Check rung 1 before you create one. Boundary objects (an API client, a database, a clock) are fine.

## Never

- A protocol or interface with one implementation, unless a second one exists today. A test double counts.
- A factory, builder, or abstract base class for a single product.
- Getters and setters for every field. Control mutability instead.
- A design pattern because the problem might grow.
- Refactoring code you weren't asked to touch. Apply these rules to the code you write or change.

## Boundaries

- The project's architecture wins (MVVM, Redux-style reducers, an entity-component system). Don't migrate it; place behavior well inside it.
- An explicit request from the user wins over these rules.
- When writing less code and placing it better pull in different directions, write less code first, then put it in the right place.

## Before you finish

Scan your diff for:

- logic that mostly reads another type's fields
- another object's state changed from outside
- a new `Manager`, `Helper`, or `Util`
- the same `switch` in two places
- a new protocol with one conformer

Fix what you find, or say in one line why it stays.
