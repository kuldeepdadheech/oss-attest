import nacl from "tweetnacl";
import { Attestation } from "@oss-attest/schema";

export function verifySignature(att: Attestation): boolean {
  const { signature, ...unsigned } = att;

  const message = JSON.stringify(unsigned);
  const msgUint8 = new TextEncoder().encode(message);
  const sigUint8 = Buffer.from(signature, "base64");
  const pubKeyUint8 = Buffer.from(att.issuer.publicKey, "base64");

  return nacl.sign.detached.verify(
    msgUint8,
    sigUint8,
    pubKeyUint8
  );
}
