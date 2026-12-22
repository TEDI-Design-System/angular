import { OverlayContainer } from "@angular/cdk/overlay";
import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FormControl, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { By } from "@angular/platform-browser";
import { ToastAnnouncerService } from "../../../services/toast/toast-announcer.service";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import { BreakpointService } from "../../../services/breakpoint/breakpoint.service";
import { LabelComponent } from "../../content/label/label.component";
import { FileDropzoneComponent } from "./file-dropzone.component";
import { FileDropzoneFileDirective } from "./file-dropzone-file.directive";
import { FileDropzoneFile } from "./file-dropzone.types";

class TranslationMock {
  translate(key: string, ...args: unknown[]) {
    return args.length ? `${key}:${args.join(",")}` : key;
  }
  track(key: string) {
    return () => key;
  }
  getLanguage() {
    return "et" as const;
  }
}

const breakpointMock = {
  isBelowBreakpoint: () => signal(false).asReadonly(),
};

const announcer = { announce: jest.fn(), clear: jest.fn(), destroy: jest.fn() };

beforeEach(() => announcer.announce.mockClear());

/** Waits past the announce delay, then reads the last announced message. */
const announced = async (): Promise<string> => {
  // Mirrors ANNOUNCE_DELAY in the component, which is deliberately private.
  await new Promise((resolve) => setTimeout(resolve, 700 + 150));

  return announcer.announce.mock.calls.at(-1)?.[0] ?? "";
};

/** Politeness of the last announcement. */
const announcedAs = (): string | undefined =>
  announcer.announce.mock.calls.at(-1)?.[1];

const zoneOf = (fixture: ComponentFixture<unknown>): HTMLElement =>
  fixture.debugElement.query(By.css('[role="button"].tedi-file-dropzone__zone'))
    .nativeElement as HTMLElement;

// `lastModified` is pinned because it defaults to `Date.now()`, which would make
// two fabricated files differ by milliseconds — a real file picked twice carries
// the same mtime, which is what the duplicate check relies on.
const makeFile = (
  name: string,
  size = 100,
  type = "application/pdf",
  lastModified = 1_700_000_000_000,
): File => {
  const file = new File(["x"], name, { type, lastModified });
  Object.defineProperty(file, "size", { value: size });
  return file;
};

const fileInput = (fixture: ComponentFixture<unknown>): HTMLInputElement =>
  fixture.debugElement.query(By.css("input[type=file]")).nativeElement;

const selectFiles = (fixture: ComponentFixture<unknown>, files: File[]) => {
  const input = fileInput(fixture);
  Object.defineProperty(input, "files", { value: files, configurable: true });
  input.dispatchEvent(new Event("change"));
  fixture.detectChanges();
};

const dispatchDrag = (
  fixture: ComponentFixture<unknown>,
  type: string,
  files: File[] = [],
) => {
  const zone = fixture.debugElement.query(By.css(".tedi-file-dropzone__zone"))
    .nativeElement as HTMLElement;
  const event = new Event(type, { bubbles: true }) as Event & {
    dataTransfer: unknown;
  };
  event.dataTransfer = { files, types: ["Files"], dropEffect: "none" };
  zone.dispatchEvent(event);
  fixture.detectChanges();
  return zone;
};

const baseProviders = [
  { provide: ToastAnnouncerService, useValue: announcer },
  { provide: TediTranslationService, useClass: TranslationMock },
  { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
  { provide: BreakpointService, useValue: breakpointMock },
];

@Component({
  standalone: true,
  imports: [FileDropzoneComponent],
  template: `<tedi-file-dropzone
    inputId="described-by-dropzone"
    aria-describedby="described-by-dropzone external-help"
    [maxSize]="1024 ** 2"
  />`,
})
class DescribedByHostComponent {}

@Component({
  standalone: true,
  imports: [FileDropzoneComponent, LabelComponent],
  template: `
    <label tedi-label for="avaldus">Avalduse failid</label>
    <tedi-file-dropzone inputId="avaldus" />
  `,
})
class LabelledHostComponent {}

@Component({
  standalone: true,
  imports: [FileDropzoneComponent, LabelComponent],
  template: `
    <label tedi-label id="minu-silt" for="pre-id">Avalduse failid</label>
    <tedi-file-dropzone inputId="pre-id" />
  `,
})
class PreIdLabelledHostComponent {}

@Component({
  standalone: true,
  imports: [FileDropzoneComponent, LabelComponent],
  template: `
    <label tedi-label for="taotlus" [required]="true">Avalduse failid</label>
    <tedi-file-dropzone inputId="taotlus" [required]="true" />
  `,
})
class RequiredLabelHostComponent {}

@Component({
  standalone: true,
  imports: [FileDropzoneComponent, LabelComponent],
  template: `
    <label tedi-label for="markless">Avalduse failid</label>
    <tedi-file-dropzone inputId="markless" [required]="true" />
  `,
})
class RequiredWithoutAsteriskHostComponent {}

@Component({
  standalone: true,
  imports: [FileDropzoneComponent],
  template: `
    <label for="own-label">Avalduse failid *</label>
    <tedi-file-dropzone inputId="own-label" [required]="true" />
  `,
})
class RequiredOwnLabelHostComponent {}

describe("FileDropzoneComponent", () => {
  let fixture: ComponentFixture<FileDropzoneComponent>;
  let component: FileDropzoneComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FileDropzoneComponent],
      providers: baseProviders,
    });
    fixture = TestBed.createComponent(FileDropzoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const text = (selector: string) =>
    fixture.debugElement
      .query(By.css(selector))
      ?.nativeElement.textContent.trim();

  it("creates and shows the translated instructions", () => {
    expect(component).toBeTruthy();
    expect(text(".tedi-file-dropzone__instructions")).toBe(
      "file-dropzone.instructions",
    );
  });

  it("uses custom instructions when given", () => {
    fixture.componentRef.setInput("instructions", "Lohista failid siia");
    fixture.detectChanges();

    expect(text(".tedi-file-dropzone__instructions")).toBe(
      "Lohista failid siia",
    );
  });

  it("puts zoneClass on the drop zone alone, next to its own classes", () => {
    fixture.componentRef.setInput("zoneClass", "narrow");
    fixture.componentRef.setInput("error", "Viga");
    fixture.detectChanges();

    const zone = zoneOf(fixture);
    expect(zone.classList).toContain("narrow");
    expect(zone.classList).toContain("tedi-file-dropzone__zone");
    expect(zone.classList).toContain("tedi-file-dropzone__zone--invalid");
    expect(fixture.nativeElement.classList).not.toContain("narrow");
  });

  it("names the drop zone from its instructions", () => {
    const zone = zoneOf(fixture);
    const input = fileInput(fixture);

    expect(zone.textContent).toContain("file-dropzone.instructions");
    // Nothing names the field, so the zone is left to its own content.
    expect(zone.getAttribute("aria-labelledby")).toBeNull();
    expect(zone.getAttribute("tabindex")).toBe("0");
    // The input stays out of the tab order so that closing the file dialog
    // cannot hand focus back to it — the button is the control.
    expect(input.getAttribute("tabindex")).toBe("-1");
    expect(input.getAttribute("aria-hidden")).toBe("true");
  });

  it("opens the file picker from the drop zone", () => {
    const input = fileInput(fixture);
    const click = jest.spyOn(input, "click");

    // The input is display:none, so the zone has to forward the activation.
    zoneOf(fixture).click();
    expect(click).toHaveBeenCalledTimes(1);

    // A role="button" div has no native keyboard activation.
    for (const key of ["Enter", " "]) {
      zoneOf(fixture).dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
      );
    }

    expect(click).toHaveBeenCalledTimes(3);
  });

  it("stays inert while disabled", () => {
    fixture.componentRef.setInput("disabled", true);
    fixture.detectChanges();

    const input = fileInput(fixture);
    const click = jest.spyOn(input, "click");
    const zone = zoneOf(fixture);

    expect(zone.getAttribute("tabindex")).toBe("-1");
    expect(zone.getAttribute("aria-disabled")).toBe("true");

    zone.click();
    zone.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );

    expect(click).not.toHaveBeenCalled();
  });

  it("gives each instance its own generated id", () => {
    @Component({
      standalone: true,
      imports: [FileDropzoneComponent],
      template: `<tedi-file-dropzone [maxSize]="1" /><tedi-file-dropzone
          [maxSize]="1"
        />`,
    })
    class TwoDropzonesComponent {}

    const pair = TestBed.createComponent(TwoDropzonesComponent);
    pair.detectChanges();

    const [first, second] = pair.debugElement
      .queryAll(By.css("input[type=file]"))
      .map((el) => el.nativeElement as HTMLInputElement);
    const [firstZone, secondZone] = pair.debugElement
      .queryAll(By.css('[role="button"].tedi-file-dropzone__zone'))
      .map((el) => el.nativeElement as HTMLElement);

    expect(first.id).not.toBe(second.id);
    // The feedback ids are derived from it, so a collision would cross-wire
    // one dropzone's aria-describedby to the other's hint.
    expect(firstZone.getAttribute("aria-describedby")).not.toBe(
      secondZone.getAttribute("aria-describedby"),
    );
  });

  it("associates an external label through inputId", () => {
    fixture.componentRef.setInput("inputId", "attachments");
    fixture.detectChanges();

    expect(fileInput(fixture).id).toBe("attachments");
  });

  it("disables the input and marks the host", () => {
    fixture.componentRef.setInput("disabled", true);
    fixture.detectChanges();

    const input = fileInput(fixture);

    expect(input.disabled).toBe(true);
    expect(
      fixture.nativeElement.classList.contains("tedi-file-dropzone--disabled"),
    ).toBe(true);
  });

  it("forwards accept and multiple to the input", () => {
    fixture.componentRef.setInput("accept", ".pdf,.txt");
    fixture.componentRef.setInput("multiple", true);
    fixture.detectChanges();

    const input = fileInput(fixture);

    expect(input.getAttribute("accept")).toBe(".pdf,.txt");
    expect(input.multiple).toBe(true);
  });

  describe("selection", () => {
    it("adds a picked file and announces it", async () => {
      selectFiles(fixture, [makeFile("report.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "report.pdf",
      ]);
      expect(await announced()).toBe("file-upload.added:1");
    });

    it("clears the input value so the same file can be picked again", () => {
      const input = fileInput(fixture);
      const value = jest.spyOn(input, "value", "set");

      selectFiles(fixture, [makeFile("report.pdf")]);

      expect(value).toHaveBeenCalledWith("");
    });

    it("replaces the file when not multiple", () => {
      selectFiles(fixture, [makeFile("first.pdf")]);
      selectFiles(fixture, [makeFile("second.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "second.pdf",
      ]);
    });

    it("emits the file a single-file zone replaces, after the list change", () => {
      const removed: [string, string[]][] = [];
      component.fileRemove.subscribe((file) =>
        removed.push([
          file.name,
          component.files().map((current) => current.name),
        ]),
      );

      selectFiles(fixture, [makeFile("first.pdf")]);
      expect(removed).toEqual([]);

      selectFiles(fixture, [makeFile("second.pdf")]);

      expect(removed).toEqual([["first.pdf", ["second.pdf"]]]);
    });

    it("replaces the file of a single-file zone with the same file picked again under duplicates=replace", () => {
      fixture.componentRef.setInput("duplicates", "replace");
      fixture.detectChanges();
      const removed: FileDropzoneFile[] = [];
      component.fileRemove.subscribe((file) => removed.push(file));

      selectFiles(fixture, [makeFile("report.pdf")]);
      const [listed] = component.files();

      selectFiles(fixture, [makeFile("report.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "report.pdf",
      ]);
      expect(component.files()[0]).not.toBe(listed);
      expect(removed).toEqual([listed]);
    });

    it("emits nothing when the newcomer of a single-file zone is rejected", () => {
      const removed: string[] = [];
      component.fileRemove.subscribe((file) => removed.push(file.name));
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("first.pdf")]);
      selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

      expect(component.files().map((file) => file.name)).toEqual(["first.pdf"]);
      expect(removed).toEqual([]);
    });

    describe("keeping rejected files", () => {
      const summary = () =>
        text(
          "tedi-feedback-text.tedi-feedback-text--error:not(.tedi-attachment__feedback)",
        );
      beforeEach(() => {
        fixture.componentRef.setInput("accept", ".pdf");
        fixture.componentRef.setInput("keepRejectedFiles", true);
        fixture.detectChanges();
      });

      it("lists the file that passed and names the rejected one under the zone", async () => {
        selectFiles(fixture, [
          makeFile("notes.txt", 100, "text/plain"),
          makeFile("report.pdf"),
        ]);

        expect(component.files().map((file) => file.name)).toEqual([
          "report.pdf",
        ]);
        expect(summary()).toBe("file-upload.extension-rejected:'notes.txt',1");
        expect(await announced()).toBe(
          "file-upload.extension-rejected:'notes.txt',1. file-upload.added:1",
        );
      });

      it("keeps the valid file when a rejected one is picked after it", () => {
        selectFiles(fixture, [makeFile("report.pdf")]);
        const [held] = component.files();

        selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

        expect(component.files()).toEqual([held]);
        expect(summary()).toBe("file-upload.extension-rejected:'notes.txt',1");
      });

      it("keeps a preloaded file when a rejected one is picked", () => {
        fixture.componentRef.setInput("files", [
          { id: "1", name: "report.pdf" },
        ]);
        fixture.detectChanges();

        selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

        expect(component.files().map((file) => file.name)).toEqual([
          "report.pdf",
        ]);
        expect(summary()).toBe("file-upload.extension-rejected:'notes.txt',1");
      });

      it("replaces a preloaded file that carries an error, though it is not marked invalid", () => {
        fixture.componentRef.setInput("files", [
          { id: "1", name: "report.pdf", error: "Serveri viga" },
        ]);
        fixture.detectChanges();

        selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

        expect(component.files().map((file) => file.name)).toEqual([
          "notes.txt",
        ]);
      });

      it("lists the first of several rejected files and names the rest under the zone", () => {
        selectFiles(fixture, [
          makeFile("a.txt", 100, "text/plain"),
          makeFile("b.txt", 100, "text/plain"),
          makeFile("c.txt", 100, "text/plain"),
        ]);

        expect(component.files().map((file) => file.name)).toEqual(["a.txt"]);
        expect(summary()).toBe(
          "file-upload.extension-rejected:'b.txt', 'c.txt',2",
        );
      });

      it("lists a rejected file when the zone is empty or holds another rejected one", () => {
        selectFiles(fixture, [makeFile("a.txt", 100, "text/plain")]);

        expect(component.files().map((file) => file.name)).toEqual(["a.txt"]);
        expect(summary()).toBeUndefined();

        selectFiles(fixture, [makeFile("b.txt", 100, "text/plain")]);

        expect(component.files().map((file) => file.name)).toEqual(["b.txt"]);
        expect(summary()).toBeUndefined();
      });
    });

    it.each(["rename", "replace"] as const)(
      "keeps its own name for a repeat with duplicates=%s",
      (duplicates) => {
        fixture.componentRef.setInput("duplicates", duplicates);
        fixture.detectChanges();

        selectFiles(fixture, [makeFile("scan.pdf")]);
        selectFiles(fixture, [makeFile("scan.pdf", 900)]);

        expect(component.files().map((file) => [file.name, file.size])).toEqual(
          [["scan.pdf", 900]],
        );
      },
    );

    it.each(["skip", "rename"] as const)(
      "skips an identical repeat with duplicates=%s",
      async (duplicates) => {
        const removed: string[] = [];
        component.fileRemove.subscribe((file) => removed.push(file.name));
        fixture.componentRef.setInput("duplicates", duplicates);
        fixture.detectChanges();

        selectFiles(fixture, [makeFile("scan.pdf")]);
        const [held] = component.files();
        await announced();

        selectFiles(fixture, [makeFile("scan.pdf")]);

        expect(component.files()).toEqual([held]);
        expect(component.files()[0]).toBe(held);
        expect(removed).toEqual([]);
        expect(await announced()).toBe(
          "file-upload.duplicates-skipped:'scan.pdf',1",
        );
      },
    );

    it("says it kept one when a selection brings more than one", async () => {
      selectFiles(fixture, [makeFile("a.pdf"), makeFile("b.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual(["a.pdf"]);
      expect(await announced()).toBe("file-dropzone.single-file-kept:a.pdf");
    });

    it("renames before a configured double extension", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("accept", ".tar.gz");
      fixture.componentRef.setInput("duplicates", "rename");
      fixture.detectChanges();

      selectFiles(fixture, [
        makeFile("archive.tar.gz", 100, "application/gzip"),
      ]);
      selectFiles(fixture, [
        makeFile("archive.tar.gz", 100, "application/gzip"),
      ]);

      expect(component.files().map((file) => file.name)).toEqual([
        "archive.tar.gz",
        "archive (1).tar.gz",
      ]);
    });

    it("renames before the longest of the configured extensions a name ends in", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("accept", ".gz,.tar.gz");
      fixture.componentRef.setInput("duplicates", "rename");
      fixture.detectChanges();

      selectFiles(fixture, [
        makeFile("archive.tar.gz", 100, "application/gzip"),
      ]);
      selectFiles(fixture, [
        makeFile("archive.tar.gz", 100, "application/gzip"),
      ]);

      // `.gz` matches too, but would give "archive.tar (1).gz".
      expect(component.files().map((file) => file.name)).toEqual([
        "archive.tar.gz",
        "archive (1).tar.gz",
      ]);
    });

    it("keeps a `$` in the name when rebuilding the folder path of a renamed file", () => {
      fixture.componentRef.setInput("uploadFolder", true);
      fixture.componentRef.setInput("duplicates", "rename");
      fixture.detectChanges();

      const inFolder = (folder: string) => {
        const file = makeFile("cost$&.pdf");
        Object.defineProperty(file, "webkitRelativePath", {
          value: `${folder}/cost$&.pdf`,
        });
        return file;
      };

      selectFiles(fixture, [inFolder("a"), inFolder("b")]);

      expect(
        component
          .files()
          .map((file) => [file.name, file.webkitRelativePath ?? ""]),
      ).toEqual([
        ["cost$&.pdf", "a/cost$&.pdf"],
        ["cost$& (1).pdf", "b/cost$& (1).pdf"],
      ]);
    });

    it("keeps the folder path when renaming a duplicate", () => {
      fixture.componentRef.setInput("uploadFolder", true);
      fixture.componentRef.setInput("duplicates", "rename");
      fixture.detectChanges();

      const inFolder = (folder: string) => {
        const file = makeFile("report.pdf");
        Object.defineProperty(file, "webkitRelativePath", {
          value: `${folder}/report.pdf`,
        });
        return file;
      };

      selectFiles(fixture, [inFolder("a"), inFolder("b")]);

      expect(
        component
          .files()
          .map((file) => [file.name, file.webkitRelativePath ?? ""]),
      ).toEqual([
        ["report.pdf", "a/report.pdf"],
        ["report (1).pdf", "b/report (1).pdf"],
      ]);
    });

    it("keeps two same-named files from different folders", async () => {
      fixture.componentRef.setInput("uploadFolder", true);
      fixture.detectChanges();

      const inFolder = (folder: string) => {
        const file = makeFile("photo.jpg", 100, "image/jpeg");
        Object.defineProperty(file, "webkitRelativePath", {
          value: `${folder}/photo.jpg`,
        });
        return file;
      };

      selectFiles(fixture, [inFolder("jaanuar"), inFolder("veebruar")]);

      expect(component.files().length).toBe(2);
      expect(await announced()).toBe("file-upload.added:2");
    });

    it("announces a skip alongside what was added", async () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf")]);
      await announced();
      selectFiles(fixture, [makeFile("report.pdf"), makeFile("other.pdf")]);

      // Announced together: separate calls would overwrite each other and only
      // the last would ever be read.
      expect(await announced()).toBe(
        "file-upload.duplicates-skipped:'report.pdf',1. file-upload.added:1",
      );
    });

    it("announces a rejection, a skip and an addition from one selection", async () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf")]);
      await announced();
      selectFiles(fixture, [
        makeFile("report.pdf"),
        makeFile("notes.txt", 100, "text/plain"),
        makeFile("other.pdf"),
      ]);

      expect(await announced()).toBe(
        "file-upload.extension-rejected:'notes.txt',1. " +
          "file-upload.duplicates-skipped:'report.pdf',1. file-upload.added:1",
      );
    });

    it("waits out the file dialog before announcing", () => {
      jest.useFakeTimers();

      try {
        selectFiles(fixture, [makeFile("report.pdf")]);

        jest.advanceTimersByTime(699);
        expect(announcer.announce).not.toHaveBeenCalled();

        jest.advanceTimersByTime(1);
        expect(announcer.announce).toHaveBeenCalledTimes(1);
      } finally {
        jest.useRealTimers();
      }
    });

    it("announces additions politely, after the delay", async () => {
      selectFiles(fixture, [makeFile("report.pdf")]);

      expect(announcer.announce).not.toHaveBeenCalled();
      expect(await announced()).toBe("file-upload.added:1");
      expect(announcedAs()).toBe("polite");
    });

    it("skips a file that is already listed", async () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf")]);
      await announced();
      selectFiles(fixture, [makeFile("report.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "report.pdf",
      ]);
      expect(await announced()).toBe(
        "file-upload.duplicates-skipped:'report.pdf',1",
      );
    });

    it("asks the picker for a folder with uploadFolder", () => {
      expect(fileInput(fixture).hasAttribute("webkitdirectory")).toBe(false);

      fixture.componentRef.setInput("uploadFolder", true);
      fixture.detectChanges();

      expect(fileInput(fixture).hasAttribute("webkitdirectory")).toBe(true);
    });

    it("renames a repeat instead of skipping it with duplicates=rename", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("duplicates", "rename");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf")]);
      selectFiles(fixture, [makeFile("report.pdf")]);
      selectFiles(fixture, [makeFile("report.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "report.pdf",
        "report (1).pdf",
        "report (2).pdf",
      ]);
    });

    it("renames on the last dot, leaving the extension intact", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("duplicates", "rename");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("aruanne.2025.pdf")]);
      selectFiles(fixture, [makeFile("aruanne.2025.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "aruanne.2025.pdf",
        "aruanne.2025 (1).pdf",
      ]);
    });

    it("swaps the listed file with duplicates=replace", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("duplicates", "replace");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf", 100), makeFile("muu.pdf")]);
      selectFiles(fixture, [makeFile("report.pdf", 900)]);

      expect(component.files().map((file) => [file.name, file.size])).toEqual([
        ["muu.pdf", 100],
        ["report.pdf", 900],
      ]);
    });

    it("emits the file duplicates=replace swaps out, but not when the newcomer is rejected", () => {
      const removed: [string, number][] = [];
      component.fileRemove.subscribe((file) =>
        removed.push([file.name, file.size ?? 0]),
      );
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("duplicates", "replace");
      fixture.componentRef.setInput("maxSize", 500);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf", 100), makeFile("muu.pdf")]);
      selectFiles(fixture, [makeFile("report.pdf", 900)]);
      expect(removed).toEqual([]);

      selectFiles(fixture, [makeFile("report.pdf", 200)]);

      expect(removed).toEqual([["report.pdf", 100]]);
      expect(component.files().map((file) => [file.name, file.size])).toEqual([
        ["muu.pdf", 100],
        ["report.pdf", 200],
      ]);
    });

    it("keeps the listed file when a kept rejection shares its name", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("duplicates", "replace");
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.componentRef.setInput("maxSize", 500);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf", 100)]);
      selectFiles(fixture, [makeFile("report.pdf", 900)]);

      expect(
        component.files().map((file) => [file.name, file.size, file.isValid]),
      ).toEqual([
        ["report.pdf", 100, true],
        ["report.pdf", 900, false],
      ]);
    });

    it("renames a different file that shares a listed name", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("duplicates", "rename");
      fixture.detectChanges();

      // `skip` would keep both under one name, matching on size and mtime too.
      // `rename` goes by the name alone, because that is the collision the
      // user sees in the list.
      selectFiles(fixture, [makeFile("IMG_0001.jpg", 100)]);
      selectFiles(fixture, [makeFile("IMG_0001.jpg", 900)]);

      expect(component.files().map((file) => file.name)).toEqual([
        "IMG_0001.jpg",
        "IMG_0001 (1).jpg",
      ]);
    });

    describe("renaming and rejected files", () => {
      beforeEach(() => {
        fixture.componentRef.setInput("multiple", true);
        fixture.componentRef.setInput("duplicates", "rename");
        fixture.componentRef.setInput("maxSize", 500);
        fixture.detectChanges();

        selectFiles(fixture, [makeFile("scan.pdf", 100)]);
      });

      it("reports a discarded repeat under the name the user picked, and spends no counter on it", () => {
        selectFiles(fixture, [
          makeFile("scan.pdf", 900),
          makeFile("scan.pdf", 200),
        ]);

        expect(component.files().map((file) => file.name)).toEqual([
          "scan.pdf",
          "scan (1).pdf",
        ]);
        expect(
          text(
            "tedi-feedback-text.tedi-feedback-text--error:not(.tedi-attachment__feedback)",
          ),
        ).toBe("file-upload.size-rejected:'scan.pdf',1");
      });

      it("reports a kept rejected repeat under its new name", async () => {
        fixture.componentRef.setInput("keepRejectedFiles", true);
        fixture.detectChanges();

        // The first file was selected in the setup; let that announcement pass.
        await announced();
        selectFiles(fixture, [makeFile("scan.pdf", 900)]);

        expect(
          component.files().map((file) => [file.name, file.isValid]),
        ).toEqual([
          ["scan.pdf", true],
          ["scan (1).pdf", false],
        ]);
        expect(await announced()).toBe(
          "file-upload.size-rejected:'scan (1).pdf',1",
        );
      });

      it("runs the validator on the name the user picked, not the renamed one", () => {
        fixture.componentRef.setInput("validator", (file: File) =>
          file.name.includes(" ") ? "Failinimes ei tohi olla tühikuid" : null,
        );
        fixture.detectChanges();

        selectFiles(fixture, [makeFile("scan.pdf", 200)]);

        expect(
          component.files().map((file) => [file.name, file.isValid]),
        ).toEqual([
          ["scan.pdf", true],
          ["scan (1).pdf", true],
        ]);
      });
    });

    it("keeps the listed file when the replacement is rejected", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("duplicates", "replace");
      fixture.componentRef.setInput("maxSize", 500);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf", 100)]);
      selectFiles(fixture, [makeFile("report.pdf", 900)]);

      expect(component.files().map((file) => [file.name, file.size])).toEqual([
        ["report.pdf", 100],
      ]);
    });

    it("keeps a same-named file that differs in size", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("IMG_0001.jpg", 100)]);
      selectFiles(fixture, [makeFile("IMG_0001.jpg", 250)]);

      expect(component.files().map((file) => file.size)).toEqual([100, 250]);
    });

    it("adds the new files and skips only the repeats in one selection", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("first.pdf")]);
      selectFiles(fixture, [makeFile("first.pdf"), makeFile("second.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "first.pdf",
        "second.pdf",
      ]);
    });

    it("appends files when multiple", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("first.pdf")]);
      selectFiles(fixture, [makeFile("second.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "first.pdf",
        "second.pdf",
      ]);
    });
  });

  describe("validation", () => {
    it("rejects a file with a disallowed extension", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

      expect(component.files()).toEqual([]);
      expect(text("tedi-feedback-text.tedi-feedback-text--error")).toContain(
        "file-upload.extension-rejected",
      );
    });

    it("keeps a whole folder when multiple is left unset", async () => {
      fixture.componentRef.setInput("uploadFolder", true);
      fixture.detectChanges();

      expect(fileInput(fixture).multiple).toBe(true);

      selectFiles(fixture, [makeFile("a.pdf"), makeFile("b.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "a.pdf",
        "b.pdf",
      ]);
      expect(await announced()).toBe("file-upload.added:2");
    });

    it("keeps one from a folder when multiple is set false", async () => {
      fixture.componentRef.setInput("uploadFolder", true);
      fixture.componentRef.setInput("multiple", false);
      fixture.detectChanges();

      expect(fileInput(fixture).multiple).toBe(false);

      selectFiles(fixture, [makeFile("a.pdf"), makeFile("b.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual(["a.pdf"]);
      expect(await announced()).toBe("file-dropzone.single-file-kept:a.pdf");
    });

    it("treats a maxSize of zero as a limit, not as unlimited", () => {
      fixture.componentRef.setInput("maxSize", 0);
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      expect(text("tedi-feedback-text")).toContain("file-upload.max-size");

      selectFiles(fixture, [makeFile("report.pdf", 100)]);

      expect(component.files()).toEqual([]);
    });

    it("hides a success message while the zone is marked invalid", () => {
      fixture.componentRef.setInput("success", "Kõik korras");
      fixture.detectChanges();

      expect(text("tedi-feedback-text.tedi-feedback-text--valid")).toBe(
        "Kõik korras",
      );

      fixture.componentRef.setInput("invalid", true);
      fixture.detectChanges();

      expect(
        text("tedi-feedback-text.tedi-feedback-text--valid"),
      ).toBeUndefined();
    });

    it("accepts a double extension, which the browser's own picker offers", () => {
      fixture.componentRef.setInput("accept", ".tar.gz");
      fixture.detectChanges();

      selectFiles(fixture, [
        makeFile("archive.tar.gz", 100, "application/gzip"),
      ]);

      expect(component.files().map((file) => file.name)).toEqual([
        "archive.tar.gz",
      ]);
    });

    it("does not let a suffix match across the dot", () => {
      fixture.componentRef.setInput("accept", ".js");
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("bundle.mjs", 100, "text/javascript")]);

      expect(component.files()).toEqual([]);
    });

    it("accepts a wildcard MIME group", () => {
      fixture.componentRef.setInput("accept", "image/*");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("photo.png", 100, "image/png")]);

      expect(component.files().map((file) => file.name)).toEqual(["photo.png"]);
    });

    it("accepts an exact MIME type", () => {
      fixture.componentRef.setInput("accept", "application/pdf");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("report.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "report.pdf",
      ]);
    });

    it("rejects a file over maxSize", () => {
      fixture.componentRef.setInput("maxSize", 1024 ** 2);
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("big.pdf", 2 * 1024 ** 2)]);

      expect(component.files()).toEqual([]);
      expect(text("tedi-feedback-text.tedi-feedback-text--error")).toContain(
        "file-upload.size-rejected",
      );
    });

    it("keeps rejected files marked invalid with keepRejectedFiles", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.detectChanges();

      selectFiles(fixture, [
        makeFile("ok.pdf"),
        makeFile("bad.txt", 100, "text/plain"),
      ]);

      expect(component.files().map((file) => file.isValid)).toEqual([
        true,
        false,
      ]);
      expect(
        fixture.debugElement.queryAll(By.css(".tedi-attachment--error")).length,
      ).toBe(1);
    });

    it("lists rejected files first with keepRejectedFiles", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.detectChanges();

      selectFiles(fixture, [
        makeFile("first.pdf"),
        makeFile("bad.txt", 100, "text/plain"),
        makeFile("second.pdf"),
      ]);

      // The value keeps the order they were picked in; only the list reorders.
      expect(component.files().map((file) => file.name)).toEqual([
        "first.pdf",
        "bad.txt",
        "second.pdf",
      ]);
      expect(
        fixture.debugElement
          .queryAll(By.css(".tedi-attachment__title"))
          .map((el) => el.nativeElement.textContent.trim()),
      ).toEqual(["bad.txt", "first.pdf", "second.pdf"]);
    });

    it("lists a rejected file first even without keepRejectedFiles", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("files", [
        { id: "1", name: "ok.pdf" },
        { id: "2", name: "bad.png", isValid: false, error: "Vale laiend" },
      ]);
      fixture.detectChanges();

      expect(
        fixture.debugElement
          .queryAll(By.css(".tedi-attachment__title"))
          .map((el) => el.nativeElement.textContent.trim()),
      ).toEqual(["bad.png", "ok.pdf"]);
    });

    it("offers a rejected file a dismiss icon rather than a bin", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.detectChanges();

      selectFiles(fixture, [
        makeFile("ok.pdf"),
        makeFile("bad.txt", 100, "text/plain"),
      ]);

      expect(
        fixture.debugElement
          .queryAll(By.css(".tedi-attachment__actions tedi-icon"))
          .map((el) => el.nativeElement.textContent.trim()),
      ).toEqual(["close", "delete"]);
    });

    it("gives each individually rejected file its own message", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("maxSize", 1024 ** 2);
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.detectChanges();

      selectFiles(fixture, [
        makeFile("bad.txt", 100, "text/plain"),
        makeFile("big.pdf", 2 * 1024 ** 2),
      ]);

      expect(component.files().map((file) => file.error)).toEqual([
        "file-dropzone.file-rejected-extension",
        "file-dropzone.file-rejected-size",
      ]);
      expect(
        fixture.debugElement
          .queryAll(By.css(".tedi-attachment__feedback"))
          .map((el) => el.nativeElement.textContent.trim()),
      ).toEqual([
        "file-dropzone.file-rejected-extension",
        "file-dropzone.file-rejected-size",
      ]);
    });

    it("summarises rejections under the dropzone without keepRejectedFiles", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [
        makeFile("ok.pdf"),
        makeFile("bad.txt", 100, "text/plain"),
      ]);

      expect(component.files().map((file) => file.name)).toEqual(["ok.pdf"]);
      expect(
        text(
          "tedi-feedback-text.tedi-feedback-text--error:not(.tedi-attachment__feedback)",
        ),
      ).toContain("file-upload.extension-rejected");
    });

    it("clears the summary on the next selection with no rejections", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      const summary = () =>
        text(
          "tedi-feedback-text.tedi-feedback-text--error:not(.tedi-attachment__feedback)",
        );

      selectFiles(fixture, [makeFile("bad.txt", 100, "text/plain")]);
      expect(summary()).toContain("file-upload.extension-rejected");

      selectFiles(fixture, [makeFile("ok.pdf")]);
      expect(summary()).toBeUndefined();
    });

    it("drops the aggregate error when files carry their own", async () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("bad.txt", 100, "text/plain")]);

      expect(
        fixture.debugElement.query(
          By.css(
            "tedi-feedback-text.tedi-feedback-text--error:not(.tedi-attachment__feedback)",
          ),
        ),
      ).toBeNull();
      expect(await announced()).toBe(
        "file-upload.extension-rejected:'bad.txt',1",
      );
    });

    it("renders a consumer-supplied error on a preloaded file", () => {
      fixture.componentRef.setInput("files", [
        { id: "1", name: "scan.png", isValid: false, error: "Vale formaat" },
      ]);
      fixture.detectChanges();

      expect(text(".tedi-attachment__feedback")).toBe("Vale formaat");
    });

    const noSpaces = (file: File) =>
      file.name.includes(" ") ? "Failinimes ei tohi olla tühikuid." : null;

    it("rejects a file through a validator of the consumer's own", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.componentRef.setInput("validator", noSpaces);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("my scan.pdf")]);

      expect(component.files()[0].isValid).toBe(false);
      expect(component.files()[0].error).toBe(
        "Failinimes ei tohi olla tühikuid.",
      );
    });

    it("clears the summary once the last file is removed", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("ok.pdf")]);
      selectFiles(fixture, [makeFile("bad.txt", 100, "text/plain")]);
      expect(text("tedi-feedback-text")).toContain("extension-rejected");

      (
        fixture.debugElement.query(By.css(".tedi-attachment__actions button"))
          .nativeElement as HTMLButtonElement
      ).click();
      fixture.detectChanges();

      expect(component.files()).toEqual([]);
      expect(text("tedi-feedback-text")).not.toContain("extension-rejected");
    });

    it("keeps the summary while other files are still listed", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("a.pdf"), makeFile("b.pdf")]);
      selectFiles(fixture, [makeFile("bad.txt", 100, "text/plain")]);

      (
        fixture.debugElement.query(By.css(".tedi-attachment__actions button"))
          .nativeElement as HTMLButtonElement
      ).click();
      fixture.detectChanges();

      expect(component.files().length).toBe(1);
      expect(text("tedi-feedback-text")).toContain("extension-rejected");
    });

    it("names every file a custom rule rejected in one message", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("validator", noSpaces);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("my scan.pdf"), makeFile("a b.pdf")]);

      expect(text("tedi-feedback-text")).toContain(
        "Failinimes ei tohi olla tühikuid: 'my scan.pdf', 'a b.pdf'",
      );
    });

    it("runs the validator on a file the restrictions already reject", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("validator", noSpaces);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("bad name.txt", 100, "text/plain")]);

      expect(text("tedi-feedback-text")).toBe(
        "file-upload.extension-rejected:'bad name.txt',1. " +
          "Failinimes ei tohi olla tühikuid: 'bad name.txt'",
      );
    });

    it("gives a kept file every reason it was rejected for", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.componentRef.setInput("validator", noSpaces);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("bad name.txt", 100, "text/plain")]);

      expect(component.files()[0].error).toBe(
        "file-dropzone.file-rejected-extension. Failinimes ei tohi olla tühikuid.",
      );
    });

    it("accepts a file its validator returns nothing for", () => {
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("validator", noSpaces);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("korras.pdf")]);

      expect(component.files()[0].isValid).toBe(true);
      expect(component.files()[0].error).toBeUndefined();
    });

    it("reports every restriction a file breaks, not just the first", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("maxSize", 50);
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("notes.txt", 5000, "text/plain")]);

      expect(component.files()[0].error).toBe(
        "file-dropzone.file-rejected-extension. file-dropzone.file-rejected-size",
      );
    });

    it("names a file breaking both restrictions under each reason", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("maxSize", 50);
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("notes.txt", 5000, "text/plain")]);

      expect(text("tedi-feedback-text")).toBe(
        "file-upload.extension-rejected:'notes.txt',1. " +
          "file-upload.size-rejected:'notes.txt',1",
      );
    });

    it("lists a rejected file so the user can see and remove it", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

      expect(text(".tedi-attachment__title")).toBe("notes.txt");
      expect(
        fixture.debugElement.queryAll(By.css(".tedi-attachment--error")).length,
      ).toBe(1);

      (
        fixture.debugElement.query(By.css(".tedi-attachment__actions button"))
          .nativeElement as HTMLButtonElement
      ).click();
      fixture.detectChanges();

      expect(component.files()).toEqual([]);
    });

    it("leaves the border alone when rejected files carry their own reason", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("multiple", true);
      fixture.componentRef.setInput("keepRejectedFiles", true);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("bad.txt", 100, "text/plain")]);

      expect(component.files().map((file) => file.error)).toEqual([
        "file-dropzone.file-rejected-extension",
      ]);
      expect(
        fixture.debugElement.query(By.css(".tedi-file-dropzone__zone"))
          .nativeElement.classList,
      ).not.toContain("tedi-file-dropzone__zone--invalid");
    });

    it("marks the zone invalid while an error is shown", () => {
      fixture.componentRef.setInput("maxSize", 1024 ** 2);
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("big.pdf", 2 * 1024 ** 2)]);

      expect(
        fixture.debugElement.query(By.css(".tedi-file-dropzone__zone"))
          .nativeElement.classList,
      ).toContain("tedi-file-dropzone__zone--invalid");
    });
  });

  describe("feedback", () => {
    it("shows the restrictions hint and the rejection error at the same time", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("maxSize", 1024 ** 2);
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

      const messages = fixture.debugElement.queryAll(
        By.css("tedi-feedback-text"),
      );
      expect(messages.length).toBe(2);
      expect(messages[0].nativeElement.textContent).toContain(
        "file-upload.extension-rejected",
      );
      expect(messages[1].nativeElement.textContent).toContain(
        "file-upload.accept",
      );
    });

    it("renders the size limit in the unit that reads best", () => {
      fixture.componentRef.setInput("maxSize", 500 * 1024);
      fixture.detectChanges();

      expect(text("tedi-feedback-text")).toContain("500 kB");

      fixture.componentRef.setInput("maxSize", 10 * 1024 ** 2);
      fixture.detectChanges();

      expect(text("tedi-feedback-text")).toContain("10 MB");
    });

    it("keeps errors when showRestrictions is off", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("showRestrictions", false);
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

      const messages = fixture.debugElement.queryAll(
        By.css("tedi-feedback-text"),
      );
      expect(messages.length).toBe(1);
      expect(messages[0].nativeElement.textContent).toContain(
        "file-upload.extension-rejected",
      );
    });

    it("describes the zone by the error and then the hint", () => {
      fixture.componentRef.setInput("maxSize", 1024 ** 2);
      fixture.componentRef.setInput("error", "Üleslaadimine ebaõnnestus");
      fixture.detectChanges();

      const id = fileInput(fixture).id;

      expect(zoneOf(fixture).getAttribute("aria-describedby")).toBe(
        `${id}-error ${id}-hint`,
      );
    });

    it("appends the consumer's hint to the restrictions in one hint", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("hint", "Lisa allkirjastatud koopia.");
      fixture.detectChanges();

      const messages = fixture.debugElement.queryAll(
        By.css("tedi-feedback-text"),
      );
      expect(messages.length).toBe(1);
      expect(messages[0].nativeElement.textContent.trim()).toBe(
        "file-upload.accept .pdf. Lisa allkirjastatud koopia.",
      );
    });

    it("keeps the consumer's hint when showRestrictions is off", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("showRestrictions", false);
      fixture.componentRef.setInput("hint", "Lisa allkirjastatud koopia.");
      fixture.detectChanges();

      expect(text("tedi-feedback-text")).toBe("Lisa allkirjastatud koopia.");
    });

    it("joins the consumer's error to its own rejection in one error", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.componentRef.setInput("error", "Üleslaadimine ebaõnnestus");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);

      const errors = fixture.debugElement.queryAll(
        By.css("tedi-feedback-text.tedi-feedback-text--error"),
      );
      expect(errors.length).toBe(1);
      expect(errors[0].nativeElement.textContent.trim()).toBe(
        "file-upload.extension-rejected:'notes.txt',1. Üleslaadimine ebaõnnestus",
      );
    });

    it("shows success in the error's place and paints the zone valid", () => {
      fixture.componentRef.setInput("success", "Fail on üles laaditud");
      fixture.detectChanges();

      const id = fileInput(fixture).id;

      expect(text("tedi-feedback-text.tedi-feedback-text--valid")).toBe(
        "Fail on üles laaditud",
      );
      expect(zoneOf(fixture).classList).toContain(
        "tedi-file-dropzone__zone--valid",
      );
      expect(zoneOf(fixture).getAttribute("aria-describedby")).toBe(
        `${id}-success`,
      );
    });

    it("hides success while there is an error", () => {
      fixture.componentRef.setInput("success", "Fail on üles laaditud");
      fixture.componentRef.setInput("error", "Üleslaadimine ebaõnnestus");
      fixture.detectChanges();

      expect(
        fixture.debugElement.query(
          By.css("tedi-feedback-text.tedi-feedback-text--valid"),
        ),
      ).toBeNull();
      expect(zoneOf(fixture).classList).not.toContain(
        "tedi-file-dropzone__zone--valid",
      );
    });

    it("names the zone by the field label and its instructions", () => {
      const host = TestBed.createComponent(LabelledHostComponent);
      host.detectChanges();
      // The label is found after the first render, so the binding it feeds
      // lands on the next pass.
      host.detectChanges();

      const label = host.debugElement.query(By.css("label")).nativeElement;

      // The label gets an id so the zone can point at it. A `for` alone could
      // not name the zone: it is a button, and the input it names is hidden.
      expect(label.id).toBe("avaldus-label");
      expect(zoneOf(host).getAttribute("aria-labelledby")).toBe(
        "avaldus-label avaldus-instructions",
      );
    });

    it("keeps a label's own id when it has one", () => {
      const host = TestBed.createComponent(PreIdLabelledHostComponent);
      host.detectChanges();
      host.detectChanges();

      expect(zoneOf(host).getAttribute("aria-labelledby")).toBe(
        "minu-silt pre-id-instructions",
      );
    });

    it("names the zone as required when the field is", () => {
      const host = TestBed.createComponent(RequiredLabelHostComponent);
      host.detectChanges();
      host.detectChanges();

      // The zone is a button, which ARIA gives no `aria-required`, and the file
      // input behind it is hidden from assistive technology — so the word joins
      // the accessible name instead. The label's asterisk is `aria-hidden`.
      expect(zoneOf(host).getAttribute("aria-labelledby")).toBe(
        "taotlus-label taotlus-instructions taotlus-required",
      );
      expect(
        host.debugElement.query(By.css("#taotlus-required")).nativeElement
          .textContent,
      ).toBe("file-dropzone.required");
    });

    it("leaves the name alone when the field is not required", () => {
      const host = TestBed.createComponent(LabelledHostComponent);
      host.detectChanges();
      host.detectChanges();

      expect(zoneOf(host).getAttribute("aria-labelledby")).toBe(
        "avaldus-label avaldus-instructions",
      );
      expect(host.debugElement.query(By.css(".sr-only"))).toBeNull();
    });

    describe("an upload the consumer reports back", () => {
      const setFiles = (files: FileDropzoneFile[]) => {
        fixture.componentRef.setInput("files", files);
        fixture.detectChanges();
      };

      beforeEach(() => {
        fixture.componentRef.setInput("multiple", true);
        setFiles([{ id: "1", name: "a.pdf", isLoading: true }]);
        announcer.announce.mockClear();
      });

      it("announces a finished upload politely", () => {
        setFiles([{ id: "1", name: "a.pdf", isLoading: false }]);

        expect(announcer.announce).toHaveBeenCalledTimes(1);
        expect(announcer.announce).toHaveBeenCalledWith(
          "file-upload.uploaded:'a.pdf',1",
          "polite",
        );
      });

      it("announces a failed upload with the file's own reason", () => {
        setFiles([
          {
            id: "1",
            name: "a.pdf",
            isValid: false,
            error: "Viirus tuvastatud",
          },
        ]);

        expect(announcer.announce).toHaveBeenCalledWith(
          "file-upload.upload-failed:'a.pdf'. Viirus tuvastatud",
          "polite",
        );
      });

      it("says nothing about a file the user just added", async () => {
        selectFiles(fixture, [makeFile("b.pdf")]);

        expect(await announced()).toBe("file-upload.added:1");
        expect(announcer.announce).toHaveBeenCalledTimes(1);
      });

      it("reads a pending selection result and an upload result together", async () => {
        fixture.componentRef.setInput("accept", ".pdf");
        fixture.detectChanges();
        selectFiles(fixture, [
          makeFile("notes.txt", 100, "text/plain"),
          makeFile("b.pdf"),
        ]);
        const [, added] = component.files();

        setFiles([{ id: "1", name: "a.pdf", isLoading: false }, added]);

        expect(announcer.announce).not.toHaveBeenCalled();
        // The rejection is still heard: an upload result does not replace it.
        expect(await announced()).toBe(
          "file-upload.extension-rejected:'notes.txt',1. file-upload.added:1. file-upload.uploaded:'a.pdf',1",
        );
        expect(announcer.announce).toHaveBeenCalledTimes(1);
      });

      it("keeps a queued upload result when another selection follows", async () => {
        selectFiles(fixture, [makeFile("b.pdf")]);
        const [, added] = component.files();

        setFiles([{ id: "1", name: "a.pdf", isLoading: false }, added]);
        selectFiles(fixture, [makeFile("c.pdf"), makeFile("d.pdf")]);

        // Read together, in the order they happened.
        expect(await announced()).toBe(
          "file-upload.added:1. file-upload.uploaded:'a.pdf',1. file-upload.added:2",
        );
        expect(announcer.announce).toHaveBeenCalledTimes(1);
      });

      it("reads a queued upload result once", async () => {
        selectFiles(fixture, [makeFile("b.pdf")]);
        const [, added] = component.files();

        setFiles([{ id: "1", name: "a.pdf", isLoading: false }, added]);
        await announced();
        (
          fixture.debugElement.queryAll(
            By.css(".tedi-attachment__actions button"),
          )[1].nativeElement as HTMLButtonElement
        ).click();
        await announced();

        expect(announcer.announce).toHaveBeenLastCalledWith(
          "file-upload.removed:b.pdf",
          "polite",
        );
      });

      it("keeps a queued upload result when a file is removed meanwhile", async () => {
        selectFiles(fixture, [makeFile("b.pdf")]);
        const [, added] = component.files();

        setFiles([{ id: "1", name: "a.pdf", isLoading: false }, added]);
        (
          fixture.debugElement.queryAll(
            By.css(".tedi-attachment__actions button"),
          )[1].nativeElement as HTMLButtonElement
        ).click();
        await announced();

        expect(announcer.announce).toHaveBeenCalledTimes(1);
        expect(announcer.announce).toHaveBeenCalledWith(
          "file-upload.added:1. file-upload.uploaded:'a.pdf',1. file-upload.removed:b.pdf",
          "polite",
        );
      });

      it("shows a file that carries only an error as rejected", () => {
        setFiles([{ id: "1", name: "a.pdf", error: "Serveri viga" }]);

        expect(
          fixture.debugElement
            .query(By.css(".tedi-attachment__actions tedi-icon"))
            .nativeElement.textContent.trim(),
        ).toBe("close");
        expect(announcer.announce).toHaveBeenCalledWith(
          "file-upload.upload-failed:'a.pdf'. Serveri viga",
          "polite",
        );
      });
    });

    describe("a required dropzone and the asterisk", () => {
      let warn: jest.SpyInstance;

      beforeEach(() => {
        warn = jest.spyOn(console, "warn").mockImplementation(() => undefined);
      });

      afterEach(() => warn.mockRestore());

      const rendered = <T>(host: ComponentFixture<T>) => {
        host.detectChanges();
        host.detectChanges();
        return host;
      };

      it("warns once when there is no label", () => {
        fixture.componentRef.setInput("required", true);
        fixture.detectChanges();
        // A new id makes the dropzone look for its label again.
        fixture.componentRef.setInput("inputId", "teine");
        fixture.detectChanges();

        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledWith(
          expect.stringContaining("`required` needs a visible `tedi-label`"),
        );
      });

      it("warns when the tedi-label is not marked required", () => {
        rendered(TestBed.createComponent(RequiredWithoutAsteriskHostComponent));

        expect(warn).toHaveBeenCalledTimes(1);
      });

      it("does not warn when the label carries the asterisk", () => {
        rendered(TestBed.createComponent(RequiredLabelHostComponent));

        expect(warn).not.toHaveBeenCalled();
      });

      it("leaves a label of the consumer's own alone", () => {
        rendered(TestBed.createComponent(RequiredOwnLabelHostComponent));

        expect(warn).not.toHaveBeenCalled();
      });

      it("does not warn for an optional dropzone without a label", () => {
        fixture.detectChanges();

        expect(warn).not.toHaveBeenCalled();
      });
    });

    it("merges a consumer's own aria-describedby with its own ids", () => {
      const host = TestBed.createComponent(DescribedByHostComponent);
      host.detectChanges();

      const id = fileInput(host).id;

      expect(zoneOf(host).getAttribute("aria-describedby")).toBe(
        `described-by-dropzone external-help ${id}-hint`,
      );
    });

    it("marks the zone invalid from the consumer's error", () => {
      fixture.componentRef.setInput("error", "Üleslaadimine ebaõnnestus");
      fixture.detectChanges();

      expect(
        fixture.debugElement.query(By.css(".tedi-file-dropzone__zone"))
          .nativeElement.classList,
      ).toContain("tedi-file-dropzone__zone--invalid");
    });
  });

  describe("drag and drop", () => {
    it("marks the zone while a file is dragged over it", () => {
      const zone = dispatchDrag(fixture, "dragenter");
      expect(zone.classList).toContain("tedi-file-dropzone__zone--drop-over");

      dispatchDrag(fixture, "dragleave");
      expect(zone.classList).not.toContain(
        "tedi-file-dropzone__zone--drop-over",
      );
    });

    it("adds dropped files and clears the drop state", () => {
      dispatchDrag(fixture, "dragenter");
      const zone = dispatchDrag(fixture, "drop", [makeFile("dropped.pdf")]);

      expect(component.files().map((file) => file.name)).toEqual([
        "dropped.pdf",
      ]);
      expect(zone.classList).not.toContain(
        "tedi-file-dropzone__zone--drop-over",
      );
    });

    it("validates dropped files, which bypass the accept attribute", () => {
      fixture.componentRef.setInput("accept", ".pdf");
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      dispatchDrag(fixture, "drop", [makeFile("bad.txt", 100, "text/plain")]);

      expect(component.files()).toEqual([]);
    });

    it("accepts the drag as a copy so the browser does not open the file", () => {
      const zone = fixture.debugElement.query(
        By.css(".tedi-file-dropzone__zone"),
      ).nativeElement as HTMLElement;
      const event = new Event("dragover", {
        bubbles: true,
        cancelable: true,
      }) as Event & {
        dataTransfer: { types: string[]; dropEffect: string };
      };
      event.dataTransfer = { types: ["Files"], dropEffect: "none" };
      zone.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
      expect(event.dataTransfer.dropEffect).toBe("copy");
    });

    it("ignores drops while disabled", () => {
      fixture.componentRef.setInput("disabled", true);
      fixture.detectChanges();

      dispatchDrag(fixture, "drop", [makeFile("dropped.pdf")]);

      expect(component.files()).toEqual([]);
    });
  });

  describe("file list", () => {
    beforeEach(() => {
      fixture.componentRef.setInput("multiple", true);
      fixture.detectChanges();
      selectFiles(fixture, [makeFile("report.pdf", 1024)]);
    });

    it("labels the list and renders an attachment per file", () => {
      const list = fixture.debugElement.query(
        By.css(".tedi-file-dropzone__files"),
      ).nativeElement as HTMLElement;

      expect(list.getAttribute("aria-label")).toBe(
        "file-dropzone.selected-files",
      );
      // Safari drops list semantics from a bullet-less list without it.
      expect(list.getAttribute("role")).toBe("list");
      expect(list.querySelectorAll("tedi-attachment").length).toBe(1);
    });

    it("hides the file size unless showFileSize is set", () => {
      expect(text(".tedi-attachment__size")).toBeUndefined();

      fixture.componentRef.setInput("showFileSize", true);
      fixture.detectChanges();

      expect(text(".tedi-attachment__size")).toBe("1 kB");
    });

    it("emits the removed file, and only for a real removal", () => {
      const removed: string[] = [];
      component.fileRemove.subscribe((file) => removed.push(file.name));

      selectFiles(fixture, [makeFile("second.pdf")]);
      expect(removed).toEqual([]);

      (
        fixture.debugElement.query(By.css(".tedi-attachment__actions button"))
          .nativeElement as HTMLButtonElement
      ).click();
      fixture.detectChanges();

      expect(removed).toEqual(["report.pdf"]);
    });

    it("gives the remove button a tooltip without naming it twice", () => {
      const trigger = fixture.debugElement.query(
        By.css(".tedi-attachment__actions tedi-tooltip-trigger"),
      );
      const remove = trigger.query(By.css("button"))
        .nativeElement as HTMLButtonElement;

      expect(remove.getAttribute("aria-label")).toBe("remove report.pdf");
      // The tooltip repeats the label on screen only: an `aria-describedby`
      // carrying the same words has the name announced twice.
      expect(remove.getAttribute("aria-describedby")).toBeNull();
    });

    // The trigger is non-interactive, which is what keeps the tooltip from
    // describing a button its `aria-label` already names. Opening on focus is
    // wired separately, and this pins that: a keyboard user has to be able to
    // reach the text the mouse gets on hover.
    it("opens the tooltip on focus, not on hover alone", () => {
      const remove = fixture.debugElement.query(
        By.css(".tedi-attachment__actions button"),
      ).nativeElement as HTMLButtonElement;

      remove.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
      fixture.detectChanges();

      const content = document.querySelector(".tedi-tooltip-content");

      expect(content?.textContent?.trim()).toBe("remove report.pdf");

      TestBed.inject(OverlayContainer).ngOnDestroy();
    });

    it("keeps the rendered row when a file is replaced by an equal-id copy", () => {
      fixture.componentRef.setInput("files", [{ id: "1", name: "report.pdf" }]);
      fixture.detectChanges();

      const removeButton = () =>
        fixture.debugElement.query(By.css(".tedi-attachment__actions button"))
          .nativeElement as HTMLButtonElement;

      // Marks the node, so a rebuilt row is the one that loses it.
      removeButton().dataset["kept"] = "yes";

      // What a consumer writes to mark an upload finished.
      fixture.componentRef.setInput(
        "files",
        component.files().map((file) => ({ ...file, isLoading: false })),
      );
      fixture.detectChanges();

      expect(removeButton().dataset["kept"]).toBe("yes");
    });

    it("survives a fileRemove handler that drops another file", async () => {
      fixture.componentRef.setInput("files", [
        { id: "1", name: "a.pdf" },
        { id: "2", name: "b.pdf" },
        { id: "3", name: "c.pdf" },
      ]);
      fixture.detectChanges();

      // The consumer removes a second file in the same breath, so the list is
      // two shorter by the time focus is restored.
      component.fileRemove.subscribe(() =>
        component.files.set([{ id: "1", name: "a.pdf" }]),
      );

      fixture.debugElement
        .queryAll(By.css(".tedi-attachment__actions button"))[2]
        .nativeElement.click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(component.files().map((file) => file.name)).toEqual(["a.pdf"]);
      expect(document.activeElement).toBe(
        fixture.debugElement.query(By.css(".tedi-attachment__actions button"))
          .nativeElement,
      );
    });

    it("does not emit while disabled", () => {
      const removed: FileDropzoneFile[] = [];
      component.fileRemove.subscribe((file) => removed.push(file));
      fixture.componentRef.setInput("disabled", true);
      fixture.detectChanges();

      component["removeFile"](component.files()[0]);
      fixture.detectChanges();

      expect(removed).toEqual([]);
      expect(component.files().length).toBe(1);
    });

    it("removes a file through its remove button", async () => {
      // The file was selected in the setup; let that announcement pass first.
      await announced();
      const remove = fixture.debugElement.query(
        By.css(".tedi-attachment__actions button"),
      ).nativeElement as HTMLButtonElement;

      expect(remove.getAttribute("aria-label")).toBe("remove report.pdf");

      remove.click();
      fixture.detectChanges();

      expect(component.files()).toEqual([]);
      expect(await announced()).toBe("file-upload.removed:report.pdf");
      // Polite, so it does not cut off the row that receives focus.
      expect(announcedAs()).toBe("polite");
    });

    it("moves focus to the next file's remove button", async () => {
      fixture.componentRef.setInput("files", [
        { id: "1", name: "a.pdf" },
        { id: "2", name: "b.pdf" },
        { id: "3", name: "c.pdf" },
      ]);
      fixture.detectChanges();

      const buttons = () =>
        fixture.debugElement
          .queryAll(By.css(".tedi-attachment__actions button"))
          .map((el) => el.nativeElement as HTMLButtonElement);

      buttons()[1].click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(document.activeElement).toBe(buttons()[1]);
      expect(buttons()[1].getAttribute("aria-label")).toBe("remove c.pdf");
    });

    it("moves focus to the previous file's remove button from the last file", async () => {
      fixture.componentRef.setInput("files", [
        { id: "1", name: "a.pdf" },
        { id: "2", name: "b.pdf" },
        { id: "3", name: "c.pdf" },
      ]);
      fixture.detectChanges();

      const buttons = () =>
        fixture.debugElement
          .queryAll(By.css(".tedi-attachment__actions button"))
          .map((el) => el.nativeElement as HTMLButtonElement);

      buttons()[2].click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(document.activeElement).toBe(buttons()[1]);
      expect(buttons()[1].getAttribute("aria-label")).toBe("remove b.pdf");
    });

    it("follows the rendered order, which a rejected file leads", async () => {
      fixture.componentRef.setInput("files", [
        { id: "1", name: "a.pdf" },
        { id: "2", name: "b.pdf" },
        { id: "3", name: "bad.png", isValid: false },
      ]);
      fixture.detectChanges();

      const buttons = () =>
        fixture.debugElement
          .queryAll(By.css(".tedi-attachment__actions button"))
          .map((el) => el.nativeElement as HTMLButtonElement);

      // Rendered: bad.png, a.pdf, b.pdf — so the row after bad.png is a.pdf.
      buttons()[0].click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(document.activeElement).toBe(buttons()[0]);
      expect(buttons()[0].getAttribute("aria-label")).toBe("remove a.pdf");
    });

    it("moves focus to the new first row when the first file goes", async () => {
      fixture.componentRef.setInput("files", [
        { id: "1", name: "a.pdf" },
        { id: "2", name: "b.pdf" },
      ]);
      fixture.detectChanges();

      fixture.debugElement
        .queryAll(By.css(".tedi-attachment__actions button"))[0]
        .nativeElement.click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(document.activeElement).toBe(
        fixture.debugElement.query(By.css(".tedi-attachment__actions button"))
          .nativeElement,
      );
    });

    it("returns focus to the drop zone when the last file goes", async () => {
      fixture.debugElement
        .query(By.css(".tedi-attachment__actions button"))
        .nativeElement.click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(document.activeElement).toBe(
        fixture.debugElement.query(By.css(".tedi-file-dropzone__zone"))
          .nativeElement,
      );
    });
  });

  describe("edge cases", () => {
    const zoneEl = () =>
      fixture.debugElement.query(By.css(".tedi-file-dropzone__zone"))
        .nativeElement as HTMLElement;

    it("ignores a selection that carries no files", async () => {
      const input = fileInput(fixture);
      Object.defineProperty(input, "files", {
        value: null,
        configurable: true,
      });
      input.dispatchEvent(new Event("change"));
      fixture.detectChanges();

      expect(component.files()).toEqual([]);
      expect(await announced()).toBe("");
    });

    it("ignores a drop that carries no dataTransfer", () => {
      zoneEl().dispatchEvent(new Event("drop", { bubbles: true }));
      fixture.detectChanges();

      expect(component.files()).toEqual([]);
    });

    it("ignores a drag that carries no dataTransfer", () => {
      zoneEl().dispatchEvent(new Event("dragenter", { bubbles: true }));
      fixture.detectChanges();

      expect(zoneEl().classList).not.toContain(
        "tedi-file-dropzone__zone--drop-over",
      );
    });

    it("ignores a drag of something that is not a file", () => {
      const event = new Event("dragenter", { bubbles: true }) as Event & {
        dataTransfer: unknown;
      };
      event.dataTransfer = { types: ["text/plain"], files: [] };
      zoneEl().dispatchEvent(event);
      fixture.detectChanges();

      expect(zoneEl().classList).not.toContain(
        "tedi-file-dropzone__zone--drop-over",
      );
    });

    it("leaves a non-file dragover to the browser", () => {
      const event = new Event("dragover", {
        bubbles: true,
        cancelable: true,
      }) as Event & { dataTransfer: { types: string[]; dropEffect: string } };
      event.dataTransfer = { types: ["text/plain"], dropEffect: "copy" };
      zoneEl().dispatchEvent(event);
      fixture.detectChanges();

      expect(event.defaultPrevented).toBe(false);
      expect(event.dataTransfer.dropEffect).toBe("copy");
    });

    it("refuses the drag while disabled without letting the browser take it", () => {
      fixture.componentRef.setInput("disabled", true);
      fixture.detectChanges();

      dispatchDrag(fixture, "dragenter", [makeFile("report.pdf")]);
      const overEvent = new Event("dragover", {
        bubbles: true,
        cancelable: true,
      }) as Event & { dataTransfer: { types: string[]; dropEffect: string } };
      overEvent.dataTransfer = { types: ["Files"], dropEffect: "copy" };
      zoneEl().dispatchEvent(overEvent);

      expect(zoneEl().classList).not.toContain(
        "tedi-file-dropzone__zone--drop-over",
      );
      // Claimed, so the browser cannot navigate to the file, but refused.
      expect(overEvent.defaultPrevented).toBe(true);
      expect(overEvent.dataTransfer.dropEffect).toBe("none");
    });

    it("swallows a drop while disabled instead of opening the file", () => {
      fixture.componentRef.setInput("disabled", true);
      fixture.detectChanges();

      const dropEvent = new Event("drop", {
        bubbles: true,
        cancelable: true,
      }) as Event & { dataTransfer: unknown };
      dropEvent.dataTransfer = {
        files: [makeFile("report.pdf")],
        types: ["Files"],
        dropEffect: "none",
      };
      zoneEl().dispatchEvent(dropEvent);
      fixture.detectChanges();

      expect(component.files()).toEqual([]);
      expect(dropEvent.defaultPrevented).toBe(true);
    });

    it("matches a file without an extension on its MIME type", () => {
      fixture.componentRef.setInput("accept", "text/plain");
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("README", 100, "text/plain")]);

      expect(component.files().map((file) => file.isValid)).toEqual([true]);
    });

    it("rejects a file without an extension when accept lists extensions", () => {
      fixture.componentRef.setInput("accept", ".txt");
      fixture.componentRef.setInput("keepRejectedFiles", false);
      fixture.detectChanges();

      selectFiles(fixture, [makeFile("README", 100, "text/plain")]);

      expect(component.files()).toEqual([]);
    });
  });
});

@Component({
  standalone: true,
  imports: [FileDropzoneComponent, ReactiveFormsModule],
  template: `<tedi-file-dropzone
    [formControl]="control"
    accept=".pdf"
    multiple
    keepRejectedFiles
  />`,
})
class ReactiveFormsHostComponent {
  control = new FormControl<FileDropzoneFile[]>([]);
}

describe("FileDropzoneComponent with reactive forms", () => {
  let fixture: ComponentFixture<ReactiveFormsHostComponent>;
  let host: ReactiveFormsHostComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsHostComponent],
      providers: baseProviders,
    });
    fixture = TestBed.createComponent(ReactiveFormsHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("writes the control value into the list", () => {
    host.control.setValue([{ id: "1", name: "preloaded.pdf" }]);
    fixture.detectChanges();

    expect(
      fixture.debugElement.query(By.css(".tedi-attachment__title"))
        .nativeElement.textContent,
    ).toContain("preloaded.pdf");
  });

  it("re-reads the state when the host swaps the control", () => {
    host.control.setErrors({ required: true });
    host.control.markAsTouched();
    fixture.detectChanges();

    expect(zoneOf(fixture).getAttribute("aria-invalid")).toBe("true");

    // Swapping the instance emits nothing, so only ngDoCheck notices.
    host.control = new FormControl<FileDropzoneFile[]>([]);
    fixture.detectChanges();

    expect(zoneOf(fixture).getAttribute("aria-invalid")).toBeNull();
  });

  it("pushes picked files back to the control", () => {
    selectFiles(fixture, [makeFile("report.pdf")]);

    expect(host.control.value?.map((file) => file.name)).toEqual([
      "report.pdf",
    ]);
  });

  it("marks the control touched when the user moves on from the zone", () => {
    const hasFocus = jest.spyOn(document, "hasFocus").mockReturnValue(true);

    expect(host.control.touched).toBe(false);
    zoneOf(fixture).dispatchEvent(new Event("blur"));
    fixture.detectChanges();

    expect(host.control.touched).toBe(true);
    hasFocus.mockRestore();
  });

  it("ignores the blur that opening the file dialog causes", () => {
    const hasFocus = jest.spyOn(document, "hasFocus").mockReturnValue(false);

    zoneOf(fixture).dispatchEvent(new Event("blur"));
    fixture.detectChanges();

    expect(host.control.touched).toBe(false);
    hasFocus.mockRestore();
  });

  it("marks the control touched when the dialog is dismissed", () => {
    fileInput(fixture).dispatchEvent(new Event("cancel"));
    fixture.detectChanges();

    expect(host.control.touched).toBe(true);
  });

  it("marks the control touched when files are picked", () => {
    selectFiles(fixture, [makeFile("report.pdf")]);

    expect(host.control.touched).toBe(true);
  });

  it("empties the list when the control is reset", () => {
    selectFiles(fixture, [makeFile("report.pdf")]);
    host.control.reset();
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css("tedi-attachment"))).toBeNull();
  });

  it("drops the rejection summary when the form writes over the value", () => {
    const summary = () =>
      fixture.debugElement.query(
        By.css("tedi-feedback-text.tedi-feedback-text--error"),
      );

    selectFiles(fixture, [makeFile("notes.txt", 100, "text/plain")]);
    fixture.detectChanges();

    expect(summary()).not.toBeNull();

    // A reset to preloaded files leaves the list non-empty, so the summary
    // would otherwise outlive the selection it describes.
    host.control.reset([{ id: "1", name: "preloaded.pdf" }]);
    fixture.detectChanges();

    expect(summary()).toBeNull();
  });

  it("fails the control while a rejected file is listed", () => {
    host.control.setValue([
      { id: "1", name: "ok.pdf" },
      { id: "2", name: "bad.png", isValid: false },
    ]);
    fixture.detectChanges();

    expect(host.control.invalid).toBe(true);
    expect(host.control.errors?.["rejectedFiles"]).toEqual([
      expect.objectContaining({ name: "bad.png" }),
    ]);
  });

  it("fails the control on a file that only carries an error", () => {
    host.control.setValue([
      { id: "1", name: "ok.pdf" },
      { id: "2", name: "bad.pdf", error: "Serveri viga" },
    ]);
    fixture.detectChanges();

    expect(host.control.errors?.["rejectedFiles"]).toEqual([
      expect.objectContaining({ name: "bad.pdf" }),
    ]);
  });

  it("passes once no rejected file is left", () => {
    host.control.setValue([{ id: "1", name: "ok.pdf" }]);
    fixture.detectChanges();

    expect(host.control.valid).toBe(true);
    expect(host.control.errors).toBeNull();
  });

  it("revalidates when the user removes the rejected file", () => {
    selectFiles(fixture, [makeFile("bad.txt", 100, "text/plain")]);
    expect(host.control.invalid).toBe(true);

    (
      fixture.debugElement.query(By.css(".tedi-attachment__actions button"))
        .nativeElement as HTMLButtonElement
    ).click();
    fixture.detectChanges();

    expect(host.control.invalid).toBe(false);
    expect(host.control.value).toEqual([]);
  });

  it("disables the input from the control", () => {
    host.control.disable();
    fixture.detectChanges();

    const input = fileInput(fixture);

    expect(input.disabled).toBe(true);
  });
});

@Component({
  standalone: true,
  imports: [FileDropzoneComponent, FileDropzoneFileDirective],
  template: `
    <tedi-file-dropzone multiple>
      <ng-template
        tediFileDropzoneFile
        let-file
        let-remove="remove"
        let-removeLabel="removeLabel"
      >
        <span class="custom-row">{{ file.name }}</span>
        <button
          type="button"
          class="custom-remove"
          [attr.aria-label]="removeLabel"
          (click)="remove()"
        >
          Remove
        </button>
      </ng-template>
    </tedi-file-dropzone>
  `,
})
class TemplateHostComponent {}

describe("FileDropzoneComponent with a custom file template", () => {
  let fixture: ComponentFixture<TemplateHostComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TemplateHostComponent],
      providers: baseProviders,
    });
    fixture = TestBed.createComponent(TemplateHostComponent);
    fixture.detectChanges();
    selectFiles(fixture, [makeFile("report.pdf")]);
  });

  it("renders the projected template instead of the attachment", () => {
    expect(
      fixture.debugElement.query(By.css(".custom-row")).nativeElement
        .textContent,
    ).toContain("report.pdf");
    expect(fixture.debugElement.query(By.css("tedi-attachment"))).toBeNull();
  });

  it("hands the template a translated label for its remove control", () => {
    expect(
      fixture.debugElement
        .query(By.css(".custom-remove"))
        .nativeElement.getAttribute("aria-label"),
    ).toBe("remove report.pdf");
  });

  it("returns true, which is all the guard does at runtime", () => {
    // The guard exists purely so `let-file` is typed inside the template; it is
    // never consulted at runtime, so nothing else would execute it.
    expect(
      FileDropzoneFileDirective.ngTemplateContextGuard(
        null as never,
        undefined,
      ),
    ).toBe(true);
  });

  it("removes the file through the template context", () => {
    (
      fixture.debugElement.query(By.css(".custom-remove"))
        .nativeElement as HTMLButtonElement
    ).click();
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css(".custom-row"))).toBeNull();
  });
});

@Component({
  standalone: true,
  imports: [FileDropzoneComponent, FormsModule],
  template: `<tedi-file-dropzone
    [(ngModel)]="files"
    name="attachments"
    multiple
  />`,
})
class NgModelHostComponent {
  files: FileDropzoneFile[] = [];
}

@Component({
  standalone: true,
  imports: [FileDropzoneComponent, FileDropzoneFileDirective],
  template: `
    <tedi-file-dropzone multiple>
      <ng-template tediFileDropzoneFile let-file let-remove="remove">
        <span class="plain-row" (click)="remove()">{{ file.name }}</span>
      </ng-template>
    </tedi-file-dropzone>
  `,
})
class FocuslessTemplateHostComponent {}

describe("FileDropzoneComponent with a template that has no focusable row", () => {
  it("falls back to the drop zone when the neighbouring row cannot take focus", async () => {
    TestBed.configureTestingModule({
      imports: [FocuslessTemplateHostComponent],
      providers: baseProviders,
    });
    const fixture = TestBed.createComponent(FocuslessTemplateHostComponent);
    fixture.detectChanges();
    selectFiles(fixture, [makeFile("a.pdf"), makeFile("b.pdf")]);
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css(".plain-row"));
    expect(rows.length).toBe(2);

    (rows[1].nativeElement as HTMLElement).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(document.activeElement).toBe(
      fixture.debugElement.query(By.css(".tedi-file-dropzone__zone"))
        .nativeElement,
    );
  });
});

describe("FileDropzoneComponent with template-driven forms", () => {
  let fixture: ComponentFixture<NgModelHostComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [NgModelHostComponent],
      providers: baseProviders,
    });
    fixture = TestBed.createComponent(NgModelHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it("writes a picked file back to the bound model", async () => {
    selectFiles(fixture, [makeFile("report.pdf")]);
    await fixture.whenStable();

    expect(fixture.componentInstance.files.map((f) => f.name)).toEqual([
      "report.pdf",
    ]);
  });

  it("renders a model value set by the host", async () => {
    fixture.componentInstance.files = [{ id: "1", name: "preloaded.pdf" }];
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(
      fixture.debugElement.query(By.css(".tedi-attachment__title"))
        .nativeElement.textContent,
    ).toContain("preloaded.pdf");
  });
});
