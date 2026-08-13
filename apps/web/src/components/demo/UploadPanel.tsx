"use client";

import { useState } from "react";

import { parseFile, loadSampleData } from "./logic/parser";
import "./DemoSMPT.css";
import { UploadCloud, FileText, FileSpreadsheet, FileJson, Eye } from "lucide-react";

export default function UploadPanel() {
  const [fileInfo, setFileInfo] = useState<any>(null);
  const [parsedData, setParsedData] = useState<any[]>([]);

  // Handles file upload and parsing
  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    const result = parseFile(file, text);

    setFileInfo({
      name: file.name,
      size: file.size,
      type: file.type,
    });

    setParsedData(result.data);
  };

  return (
    <div className="upload-panel">
      <div className="upload-section">
		<div className="upload-icon">
		  <UploadCloud size={40} color="#0ea5e9" />
		</div>

        <div className="upload-instructions">
          <h3>Upload Your Split Sheet</h3>
          <p>Upload a CSV, Excel, or PDF file containing song metadata and royalty splits.</p>
        </div>

        <input
          type="file"
          className="file-input"
          accept=".csv,.xlsx,.xls,.pdf,.json"
          onChange={handleFile}
        />

		<div className="supported-formats">
		  <div className="format-badge"><FileSpreadsheet size={16} /> CSV</div>
		  <div className="format-badge"><FileSpreadsheet size={16} /> Excel</div>
		  <div className="format-badge"><FileText size={16} /> PDF</div>
		  <div className="format-badge"><FileJson size={16} /> JSON</div>
		</div>

        <p className="sample-link">
          Or try with our{' '}
          <button
            type="button"
            className="underline text-blue-600 hover:text-blue-800"
            onClick={() => loadSampleData(setParsedData)}
          >
            sample split sheet
          </button>
        </p>
      </div>

      {parsedData.length > 0 && (
        <div className="preview-section">
          <h3><Eye size={16} style={{ display: 'inline', marginRight: 6 }} /> File Preview</h3>
          {/* Render parsed table */}
        </div>
      )}
    </div>
  );
}
