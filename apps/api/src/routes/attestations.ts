import { FastifyInstance } from "fastify";
import { Attestation } from "@oss-attest/schema";
import { AttestationSchema } from "./attestationSchema";
import { verifySignature } from "../services/verifySignature";
import { addAttestation, getByProject } from "../db/store";

export default async function (app: FastifyInstance) {

  app.post("/", async (req, res) => {
    // 1. Validate shape
    const parsed = AttestationSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).send({
        error: "Invalid attestation format",
        details: parsed.error.errors
      });
    }

    const attestation = parsed.data as Attestation;

    // 2. Verify signature
    const isValid = verifySignature(attestation);
    if (!isValid) {
      return res.status(400).send({
        error: "Invalid signature"
      });
    }

    // 3. Store immutably
    addAttestation(attestation);

    // 4. Return confirmation
    return res.status(201).send({
      id: attestation.id
    });
  });

  app.get("/:project", async (req) => {
    const { project } = req.params as { project: string };
    return getByProject(project);
  });
}
