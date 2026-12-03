// Internal to FileUpload and FileDropzone: not exported from the package.

/** The part of a listed file that an upload changes. */
export interface UploadTrackedFile {
  id?: string;
  name?: string;
  size?: number;
  lastModified?: number;
  isLoading?: boolean;
  isValid?: boolean;
  error?: string;
}

type UploadState = { loading: boolean; invalid: boolean };

/** How each listed file was doing when the list was last seen. */
export type UploadStates = Map<unknown, UploadState>;

const countBy = <T>(items: T[]): Map<T, number> => {
  const counts = new Map<T, number>();

  for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);

  return counts;
};

// `/` cannot be part of a file name, so this never meets a real one.
const detailKeyOf = (file: UploadTrackedFile): string =>
  `${file.name}/${file.size}/${file.lastModified}`;

// A file is followed by its id. Without one it is followed by its name, so a
// copy still counts as the same file, unless files share the name: those are
// told apart by size and mtime, or else followed as objects. Never by their
// order, which a removal would shift.
const uploadKeysOf = (files: UploadTrackedFile[]): unknown[] => {
  const named = files.filter(
    (file) => file.id === undefined && file.name !== undefined,
  );
  const names = countBy(named.map((file) => file.name));
  const details = countBy(named.map(detailKeyOf));

  return files.map((file) => {
    if (file.id !== undefined) return file.id;
    if (file.name === undefined) return file;
    if (names.get(file.name) === 1) return file.name;

    return details.get(detailKeyOf(file)) === 1 ? detailKeyOf(file) : file;
  });
};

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

  const keys = uploadKeysOf(files);

  for (const [index, file] of files.entries()) {
    const key = keys[index];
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
