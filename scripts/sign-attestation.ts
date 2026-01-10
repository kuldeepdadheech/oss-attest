import nacl from "tweetnacl";
import { randomUUID } from "crypto";

const PRIVATE_KEY = Buffer.from(
  "TEST_PRIVATE_KEY_FOR_DEMO_PURPOSES_ONLY_DO_NOT_USE_IN_PRODUCTION!",
  "base64"
);

const PUBLIC_KEY = Buffer.from(
  "TEST_PUBLIC_KEY_FOR_DEMO_PURPOSES_ONLY_DO_NOT_USE_IN_PRODUCTION!",
  "base64"
);

// This is the attestation WITHOUT signature
const attestation = {
  id: randomUUID(),
  project: "tailwindcss",
  versionRange: ">=3.3 <3.5",
  statementType: "deprecation",
  subject: "bg-opacity-*",
  message: "Deprecated. Use opacity-* utilities.",
  issuedAt: new Date().toISOString(),
  issuer: {
    identity: "tailwindlabs",
    publicKey: PUBLIC_KEY.toString("base64")
  },
  schemaVersion: "v1"
};

// Sign the attestation (without signature field)
const message = JSON.stringify(attestation);
const messageUint8 = new TextEncoder().encode(message);

const signature = nacl.sign.detached(
  messageUint8,
  PRIVATE_KEY
);

// Final payload (THIS is what you send)
const signedAttestation = {
  ...attestation,
  signature: Buffer.from(signature).toString("base64")
};

console.log(JSON.stringify(signedAttestation, null, 2));
