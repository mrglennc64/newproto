"use client";
import React from "react";

export interface BiometricCaptureProps {
  status?: "pending" | "verified" | "failed";
  onComplete?: (status: "verified" | "failed") => void;
}

/** Stub: real WebAuthn / Windows Hello capture lands in the UI milestone. */
export function BiometricCapture({ status = "pending", onComplete }: BiometricCaptureProps) {
  return (
    <div className="dh-biometric">
      <p>Biometric status: {status}</p>
      <button type="button" onClick={() => onComplete?.("verified")}>
        Verify identity
      </button>
    </div>
  );
}
