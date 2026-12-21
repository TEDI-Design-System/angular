import { DOCUMENT, NgTemplateOutlet } from "@angular/common";
import {
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DoCheck,
  effect,
  ElementRef,
  forwardRef,
  inject,
  Injector,
  input,
  model,
  OnDestroy,
  OnInit,
  output,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import {
  AbstractControl,
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
} from "@angular/forms";
import { ToastAnnouncerService } from "../../../services/toast/toast-announcer.service";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { BreakpointService } from "../../../services/breakpoint/breakpoint.service";
import { generateUUID } from "../../../helpers/generate-uuid";
import { formatFileSize } from "../../../utils/file.util";
import { uploadResultsMessage, UploadStates } from "./upload-results";
import { IconComponent } from "../../base/icon/icon.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { ClosingButtonComponent } from "../../buttons/closing-button/closing-button.component";
import { SeparatorComponent } from "../../helpers/separator/separator.component";
import { TagComponent } from "../../tags/tag/tag.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import {
  FormFieldControl,
  TEDI_FORM_FIELD_CONTROL,
} from "../form-field/form-field-control";
import { TEDI_FIELD_CONTEXT } from "../form-field/field-context.token";
import { deriveControlState } from "../form-field/derive-control-state";
import {
  controlDescribedBy,
  TEDI_DESCRIBABLE_CONTROL,
} from "../form-field/control-described-by";
import {
  FileUploadFile,
  FileUploadSize,
  FileUploadValidator,
} from "./file-upload.types";

type FileRejectionReason = "extension" | "size";

interface FileRejection {
  name: string;
  reasons: FileRejectionReason[];
  message?: string;
}

let fileUploadIdCounter = 0;

/**
 * A screen reader busy with a closing file dialog, or with the control focus
 * just moved to, drops a message inserted meanwhile rather than queueing it.
 * Kept private so it stays out of the published API; the spec mirrors it.
 */
const ANNOUNCE_DELAY = 700;

/**
 * Identifies a file well enough to spot a repeat selection. Name alone is not
 * enough — `IMG_0001.jpg` collides across devices — so size and mtime join it.
 */
const fileIdentity = (file: FileUploadFile): string =>
  `${file.name}:${file.size}:${file.lastModified}`;

@Component({
  selector: "tedi-file-upload",
  standalone: true,
  imports: [
    NgTemplateOutlet,
    IconComponent,
    ButtonComponent,
    ClosingButtonComponent,
    SeparatorComponent,
    TagComponent,
    FeedbackTextComponent,
  ],
  templateUrl: "./file-upload.component.html",
  styleUrl: "./file-upload.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FileUploadComponent),
      multi: true,
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => FileUploadComponent),
      multi: true,
    },
    {
      provide: TEDI_FORM_FIELD_CONTROL,
      useExisting: forwardRef(() => FileUploadComponent),
    },
    {
      provide: TEDI_DESCRIBABLE_CONTROL,
      useExisting: forwardRef(() => FileUploadComponent),
    },
  ],
  host: {
    class: "tedi-file-upload",
    "[class.tedi-file-upload--small]": "resolvedSize() === 'small'",
    "[class.tedi-file-upload--disabled]": "disabled()",
    "[class.tedi-file-upload--read-only]": "readOnly()",
    "[class.tedi-file-upload--empty]": "!files().length",
  },
})
export class FileUploadComponent
  implements
    OnInit,
    DoCheck,
    OnDestroy,
    ControlValueAccessor,
    Validator,
    FormFieldControl<FileUploadFile[]>
{
  private readonly translations = inject(TediTranslationService);
  private readonly announcer = inject(ToastAnnouncerService);
  private readonly breakpointService = inject(BreakpointService);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);
  private readonly fieldContext = inject(TEDI_FIELD_CONTEXT, {
    optional: true,
  });
  private readonly fileInput =
    viewChild<ElementRef<HTMLInputElement>>("fileInput");
  private readonly addButton = viewChild("addButton", { read: ElementRef });
  private announceTimeout?: ReturnType<typeof setTimeout>;
  private readonly uploadStates: UploadStates = new Map();
  /** Messages waiting out the delay, in the order they happened. */
  private pending: string[] = [];

  /**
   * Selected files, and the value of a bound form control. Bind a stable
   * reference: an expression that builds a new array on each check resets it.
   */
  readonly files = model<FileUploadFile[]>([]);
  /**
   * Id of the file input, which the field label's `for` points to. Generated
   * when not set.
   */
  readonly inputId = input<string>();
  /**
   * `name` attribute of the file input. The files are not sent with a native
   * form submit.
   */
  readonly name = input<string>();
  /**
   * Allowed file types as comma-separated extensions and MIME types, e.g.
   * `".pdf,image/*"`. Changing it does not recheck files already listed.
   */
  readonly accept = input<string>();
  /**
   * Largest accepted file size, in bytes. Changing it does not recheck files
   * already listed.
   */
  readonly maxSize = input<number>();
  /**
   * Custom rule for each selected file, including ones `accept` or `maxSize`
   * rejected, returning the rejection reason, if any. Changing it does not
   * recheck files already listed.
   */
  readonly validator = input<FileUploadValidator>();
  /**
   * Whether more than one file can be selected; a single-file field replaces
   * its file on the next selection.
   * @default false
   */
  readonly multiple = input(false, { transform: booleanAttribute });
  /**
   * Keeps rejected files in the list, marked invalid, unless one would replace
   * a valid file in a single-file field.
   * @default false
   */
  readonly keepRejectedFiles = input(false, { transform: booleanAttribute });
  /**
   * Whether the allowed types and maximum size (from `accept` and `maxSize`)
   * are shown in the hint.
   * @default true
   */
  readonly showRestrictions = input(true, { transform: booleanAttribute });
  /** Guidance of your own, shown after the restrictions in the same hint. */
  readonly hint = input<string>();
  /**
   * Error text, shown after the field's own rejection message. Does not change
   * a bound control's validity.
   */
  readonly error = input<string>();
  /** Success text, shown while the field has no error. */
  readonly success = input<string>();
  /**
   * Whether the clear button shows while files are listed. Falls back to the
   * wrapping `tedi-form-field`'s `clearable`.
   * @default true
   */
  readonly clearable = input<boolean | undefined, unknown>(undefined, {
    // Unset stays `undefined` so the wrapper's `clearable` still applies.
    transform: (v: unknown) => (v == null ? undefined : booleanAttribute(v)),
  });
  /**
   * Shows only the file list, without buttons.
   * @default false
   */
  readonly readOnly = input(false, { transform: booleanAttribute });
  /**
   * Disables the field. Combines with the form control's disabled state.
   * @default false
   */
  readonly disabledInput = input(false, {
    // eslint-disable-next-line @angular-eslint/no-input-rename
    alias: "disabled",
    transform: booleanAttribute,
  });
  /**
   * Marks the field as invalid. Combines with the state derived from the form
   * control and rejected files.
   * @default false
   */
  readonly invalidInput = input(false, {
    // eslint-disable-next-line @angular-eslint/no-input-rename
    alias: "invalid",
    transform: booleanAttribute,
  });
  /** Field size. Falls back to the size of a wrapping `tedi-form-field`. */
  readonly size = input<FileUploadSize | undefined>();
  /**
   * Emits each file that leaves the list, whether removed, cleared or replaced,
   * so its upload can be aborted.
   */
  readonly fileRemove = output<FileUploadFile>();

  readonly value = this.files;
  readonly ownsClearButton = true;

  private readonly derived = deriveControlState();
  private readonly formDisabled = signal(false);
  private readonly fieldDescribedBy = signal<string[]>([]);
  /**
   * Set when a label points at `inputId`, so the add button, and the file list
   * in read-only mode, can be named by it.
   */
  protected readonly labelId = signal<string | undefined>(undefined);
  /**
   * Summarises the rejected files of the last selection that are not listed:
   * discarded ones, and ones a single-file field kept out to hold on to a valid
   * file. This is the only record of why they were refused.
   */
  private readonly selectionError = signal<string | undefined>(undefined);
  /** Why each rejected file was refused, kept for as long as it is listed. */
  private readonly fileRejections = new WeakMap<
    FileUploadFile,
    FileRejection
  >();

  /**
   * Kept rejected files are described from the list itself, so the summary
   * names exactly the rejected files on screen through every later selection,
   * removal or reset. A file the consumer has since marked valid drops out.
   */
  protected readonly rejectionError = computed(() => {
    const listed = this.keepRejectedFiles()
      ? this.rejectionSummary(
          this.files().flatMap((file) =>
            file.isValid === false ? (this.fileRejections.get(file) ?? []) : [],
          ),
        )
      : undefined;

    return (
      [listed, this.selectionError()].filter(Boolean).join(". ") || undefined
    );
  });
  private readonly fallbackId = `tedi-file-upload-${fileUploadIdCounter++}`;

  readonly touched = this.derived.touched;
  readonly dirty = this.derived.dirty;

  /**
   * The field's combined state, under the names `tedi-form-field` reads from
   * its control, so the wrapper sees rejections, `error` and a form-disabled
   * control too.
   */
  readonly disabled = computed(
    () =>
      this.disabledInput() ||
      this.formDisabled() ||
      (this.fieldContext?.disabled() ?? false),
  );

  readonly invalid = computed(
    () =>
      this.invalidInput() ||
      !!this.errorText() ||
      this.derived.invalid() ||
      (this.fieldContext?.invalid() ?? false),
  );

  readonly valid = computed(
    () =>
      !this.invalid() &&
      (!!this.success() || (this.fieldContext?.valid() ?? false)),
  );

  readonly resolvedSize = computed<FileUploadSize>(
    () =>
      this.size() ??
      (this.fieldContext?.size() === "small" ? "small" : "default"),
  );

  readonly paintsSurface = computed(
    () => !(this.fieldContext?.ownsSurface() ?? false),
  );

  protected readonly resolvedId = computed(
    () => this.inputId() ?? this.fallbackId,
  );

  protected readonly addLabelId = computed(() => `${this.resolvedId()}-add`);

  protected readonly addLabelledBy = computed(() => {
    const labelId = this.labelId();
    return labelId ? `${labelId} ${this.addLabelId()}` : null;
  });

  /**
   * Below `md` the field stacks: files above, buttons in a full-width row with
   * the clear button spelled out instead of an icon.
   */
  protected readonly isStacked = this.breakpointService.isBelowBreakpoint("md");

  /** Own `clearable` wins, then the wrapping `tedi-form-field`'s. */
  readonly clearableResolved = computed(
    () => this.clearable() ?? this.fieldContext?.clearable() ?? true,
  );

  protected readonly showClear = computed(
    () =>
      this.clearableResolved() && this.files().length > 0 && !this.disabled(),
  );

  protected readonly addLabel = this.translations.track("file-upload.add");
  protected readonly removeLabel = this.translations.track("remove");
  private readonly removeAllLabel = this.translations.track(
    "file-upload.remove-all",
  );
  protected readonly failedLabel =
    this.translations.track("file-upload.failed");

  /**
   * A multiple field shows even one file as a tag, so without a clear button
   * the last file can still be removed.
   */
  protected readonly showTags = computed(
    () => this.multiple() || this.files().length > 1,
  );

  // Each tag has a remove button of its own, so the clear button says it takes all.
  protected readonly clearLabel = computed(() =>
    this.showTags() ? this.removeAllLabel() : this.removeLabel(),
  );

  protected readonly isEditable = computed(
    () => !this.disabled() && !this.readOnly(),
  );

  private readonly acceptTokens = computed(
    () =>
      this.accept()
        ?.split(",")
        .map((token) => token.trim().toLowerCase())
        .filter(Boolean) ?? [],
  );

  /**
   * Rendered alongside — not instead of — a rejection error, so an error never
   * hides the restrictions the user has to satisfy.
   */
  protected readonly hintText = computed(() => {
    if (this.readOnly()) return undefined;

    const accept = this.showRestrictions() ? this.accept() : undefined;
    const maxSize = this.showRestrictions() ? this.maxSize() : undefined;
    const parts = [
      accept &&
        `${this.translations.translate("file-upload.accept")} ${accept.replaceAll(",", ", ")}`,
      maxSize != null &&
        `${this.translations.translate("file-upload.max-size")} ${formatFileSize(maxSize, this.translations.getLanguage())}`,
      this.hint(),
    ].filter(Boolean);

    return parts.join(". ") || undefined;
  });

  /** The field shows at most one error, so both sources share one text. */
  protected readonly errorText = computed(
    () =>
      [this.rejectionError(), this.error()].filter(Boolean).join(". ") ||
      undefined,
  );

  protected readonly successText = computed(() =>
    this.invalid() ? undefined : this.success(),
  );

  protected readonly feedbackIds = computed(() => {
    const id = this.resolvedId();
    return {
      error: `${id}-error`,
      success: `${id}-success`,
      hint: `${id}-hint`,
    };
  });

  /**
   * The ids are pushed through `controlDescribedBy` rather than bound directly,
   * so a consumer's own `aria-describedby` on the host is merged in instead of
   * being stranded on a wrapper the button never references.
   */
  readonly describedBy = controlDescribedBy();

  private onChange: (files: FileUploadFile[]) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    effect(() => {
      const files = this.files();

      untracked(() => {
        const message = uploadResultsMessage(
          this.uploadStates,
          files,
          (key, ...args) => this.translations.translate(key, ...args),
        );
        if (message) this.announceUploadResult(message);
      });
    });

    effect(() => {
      const ids = this.feedbackIds();
      this.describedBy.set(
        [
          ...this.fieldDescribedBy(),
          this.errorText() ? ids.error : null,
          this.successText() ? ids.success : null,
          this.hintText() ? ids.hint : null,
        ].filter((id): id is string => !!id),
      );
    });

    afterRenderEffect(() => {
      const id = this.resolvedId();
      const label = Array.from(this.document.querySelectorAll("label")).find(
        (candidate) => candidate.htmlFor === id,
      );
      if (label) label.id ||= `${id}-label`;
      this.labelId.set(label?.id);
    });
  }

  ngOnInit(): void {
    this.derived.connect();
  }

  ngDoCheck(): void {
    this.derived.sync();
  }

  ngOnDestroy(): void {
    clearTimeout(this.announceTimeout);
  }

  writeValue(files: FileUploadFile[] | null): void {
    const next = files ?? [];

    this.files.set(next);
    // `reset()` covers the clear button, but a form resetting the control comes
    // through here instead — without this the summary and the error border
    // outlive the files they describe.
    this.clearRejectionWhenResolved(next);
  }

  registerOnChange(fn: (files: FileUploadFile[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }

  /**
   * Fails the control while any rejected file is still listed. Without it a
   * `Validators.required` control reports valid on a list of visibly broken
   * files, since `keepRejectedFiles` — or a consumer marking a preloaded file
   * `isValid: false` — keeps them in the value.
   */
  validate(control: AbstractControl): ValidationErrors | null {
    const rejected = ((control.value ?? []) as FileUploadFile[]).filter(
      (file) => file.isValid === false,
    );

    return rejected.length ? { rejectedFiles: rejected } : null;
  }

  setDescribedBy(ids: string[]): void {
    this.fieldDescribedBy.set(ids);
  }

  focus(): void {
    if (!this.disabled()) {
      this.addButton()?.nativeElement.focus();
    }
  }

  /**
   * Removes every file, without moving focus or announcing it, so an app can
   * call it, e.g. after a submit.
   */
  reset(): void {
    const removed = this.files();
    if (this.disabled() || !removed.length) return;

    this.selectionError.set(undefined);
    this.commit([]);
    removed.forEach((file) => this.fileRemove.emit(file));
    this.onTouched();
  }

  /** The clear button's handler: `reset()`, plus what a user's click needs. */
  protected clearFiles(): void {
    this.reset();
    this.afterUserRemoval(this.translations.translate("file-upload.cleared"));
  }

  protected openPicker(): void {
    if (!this.disabled()) {
      this.fileInput()?.nativeElement.click();
    }
  }

  protected handleSelection(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.addFiles(Array.from(input.files ?? []));
    input.value = "";
    this.onTouched();
  }

  /**
   * Opening the file dialog takes focus from the page and blurs the add button
   * while the user is still choosing. Counting that as leaving the field would
   * show a `required` error behind the open dialog, so the control is marked
   * touched when the dialog closes instead.
   */
  protected handleBlur(): void {
    if (this.document.hasFocus()) {
      this.onTouched();
    }
  }

  protected handleDialogCancel(): void {
    this.onTouched();
  }

  /** Drops the summary once no invalid file is left for it to describe. */
  private clearRejectionWhenResolved(files: FileUploadFile[]): void {
    if (!files.some((file) => file.isValid === false)) {
      this.selectionError.set(undefined);
    }
  }

  protected removeFile(file: FileUploadFile): void {
    if (!this.isEditable()) return;

    const removedIndex = this.files().indexOf(file);
    const remaining = this.files().filter((current) => current !== file);

    this.clearRejectionWhenResolved(remaining);

    this.commit(remaining);
    this.fileRemove.emit(file);
    this.onTouched();
    this.afterUserRemoval(
      this.translations.translate("file-upload.removed", file.name ?? ""),
      removedIndex,
    );
  }

  /**
   * The pressed button leaves the DOM, so focus would fall to `<body>`. After a
   * single removal it goes to the next file's remove button, or the nearest one
   * before it, so several files can be removed in a row. With none to take it,
   * it goes to the add button, the one control that is always there.
   */
  private afterUserRemoval(message: string, removedIndex?: number): void {
    this.announceDelayed(message);
    afterNextRender(
      () => {
        const buttons = Array.from(
          this.host.nativeElement.querySelectorAll(".tedi-file-upload__tag"),
          (tag) => tag.querySelector<HTMLElement>("button"),
        );
        const target =
          removedIndex === undefined
            ? undefined
            : (buttons.slice(removedIndex).find(Boolean) ??
              buttons.slice(0, removedIndex).reverse().find(Boolean));

        (target ?? this.addButton()?.nativeElement)?.focus();
      },
      { injector: this.injector },
    );
  }

  /**
   * Restarts the wait, so quick successive removals are read together once
   * focus has settled, instead of each cutting the last one off.
   */
  private announceDelayed(message: string): void {
    if (!message) return;

    clearTimeout(this.announceTimeout);
    this.pending.push(message);
    this.announceTimeout = setTimeout(() => {
      const messages = this.pending;

      this.announceTimeout = undefined;
      this.pending = [];
      this.announce(messages.join(". "));
    }, ANNOUNCE_DELAY);
  }

  // A single-file field swaps its file for the one picked, the same file
  // included, so a failed upload can be retried. Only a list skips repeats.
  private resolveDuplicates(selected: File[]): {
    duplicates: File[];
    fresh: File[];
  } {
    if (!this.multiple()) return { duplicates: [], fresh: selected };

    const listed = new Set(this.files().map(fileIdentity));

    return {
      duplicates: selected.filter((file) => listed.has(fileIdentity(file))),
      fresh: selected.filter((file) => !listed.has(fileIdentity(file))),
    };
  }

  private addFiles(selected: File[]): void {
    if (!selected.length) return;

    const { duplicates, fresh } = this.resolveDuplicates(selected);

    // Every rule a file breaks is reported, not just the first: fixing one
    // reason only to be rejected for the next sends the user round twice.
    const rejections: FileRejection[] = [];
    const candidates = fresh.map((file) => {
      const rejection: FileRejection = {
        name: file.name,
        reasons: this.rejectionReasons(file),
        message: this.validator()?.(file) || undefined,
      };
      const isValid = !rejection.reasons.length && !rejection.message;
      const candidate = Object.assign(file, {
        id: generateUUID(),
        isLoading: false,
        isValid,
      }) as FileUploadFile;

      if (!isValid) {
        rejections.push(rejection);
        this.fileRejections.set(candidate, rejection);
      }

      return candidate;
    });

    const kept = this.keepRejectedFiles()
      ? candidates
      : candidates.filter((file) => file.isValid);
    const multiple = this.multiple();

    if (kept.length && multiple) {
      this.commit([...this.files(), ...kept]);
    } else if (kept.length) {
      // No trim to report, unlike the dropzone: the picker returns one file
      // when `multiple` is off, and nothing can be dropped on this field.
      const [single] = kept;
      const replaced = this.files();

      // A rejected pick never takes the place of a valid file: the user would
      // be left with nothing usable, and `fileRemove` could delete a good upload.
      if (single.isValid || !replaced.some((file) => file.isValid !== false)) {
        this.commit([single]);
        replaced.forEach((file) => this.fileRemove.emit(file));
      }
    }

    const current = this.files();
    this.selectionError.set(
      this.rejectionSummary(
        candidates.flatMap((file) =>
          !file.isValid && !current.includes(file)
            ? (this.fileRejections.get(file) ?? [])
            : [],
        ),
      ),
    );

    const messages: string[] = [];

    // Announced: only what this selection rejected, not every kept file again.
    const rejection = this.rejectionSummary(rejections);
    if (rejection) messages.push(rejection);

    if (duplicates.length) {
      messages.push(
        this.translations.translate(
          "file-upload.duplicates-skipped",
          duplicates.map((file) => `'${file.name}'`).join(", "),
          String(duplicates.length),
        ),
      );
    }

    const added = kept.filter((file) => file.isValid && current.includes(file));

    if (added.length) {
      messages.push(
        this.translations.translate(
          "file-upload.added",
          String(multiple ? added.length : 1),
        ),
      );
    }

    this.announceDelayed(messages.join(". "));
  }

  /**
   * An upload result joins the selection or removal results still waiting out
   * the delay, so the two are not read out of order.
   */
  private announceUploadResult(message: string): void {
    if (this.announceTimeout === undefined) {
      this.announce(message);
    } else {
      this.pending.push(message);
    }
  }

  /**
   * One message for every rejection: built-in reasons first, grouped by
   * reason, then each validator message followed by the files it refused.
   */
  private rejectionSummary(rejections: FileRejection[]): string | undefined {
    const builtIn: Record<FileRejectionReason, string[]> = {
      extension: [],
      size: [],
    };
    const custom = new Map<string, string[]>();

    for (const { name, reasons, message } of rejections) {
      const quoted = `'${name}'`;
      reasons.forEach((reason) => builtIn[reason].push(quoted));
      if (message) {
        const names = custom.get(message);

        if (names) names.push(quoted);
        else custom.set(message, [quoted]);
      }
    }

    return (
      [
        ...Object.entries(builtIn)
          .filter(([, names]) => names.length)
          .map(([reason, names]) =>
            this.translations.translate(
              `file-upload.${reason}-rejected`,
              names.join(", "),
              String(names.length),
            ),
          ),
        ...Array.from(
          custom,
          ([message, names]) =>
            `${message.replace(/[\s.]+$/, "")}: ${names.join(", ")}`,
        ),
      ].join(". ") || undefined
    );
  }

  private commit(files: FileUploadFile[]): void {
    this.files.set(files);
    this.onChange(files);
  }

  /**
   * Mirrors how the browser reads the `accept` attribute: an extension, an
   * exact MIME type, or a `type/*` group.
   */
  private isAcceptedType(file: File): boolean {
    const tokens = this.acceptTokens();
    if (!tokens.length) return true;

    const name = file.name.toLowerCase();
    const mimeType = file.type.toLowerCase();

    return tokens.some((token) => {
      if (token.startsWith(".")) return name.endsWith(token);
      if (token.endsWith("/*")) return mimeType.startsWith(token.slice(0, -1));

      return token === mimeType;
    });
  }

  private rejectionReasons(file: File): FileRejectionReason[] {
    const maxSize = this.maxSize();
    const reasons: FileRejectionReason[] = [];

    if (!this.isAcceptedType(file)) reasons.push("extension");
    if (maxSize != null && file.size > maxSize) reasons.push("size");

    return reasons;
  }

  /**
   * Announced from the root-level regions, not a node of this component's own.
   * Adding files rebuilds the tags beside such a node — wholesale when
   * `multiple` is off and the file is replaced — and a live region updated in
   * the same breath as the subtree around it is dropped by screen readers.
   * Polite, so it does not cut off the name of the control that receives focus.
   */
  private announce(message: string): void {
    this.announcer.announce(message, "polite");
  }
}
