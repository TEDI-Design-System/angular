// Internal to FileUpload and FileDropzone: not exported from the package.

/** The part of a listed file that an upload changes. */
export interface UploadTrackedFile {
  id?: string;
  name?: string;
  isLoading?: boolean;
  isValid?: boolean;
  error?: string;
}

type UploadState = { loading: boolean; invalid: boolean };

/** How each listed file was doing when the list was last seen, by id. */
export type UploadStates = Map<unknown, UploadState>;

// A file that carries an error has failed, whatever `isValid` says.
const uploadStateOf = (file: UploadTrackedFile): UploadState => ({
  loading: !!file.isLoading,
  invalid: file.isValid === false || !!file.error,
});

/** What happened to a file between two looks at the list, if anything. */
const uploadChange = (
  before: UploadState | undefined,
  now: UploadState,
): "failed" | "uploaded" | undefined => {
  if (!before) return undefined;
  if (!before.invalid && now.invalid) return "failed";
  if (before.loading && !now.loading && !now.invalid) return "uploaded";

  return undefined;
};

/**
 * One message for the listed files that finished uploading or turned invalid
 * since `seen` was recorded, failures first. Updates `seen`. New files are
 * skipped: their selection announced them.
 */
export function uploadResultsMessage(
  seen: UploadStates,
  files: UploadTrackedFile[],
  translate: (key: string, ...args: string[]) => string,
): string | undefined {
  const uploaded: string[] = [];
  const failed: string[] = [];
  const next: UploadStates = new Map();

  for (const file of files) {
    // Without an id a file is followed by its name, so a copy still counts as
    // the same file.
    const key = file.id ?? file.name ?? file;
    const now = uploadStateOf(file);
    const quoted = `'${file.name ?? ""}'`;
    const change = uploadChange(seen.get(key), now);

    if (change === "failed") {
      failed.push(
        [
          translate("file-upload.upload-failed", quoted),
          file.error?.replace(/[\s.]+$/, ""),
        ]
          .filter(Boolean)
          .join(". "),
      );
    } else if (change === "uploaded") {
      uploaded.push(quoted);
    }

    next.set(key, now);
  }

  seen.clear();
  next.forEach((state, key) => seen.set(key, state));

  if (uploaded.length) {
    failed.push(
      translate(
        "file-upload.uploaded",
        uploaded.join(", "),
        String(uploaded.length),
      ),
    );
  }

  return failed.join(". ") || undefined;
}
