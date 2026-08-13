"use client";
import React, { useRef, useState } from "react";
import { Upload, Loader2 } from "lucide-react";

export default function UploadPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setIsUploading(true);
      setSelectedFile(files[0]);
      // Simulate upload
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md rounded-lg border bg-white p-8 text-center shadow-sm">
        <h1 className="mb-6 text-xl font-semibold">Upload Statement</h1>
        <button
          onClick={handleClick}
          disabled={isUploading}
          className="inline-flex w-full items-center justify-center gap-2 rounded border px-4 py-2 hover:bg-gray-50 disabled:opacity-50"
        >
          {isUploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Uploading…
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              Upload File
            </>
          )}
        </button>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleChange}
        />
        {selectedFile && !isUploading && (
          <div className="mt-4 text-green-700">Selected: {selectedFile.name}</div>
        )}
      </div>
    </div>
  );
}
