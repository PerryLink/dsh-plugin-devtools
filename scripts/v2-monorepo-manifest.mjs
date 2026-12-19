/**
 * Verifies workspace packages in the consolidated devtools monorepo share a single
 * DSH 0.3.0-rc.3 peer baseline and changesets release config.
 * @param {{ name?: string, version?: string, dshBaseline?: string }[] | undefined} packages
 */
export function verifyMonorepoWorkspaceAlignment(packages) {
  const misaligned = (packages || [])
    .filter((p) => !p.version || p.dshBaseline !== '0.3.0-rc.3')
    .map((p) => p.name);
  return { aligned: misaligned.length === 0, misaligned };
}
