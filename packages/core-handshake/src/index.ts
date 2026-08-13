// Hash engine
export { computeHash, stableStringify } from "./hash/computeHash";
export {
  buildArtistPayload,
  buildAttorneyPayload,
  type ArtistPayloadInput,
  type AttorneyPayloadInput,
} from "./hash/buildPayload";

// Artist flow
export { createSession, type CreateSessionInput } from "./artist/createSession";
export { joinSession, type JoinSessionInput } from "./artist/joinSession";
export { updateSplits, type SplitInput } from "./artist/updateSplits";
export {
  completeHandshake,
  type CompleteHandshakeInput,
} from "./artist/completeHandshake";
export { finalizeSession } from "./artist/finalizeSession";

// Attorney flow
export {
  startCaseHandshake,
  type StartCaseInput,
} from "./attorney/startCaseHandshake";
export {
  captureIdentity,
  type CaptureIdentityInput,
} from "./attorney/captureIdentity";
export {
  completeBiometric,
  type CompleteBiometricInput,
} from "./attorney/completeBiometric";
export {
  signAuthorization,
  type SignAuthorizationInput,
} from "./attorney/signAuthorization";
export { finalizeCaseHandshake } from "./attorney/finalizeCaseHandshake";
