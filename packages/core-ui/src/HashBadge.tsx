"use client";
import React from "react";

export interface HashBadgeProps {
  hash?: string | null;
}

/** Stub: shows the SHA-256 anchor in a monospace badge. */
export function HashBadge({ hash }: HashBadgeProps) {
  if (!hash) return null;
  return (
    <code className="dh-hash-badge" title={hash}>
      {hash.slice(0, 12)}…{hash.slice(-6)}
    </code>
  );
}
