"use client";
import React from "react";

export interface DigitalSignatureProps {
  onChange?: (dataUrl: string) => void;
}

/** Stub: a canvas signature pad lands in the UI milestone. */
export function DigitalSignature({ onChange }: DigitalSignatureProps) {
  return (
    <div className="dh-signature">
      <p>Signature pad (placeholder)</p>
      <button
        type="button"
        onClick={() => onChange?.("data:image/png;base64,placeholder")}
      >
        Capture signature
      </button>
    </div>
  );
}
