import nacl from "tweetnacl";

const keypair = nacl.sign.keyPair();

console.log("PUBLIC KEY (base64):");
console.log(Buffer.from(keypair.publicKey).toString("base64"));

console.log("\nPRIVATE KEY (base64):");
console.log(Buffer.from(keypair.secretKey).toString("base64"));
