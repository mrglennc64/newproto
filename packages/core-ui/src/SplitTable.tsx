"use client";
import React from "react";

export interface SplitRow {
  participantId: string;
  name: string;
  role: string;
  writerShare?: number;
  performerShare?: number;
  producerShare?: number;
}

export interface SplitTableProps {
  rows: SplitRow[];
}

/** Stub: editable split grid lands in the UI milestone. */
export function SplitTable({ rows }: SplitTableProps) {
  return (
    <table className="dh-split-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Writer</th>
          <th>Performer</th>
          <th>Producer</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.participantId}>
            <td>{r.name}</td>
            <td>{r.role}</td>
            <td>{r.writerShare ?? "—"}</td>
            <td>{r.performerShare ?? "—"}</td>
            <td>{r.producerShare ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
