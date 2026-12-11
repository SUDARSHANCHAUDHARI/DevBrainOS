import path from "path";

// The API has no auth, so routes may only scan directories under SCAN_ROOT (default: cwd)
const scanRoot = path.resolve(process.env.SCAN_ROOT ?? process.cwd());
export const scanRootError = `Path outside allowed root ${scanRoot}. Set SCAN_ROOT to change it.`;

export function resolveScanDir(dir: string): string | null {
  const resolved = path.resolve(scanRoot, dir);
  if (resolved === scanRoot) return scanRoot;
  // Separate guard (not part of an ||) so static analysis sees the confinement check
  if (!resolved.startsWith(scanRoot + path.sep)) return null;
  return resolved;
}
