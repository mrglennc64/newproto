"use client"

import React from "react"

interface FileUploadProps {
  title?: string
  description?: string
  allowedSources?: string[]
}

export default function FileUpload({
  title = "File Upload",
  description,
  allowedSources,
}: FileUploadProps) {
  return (
    <div style={{ padding: 32, border: "1px solid #eee", borderRadius: 8, background: "#fafbfc" }}>
      <h2>{title}</h2>
      {description && <p style={{ color: "#666", marginTop: 4 }}>{description}</p>}
      <input type="file" style={{ marginTop: 12 }} />
      {allowedSources && allowedSources.length > 0 && (
        <p style={{ color: "#888", marginTop: 8, fontSize: 13 }}>
          Sources: {allowedSources.join(", ")}
        </p>
      )}
      <p style={{ color: "#888", marginTop: 8 }}>This is a minimal placeholder. Replace with your full upload UI.</p>
    </div>
  )
}
