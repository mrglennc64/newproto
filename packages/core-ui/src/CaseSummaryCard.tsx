"use client";
import React from "react";

export interface CaseSummaryCardProps {
  caseRef: string;
  recordingTitle: string;
  performerName: string;
  status: string;
}

/** Stub: case summary card for the attorney portal. */
export function CaseSummaryCard({
  caseRef,
  recordingTitle,
  performerName,
  status,
}: CaseSummaryCardProps) {
  return (
    <div className="dh-case-card">
      <h3>{caseRef}</h3>
      <p>{recordingTitle}</p>
      <p>{performerName}</p>
      <span className="dh-status">{status}</span>
    </div>
  );
}
