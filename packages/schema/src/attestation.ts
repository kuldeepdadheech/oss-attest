export type StatementType =
  | "deprecation"
  | "advisory"
  | "info";

export interface Attestation {
  id: string; // UUID
  project: string; // e.g. "tailwindcss"
  versionRange: string; // e.g. ">=3.3 <3.5"
  statementType: StatementType;
  subject: string; // e.g. "bg-opacity-*"
  message: string;
  issuedAt: string; // ISO date
  issuer: {
    identity: string; // e.g. "tailwindlabs"
    publicKey: string; // base64
  };
  signature: string; // base64
  schemaVersion: "v1";
}
