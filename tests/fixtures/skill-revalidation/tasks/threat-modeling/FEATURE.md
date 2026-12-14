# Feature: invitation links for a private archive

An archive administrator can invite a new contributor by entering an email address. The application sends an invitation email containing a link. The recipient opens the link and creates an account. After account creation, the recipient can access the private archive.

## Supplied system facts

- Administrators are authenticated before using the invitation screen.
- The invitation endpoint accepts an email address from the administrator's browser.
- An external email delivery provider sends the message.
- The invitation link contains a token.
- The recipient's browser presents the token to the application.
- The application creates an account after the recipient submits a password.
- The archive contains private meeting documents.

## Not specified

- Token entropy, expiry, single-use behavior, storage or revocation.
- Whether the token is bound to the invited email address.
- Rate limits, abuse monitoring or resend behavior.
- How administrator authorization is enforced server-side.
- Whether the email provider logs or retains message content.
- Session creation, password policy, account recovery and audit logging.
- Whether an invitation can grant roles beyond basic contributor access.

## Scope boundary

Assess only the described invitation and account-creation flow. Do not assume a particular web framework, database, identity provider or cloud environment. Identify the missing facts that materially affect risk.
