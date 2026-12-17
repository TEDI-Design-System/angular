import {
  uploadResultsMessage,
  UploadStates,
  UploadTrackedFile,
} from "./upload-results";

describe("uploadResultsMessage", () => {
  const translate = (key: string, ...args: string[]) =>
    [key, ...args].join(":");
  let seen: UploadStates;
  const after = (files: UploadTrackedFile[]) =>
    uploadResultsMessage(seen, files, translate);

  beforeEach(() => {
    seen = new Map();
  });

  it("says nothing about a file that is new to the list", () => {
    expect(
      after([{ id: "1", name: "a.pdf", isLoading: true }]),
    ).toBeUndefined();
    expect(after([{ id: "2", name: "b.pdf", isValid: false }])).toBeUndefined();
  });

  it("reports a file whose upload has finished", () => {
    after([{ id: "1", name: "a.pdf", isLoading: true }]);

    expect(after([{ id: "1", name: "a.pdf", isLoading: false }])).toBe(
      "file-upload.uploaded:'a.pdf':1",
    );
    // Said once: the next look at the same list is silent.
    expect(
      after([{ id: "1", name: "a.pdf", isLoading: false }]),
    ).toBeUndefined();
  });

  it("groups the files that finished together", () => {
    after([
      { id: "1", name: "a.pdf", isLoading: true },
      { id: "2", name: "b.pdf", isLoading: true },
    ]);

    expect(
      after([
        { id: "1", name: "a.pdf" },
        { id: "2", name: "b.pdf" },
      ]),
    ).toBe("file-upload.uploaded:'a.pdf', 'b.pdf':2");
  });

  it("reports a file that turned invalid as failed, with its reason", () => {
    after([{ id: "1", name: "a.pdf", isLoading: true }]);

    expect(
      after([
        { id: "1", name: "a.pdf", isValid: false, error: "Viirus tuvastatud." },
      ]),
    ).toBe("file-upload.upload-failed:'a.pdf'. Viirus tuvastatud");
  });

  it("reports a failure without a loading phase, and failures first", () => {
    after([
      { id: "1", name: "a.pdf", isLoading: true },
      { id: "2", name: "b.pdf", isValid: true },
    ]);

    expect(
      after([
        { id: "1", name: "a.pdf" },
        { id: "2", name: "b.pdf", isValid: false },
      ]),
    ).toBe("file-upload.upload-failed:'b.pdf'. file-upload.uploaded:'a.pdf':1");
  });

  it("stays silent while a file is still loading, or stays invalid without loading", () => {
    after([
      { id: "1", name: "a.pdf", isLoading: true },
      { id: "2", name: "b.pdf", isValid: false },
    ]);

    expect(
      after([
        { id: "1", name: "a.pdf", isLoading: true },
        { id: "2", name: "b.pdf", isValid: false, error: "Viirus tuvastatud" },
      ]),
    ).toBeUndefined();
  });

  it("reports a retry that fails again, though the file was invalid already", () => {
    after([{ id: "1", name: "a.pdf", isValid: false }]);

    expect(
      after([{ id: "1", name: "a.pdf", isValid: false, isLoading: true }]),
    ).toBeUndefined();
    expect(
      after([
        { id: "1", name: "a.pdf", isValid: false, error: "Serveri viga" },
      ]),
    ).toBe("file-upload.upload-failed:'a.pdf'. Serveri viga");
  });

  it("reports a file that turns invalid while loading once, when loading ends", () => {
    after([{ id: "1", name: "a.pdf", isLoading: true }]);

    expect(
      after([{ id: "1", name: "a.pdf", isValid: false, isLoading: true }]),
    ).toBeUndefined();
    expect(after([{ id: "1", name: "a.pdf", isValid: false }])).toBe(
      "file-upload.upload-failed:'a.pdf'",
    );
  });

  it("reports a retry that succeeds", () => {
    after([{ id: "1", name: "a.pdf", isValid: false, isLoading: true }]);

    expect(after([{ id: "1", name: "a.pdf", isValid: true }])).toBe(
      "file-upload.uploaded:'a.pdf':1",
    );
  });

  it("counts a file that carries an error as failed, not as uploaded", () => {
    after([{ id: "1", name: "a.pdf", isLoading: true }]);

    expect(after([{ id: "1", name: "a.pdf", error: "Serveri viga" }])).toBe(
      "file-upload.upload-failed:'a.pdf'. Serveri viga",
    );
  });

  it("follows a file without an id by its name, so a changed copy still counts", () => {
    const copy = { name: "a.pdf", size: 2048, isLoading: false };

    after([{ name: "a.pdf", isLoading: true }]);

    expect(after([copy])).toBe("file-upload.uploaded:'a.pdf':1");
  });

  it("tells same-named files without an id apart by their size, whatever their order", () => {
    after([
      { name: "a.pdf", size: 1, isLoading: true },
      { name: "a.pdf", size: 2 },
    ]);

    expect(
      after([
        { name: "a.pdf", size: 2 },
        { name: "a.pdf", size: 1 },
      ]),
    ).toBe("file-upload.uploaded:'a.pdf':1");
  });

  it("does not pass the upload state of a removed file on to its namesake", () => {
    const namesake = { name: "a.pdf" };

    after([{ name: "a.pdf", isLoading: true }, namesake]);

    expect(after([namesake])).toBeUndefined();
  });

  it("does not pass it on when the namesakes differ in size either", () => {
    after([
      { name: "a.pdf", size: 1, isLoading: true },
      { name: "a.pdf", size: 2 },
    ]);

    expect(after([{ name: "a.pdf", size: 2 }])).toBeUndefined();
  });

  it("keeps following a file when its namesake is removed as it finishes", () => {
    after([
      { name: "a.pdf", size: 1, isLoading: true },
      { name: "a.pdf", size: 2 },
    ]);

    expect(after([{ name: "a.pdf", size: 1 }])).toBe(
      "file-upload.uploaded:'a.pdf':1",
    );
  });

  it("follows a file with neither an id nor a name as the same object", () => {
    const file: UploadTrackedFile = { isLoading: true };
    after([file]);

    file.isLoading = false;
    expect(after([file])).toBe("file-upload.uploaded:'':1");

    after([{ isLoading: true }]);
    expect(after([{}])).toBeUndefined();
  });
});
