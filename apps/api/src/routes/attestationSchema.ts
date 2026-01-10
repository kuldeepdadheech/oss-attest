import { z } from "zod";

export const AttestationSchema = z.object({
  id: z.string().uuid(),
  project: z.string().min(1),
  versionRange: z.string().min(1),
  statementType: z.enum(["deprecation", "advisory", "info"]),
  subject: z.string().min(1),
  message: z.string().min(1),
  issuedAt: z.string(),
  issuer: z.object({
    identity: z.string().min(1),
    publicKey: z.string().min(1)
  }),
  signature: z.string().min(1),
  schemaVersion: z.literal("v1")
});
