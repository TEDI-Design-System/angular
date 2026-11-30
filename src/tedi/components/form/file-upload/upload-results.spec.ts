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

  it("stays silent while a file is still loading, or was invalid all along", () => {
    after([
      { id: "1", name: "a.pdf", isLoading: true },
      { id: "2", name: "b.pdf", isValid: false, isLoading: true },
    ]);

    expect(
      after([
        { id: "1", name: "a.pdf", isLoading: true },
        { id: "2", name: "b.pdf", isValid: false },
      ]),
    ).toBeUndefined();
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

  it.each([
    [true, false],
    [false, true],
  ])(
    "keeps same-named files without an id apart by their order (loading: %s, %s)",
    (first, second) => {
      after([
        { name: "a.pdf", isLoading: first },
        { name: "a.pdf", isLoading: second },
      ]);

      expect(after([{ name: "a.pdf" }, { name: "a.pdf" }])).toBe(
        "file-upload.uploaded:'a.pdf':1",
      );
    },
  );
});
