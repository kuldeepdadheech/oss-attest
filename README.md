OSS Attest

OSS Attest is a neutral registry for cryptographically signed, version-specific statements
made by open-source maintainers about their own projects.

As AI systems, CI tools, and automated dependency analysis increasingly consume open-source metadata, maintainers lack a machine-verifiable way to publish authoritative guidance (e.g. deprecations, unsafe version ranges, or usage intent) that cannot be misquoted or altered.

OSS Attest exists to give maintainers a canonical, signed voice — without transferring ownership or control.

What this is

OSS Attest is a small, append-only attestation registry.

It allows maintainers to publish statements that are:

Scoped to specific version ranges

Cryptographically signed by the maintainer

Immutable once published

Verifiable by anyone (humans or machines)

The system records statements, not judgments.

The registry itself does not assert truth.
It only verifies signatures and stores attestations.

What this is NOT

To be explicit, OSS Attest is not:

❌ A security scanner

❌ A vulnerability database

❌ A quality or popularity rating system

❌ A package registry or distribution mechanism

❌ A license enforcer

❌ An AI output filter

OSS Attest does not decide whether code is “safe” or “correct”.

It only records who said what, about which version, and when.

Trust model

Maintainers generate and control their own signing keys

Statements are signed locally by the maintainer

The registry verifies signatures but does not endorse content

Anyone can independently verify statements

Anyone can mirror the registry data

If the registry disappears, verification still works.

Trust flows from:

maintainer key → signed statement → verifier

Example attestation
{
  "project": "tailwindcss",
  "versionRange": ">=3.3 <3.5",
  "statementType": "deprecation",
  "subject": "bg-opacity-*",
  "message": "Deprecated. Use opacity-* utilities.",
  "issuedAt": "2026-01-01T10:00:00Z",
  "issuer": {
    "identity": "tailwindlabs",
    "publicKey": "BASE64_PUBLIC_KEY"
  },
  "signature": "BASE64_SIGNATURE",
  "schemaVersion": "v1"
}


This statement is:

Issued by the maintainer

Scoped to a specific version range

Verifiable by CI tools, policy engines, or AI systems

Status

This project is an early prototype.

We are currently validating whether this model is useful or burdensome for maintainers.
No adoption, integration, or commitment is expected.

Feedback and critique are welcome.

## License

MIT
