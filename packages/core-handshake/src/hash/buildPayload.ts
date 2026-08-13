/**
 * Canonical payload builders. Each handshake context produces a flat object
 * that is hashed (via computeHash) and stored verbatim, so the anchor can be
 * recomputed later for verification.
 */

export interface ArtistPayloadInput {
  sessionId: string;
  participantId: string;
  biometricStatus: string;
  signature: string;
  signedAt: string; // ISO timestamp
}

export function buildArtistPayload(input: ArtistPayloadInput) {
  return {
    context: "artist_handshake" as const,
    sessionId: input.sessionId,
    participantId: input.participantId,
    biometricStatus: input.biometricStatus,
    signature: input.signature,
    signedAt: input.signedAt,
  };
}

export interface AttorneyPayloadInput {
  caseRef: string;
  isrc: string;
  performer: string;
  signature: string;
  signedAt: string; // ISO timestamp
}

export function buildAttorneyPayload(input: AttorneyPayloadInput) {
  return {
    context: "attorney_handshake" as const,
    caseRef: input.caseRef,
    isrc: input.isrc,
    performer: input.performer,
    signature: input.signature,
    signedAt: input.signedAt,
  };
}
