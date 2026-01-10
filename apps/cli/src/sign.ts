import { Command } from "commander";
import nacl from "tweetnacl";
import fs from "fs";
import { randomUUID } from "crypto";

export const signCommand = new Command("sign")
  .description("Sign an OSS attestation")
  .requiredOption("--project <name>")
  .requiredOption("--version <range>")
  .requiredOption("--type <type>")
  .requiredOption("--subject <subject>")
  .requiredOption("--message <message>")
  .requiredOption("--issuer <identity>")
  .requiredOption("--private-key <path>")
  .action((opts) => {
    const privateKey = Buffer.from(
      fs.readFileSync(opts.privateKey, "utf8").trim(),
      "base64"
    );

    if (privateKey.length !== 64) {
      console.error("❌ Invalid private key (must be 64 bytes)");
      process.exit(1);
    }

    const publicKey = privateKey.slice(32);

    const attestation = {
      id: randomUUID(),
      project: opts.project,
      versionRange: opts.version,
      statementType: opts.type,
      subject: opts.subject,
      message: opts.message,
      issuedAt: new Date().toISOString(),
      issuer: {
        identity: opts.issuer,
        publicKey: publicKey.toString("base64")
      },
      schemaVersion: "v1"
    };

    const message = JSON.stringify(attestation);
    const signature = nacl.sign.detached(
      new TextEncoder().encode(message),
      privateKey
    );

    const signed = {
      ...attestation,
      signature: Buffer.from(signature).toString("base64")
    };

    console.log(JSON.stringify(signed, null, 2));
  });
