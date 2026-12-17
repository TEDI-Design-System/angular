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

// Without an id, a file is tracked by its name and by name, size and mtime,
// whichever are unique, so removing a namesake doesn't lose it.
const uploadKeysOf = (files: UploadTrackedFile[]): unknown[][] => {
  const named = files.filter(
    (file) => file.id === undefined && file.name !== undefined,
  );
  const names = countBy(named.map((file) => file.name));
  const details = countBy(named.map(detailKeyOf));

  return files.map((file) => {
    if (file.id !== undefined) return [file.id];
    if (file.name === undefined) return [file];

    const keys: unknown[] = [];
    if (details.get(detailKeyOf(file)) === 1) keys.push(detailKeyOf(file));
    if (names.get(file.name) === 1) keys.push(file.name);

    return keys.length ? keys : [file];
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
  if (!before || now.loading) return undefined;
  if (now.invalid && (before.loading || !before.invalid)) return "failed";
  if (!now.invalid && before.loading) return "uploaded";

  return undefined;
};

/**
 * One message for the listed files that finished loading or turned invalid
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
    const fileKeys = keys[index];
    const now = uploadStateOf(file);
    const quoted = `'${file.name ?? ""}'`;
    const before = fileKeys.map((key) => seen.get(key)).find(Boolean);
    const change = uploadChange(before, now);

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

    fileKeys.forEach((key) => next.set(key, now));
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
