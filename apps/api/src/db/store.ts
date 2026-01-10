import { Attestation } from "@oss-attest/schema";

const attestations: Attestation[] = [];

export function addAttestation(att: Attestation) {
  attestations.push(att);
}

export function getByProject(project: string): Attestation[] {
  return attestations.filter(a => a.project === project);
}
