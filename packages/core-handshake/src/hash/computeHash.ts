import crypto from "crypto";

/**
 * Deterministic SHA-256 anchor for a handshake payload.
 * Pair with `buildPayload` so the JSON key order is stable and the hash is
 * reproducible from the stored payload.
 */
export function computeHash(payload: unknown): string {
  const json = typeof payload === "string" ? payload : stableStringify(payload);
  return crypto.createHash("sha256").update(json).digest("hex");
}

/** JSON.stringify with object keys sorted recursively, so hashing is stable. */
export function stableStringify(value: unknown): string {
  return JSON.stringify(sortKeys(value));
}

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortKeys((value as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return value;
}
