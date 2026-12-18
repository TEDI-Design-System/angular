import { formatFileSize } from "./file.util";

describe("formatFileSize", () => {
  it("steps up through the units as the count grows", () => {
    expect(formatFileSize(512, "en")).toBe("512\u00a0B");
    expect(formatFileSize(1024, "en")).toBe("1 kB");
    expect(formatFileSize(1024 ** 2, "en")).toBe("1 MB");
    expect(formatFileSize(1024 ** 3, "en")).toBe("1 GB");
    expect(formatFileSize(1024 ** 4, "en")).toBe("1 TB");
  });

  it("formats terabytes in every language", () => {
    const bytes = 1.5 * 1024 ** 4;

    expect(formatFileSize(bytes, "et")).toBe("1,5 TB");
    expect(formatFileSize(bytes, "en")).toBe("1.5 TB");
    expect(formatFileSize(bytes, "ru")).toBe("1,5 ТБ");
  });

  it("writes the units and the decimal mark the way the language does", () => {
    const bytes = 1.5 * 1024 ** 2;

    expect(formatFileSize(bytes, "et")).toBe("1,5 MB");
    expect(formatFileSize(bytes, "en")).toBe("1.5 MB");
    // Russian abbreviates in Cyrillic, as Windows and macOS do.
    expect(formatFileSize(bytes, "ru")).toBe("1,5 МБ");
  });

  it("abbreviates bytes rather than spelling them out", () => {
    // `short` would read "100 baiti" beside the `kB` one magnitude up.
    expect(formatFileSize(100, "et")).toBe("100 B");
    expect(formatFileSize(100, "ru")).toBe("100 Б");
  });

  it("puts a no-break space before the English byte unit", () => {
    // The narrow pattern has none: "512B", beside "1.5 kB" and "2 GB".
    expect(formatFileSize(512, "en")).toBe("512\u00a0B");
    expect(formatFileSize(1023, "en")).toBe("1,023\u00a0B");
  });

  it("falls back to Estonian, like the translation service", () => {
    expect(formatFileSize(1.5 * 1024 ** 2)).toBe("1,5 MB");
  });

  it("counts in binary magnitudes, so a limit never rejects what a file manager calls the same size", () => {
    // 1,000,000 bytes is "1 MB" to a decimal file manager and under a 1 MB
    // limit here either way.
    expect(formatFileSize(1_000_000, "en")).toBe("976.6 kB");
  });

  it("returns nothing for a size that cannot be shown", () => {
    expect(formatFileSize(-1, "et")).toBe("");
    expect(formatFileSize(Number.NaN, "et")).toBe("");
  });
});
