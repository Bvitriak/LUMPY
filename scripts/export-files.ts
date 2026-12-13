import { readdir } from "node:fs/promises";
import { join, relative, sep } from "node:path";

export const exportDirectory = join(process.cwd(), "out");

export function exportPath(file: string) {
  return `/${relative(exportDirectory, file).split(sep).join("/")}`;
}

export async function listFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(
    entries.map(async (entry) => {
      const file = join(entry.parentPath, entry.name);
      if (entry.isDirectory()) return await listFiles(file);
      return entry.isFile() ? [file] : [];
    }),
  );
  return paths.flat().sort();
}

export const sharedSecurityHeaders = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Permissions-Policy":
    "accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
} as const;
