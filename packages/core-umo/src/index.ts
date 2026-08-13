// Universal Music Object (UMO) v0.1
//
// The protocol artifact of SoundProtocol: a standard, portable package
// describing a musical work — its assets, who contributed what, the rules
// that govern the money, and cryptographic provenance. DAWs, BlessTheBeat,
// and the webapp all speak this format at the edges; none of them need to
// share internal formats ("the SMTP of music creation").

import { computeHash, stableStringify } from "@core/handshake";

export const UMO_VERSION = "0.1.0";

/** A creative asset inside the work (stem, hook, verse, mixdown …). */
export interface UmoAsset {
  kind: "stem" | "beat" | "hook" | "verse" | "mixdown" | "sample" | "other";
  label: string;
  /** SHA-256 of the audio bytes, when known. */
  audioHash?: string;
  /** Storage or IPFS reference, when known. */
  uri?: string;
  contributorRefs?: string[]; // ids from attribution.contributors
}

/** One node in the attribution graph. */
export interface UmoContributor {
  id: string;
  name: string;
  role: string; // writer | composer | producer | performer | publisher | …
  share?: number; // percentage, when agreed
  ipiNumber?: string;
  email?: string;
  status?: string; // pending | confirmed
}

/** The rules layer: contracts governing this work. */
export interface UmoContractRef {
  title: string;
  docHash: string; // SHA-256 of the contract document bytes
  territory?: string;
  effectiveDate?: string; // ISO date
  notes?: string;
}

/** Provenance events, oldest first. */
export interface UmoProvenanceEvent {
  at: string; // ISO timestamp
  event: string; // created | contributor_added | contract_attached | split_sealed | …
  detail?: string;
  hashAnchor?: string; // SHA-256 anchor when the event was sealed
}

export interface UniversalMusicObject {
  umoVersion: string;
  generatedAt: string;
  work: {
    id: string;
    title: string;
    isrc?: string;
    iswc?: string;
    genres?: string[];
    territories?: string[];
    releaseDate?: string;
    durationSec?: number;
    recordingLabel?: string;
    publisher?: string;
    status?: string;
  };
  assets: UmoAsset[];
  attribution: {
    contributors: UmoContributor[];
  };
  rules: {
    contracts: UmoContractRef[];
    recoupment?: {
      advanceAmount: number;
      recoupedAmount: number;
    };
  };
  settlement?: {
    /** Sealed split-sheet session code (verifiable at /verify/[code]). */
    splitSessionCode?: string;
    /** Per-signer hash anchors from the Digital Handshake. */
    signatureAnchors?: string[];
  };
  provenance: UmoProvenanceEvent[];
  /**
   * SHA-256 over the canonical JSON of everything above (excluding this
   * field). Two UMOs with the same umoHash describe the same object state.
   */
  umoHash?: string;
}

/** Compute and stamp the canonical hash of a UMO. */
export function sealUmo(umo: UniversalMusicObject): UniversalMusicObject {
  const { umoHash: _drop, ...rest } = umo;
  const hash = computeHash(stableStringify(rest));
  return { ...rest, umoHash: hash };
}

/** Validate the minimal invariants of a UMO v0. Returns a list of problems. */
export function validateUmo(umo: UniversalMusicObject): string[] {
  const problems: string[] = [];
  if (!umo.umoVersion) problems.push("umoVersion missing");
  if (!umo.work?.id) problems.push("work.id missing");
  if (!umo.work?.title) problems.push("work.title missing");
  if (!Array.isArray(umo.attribution?.contributors))
    problems.push("attribution.contributors missing");
  const shares = umo.attribution?.contributors
    ?.map((c) => c.share)
    .filter((s): s is number => typeof s === "number");
  if (shares && shares.length > 0) {
    const total = shares.reduce((a, b) => a + b, 0);
    if (total > 100.001) problems.push(`shares exceed 100% (${total})`);
  }
  if (umo.umoHash) {
    const { umoHash, ...rest } = umo;
    if (computeHash(stableStringify(rest)) !== umoHash)
      problems.push("umoHash does not match content");
  }
  return problems;
}
