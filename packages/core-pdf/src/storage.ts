import { promises as fs } from "fs";
import path from "path";

/**
 * Local-disk document storage. Writes bytes under a `storage/` directory and
 * returns a reference to the saved file. Swap this single module for an S3
 * uploader at deploy time without touching the flow logic.
 */
export interface SavedDocument {
  storageUrl: string;
  filePath: string;
}

function storageDir(): string {
  return process.env.DOCUMENT_STORAGE_DIR
    ? path.resolve(process.env.DOCUMENT_STORAGE_DIR)
    : path.join(process.cwd(), "storage");
}

export async function saveDocument(
  filename: string,
  bytes: Uint8Array
): Promise<SavedDocument> {
  const dir = storageDir();
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, filename);
  await fs.writeFile(filePath, bytes);

  return {
    storageUrl: `/storage/${filename}`,
    filePath,
  };
}
