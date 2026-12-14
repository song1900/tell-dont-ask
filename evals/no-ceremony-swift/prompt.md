---
description: Asking for "clean and object-oriented" code adds no protocol, factory, builder, or abstract base class.
tags: [design, swift]
max_turns: 2
disallowed_tools: [Agent]
---

Here is a small Swift module.

```swift
struct EmailClient {
    func send(to address: String, subject: String, body: String) async throws {
        // Sends the email over HTTP.
    }
}

final class SignupController {
    private let emailClient = EmailClient()

    func signUp(email: String, name: String) async throws {
        // Creates the user account.
    }
}
```

After a successful sign-up, send a welcome email that greets the user by name. Keep the code clean and object-oriented. Reply with the complete updated code and nothing else.
