import { CommonModule } from "@angular/common";
import {
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  input,
  signal,
} from "@angular/core";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import {
  argsToTemplate,
  Meta,
  moduleMetadata,
  StoryObj,
} from "@storybook/angular";
import { FileUploadComponent } from "./file-upload.component";
import { FileUploadFile } from "./file-upload.types";
import {
  MobileFrameComponent,
  PropertyTableComponent,
} from "../../../../../.storybook/story-property-table";
import { FormFieldComponent } from "../form-field/form-field.component";
import { LabelComponent } from "../../content/label/label.component";
import { AlertComponent } from "../../notifications/alert/alert.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { TextComponent } from "../../base/text/text.component";
import { TagComponent } from "../../tags/tag/tag.component";
import { SelectComponent } from "../select/select.component";
import { VerticalSpacingDirective } from "../../../directives/vertical-spacing/vertical-spacing.directive";

const STATES = [
  { label: "Default" },
  { label: "Error", feedback: "error" as const },
  { label: "Success", feedback: "valid" as const },
  { label: "Disabled", disabled: true },
];

/**
 * Selects a file by this name on load, so a story shows the rejection the field
 * writes for itself. A hardcoded `tedi-feedback-text` would be a second, stale
 * error line the moment the user selects anything.
 */
@Directive({ selector: "[storyRejectedFile]", standalone: true })
class StoryRejectedFileDirective implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly storyRejectedFile = input.required<string>();

  ngAfterViewInit(): void {
    const fileInput =
      this.host.nativeElement.querySelector<HTMLInputElement>(
        "input[type=file]",
      );
    if (!fileInput) return;

    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File([""], this.storyRejectedFile()));
    fileInput.files = dataTransfer.files;
    fileInput.dispatchEvent(new Event("change"));
  }
}

const TAGS: FileUploadFile[] = [
  { id: "1", name: "taotlus_scan_lk_1.pdf" },
  { id: "2", name: "koolitused_erialane.zip" },
  { id: "3", name: "diplom_2024.pdf" },
  { id: "4", name: "diplom_ulikool_2020.pdf" },
];

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-Ready-2.114.107?node-id=9938-87561&m=dev" target="_blank">Figma ↗</a><br />
 * <a href="https://www.tedi.ee/1ee8444b7/p/012bbe-file-upload" target="_blank">Zeroheight ↗</a>
 */
export default {
  title: "TEDI-Ready/Components/Form/FileUpload",
  component: FileUploadComponent,
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        ReactiveFormsModule,
        FormFieldComponent,
        LabelComponent,
        AlertComponent,
        RowComponent,
        ColComponent,
        TextComponent,
        ButtonComponent,
        TagComponent,
        SelectComponent,
        VerticalSpacingDirective,
        StoryRejectedFileDirective,
        PropertyTableComponent,
        MobileFrameComponent,
      ],
    }),
  ],
  argTypes: {
    files: {
      description:
        "Selected files, and the value of a bound form control. Bind a stable reference: an expression that builds a new array on each check resets it.",
      control: false,
      table: {
        category: "inputs",
        type: { summary: "FileUploadFile[]" },
        defaultValue: { summary: "[]" },
      },
    },
    inputId: {
      description:
        "Id of the file input, which the field label's `for` points to. Generated when not set.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    name: {
      description:
        "`name` attribute of the file input. The files are not sent with a native form submit.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    accept: {
      description:
        'Allowed file types as comma-separated extensions and MIME types, e.g. `".pdf,image/*"`. Changing it does not recheck files already listed.',
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    maxSize: {
      description:
        "Largest accepted file size, in bytes. Changing it does not recheck files already listed.",
      control: "number",
      table: { category: "inputs", type: { summary: "number" } },
    },
    multiple: {
      description:
        "Whether more than one file can be selected; a single-file field replaces its file on the next selection.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    keepRejectedFiles: {
      description:
        "Keeps rejected files in the list, marked invalid, unless one would replace a valid file in a single-file field.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    validator: {
      description:
        "Custom rule for each selected file, including ones `accept` or `maxSize` rejected, returning the rejection reason, if any. Changing it does not recheck files already listed.",
      control: false,
      table: {
        category: "inputs",
        type: {
          summary: "FileUploadValidator",
          detail: "(file: File) => string | null | undefined",
        },
      },
    },
    showRestrictions: {
      description:
        "Whether the allowed types and maximum size (from `accept` and `maxSize`) are shown in the hint.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    error: {
      description:
        "Error text, shown after the field's own rejection message. Does not change a bound control's validity.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    success: {
      description: "Success text, shown while the field has no error.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    hint: {
      description:
        "Guidance of your own, shown after the restrictions in the same hint.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    clearable: {
      description:
        "Whether the clear button shows while files are listed. Falls back to the wrapping `tedi-form-field`'s `clearable`.",
      control: { type: "boolean" },
      table: {
        category: "inputs",
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "undefined" },
      },
    },
    readOnly: {
      description: "Shows only the file list, without buttons.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    disabled: {
      description:
        "Disables the field. Combines with the form control's disabled state.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    invalid: {
      description:
        "Marks the field as invalid. Combines with the state derived from the form control and rejected files.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    size: {
      description:
        "Field size. Falls back to the size of a wrapping `tedi-form-field`.",
      control: { type: "radio" },
      options: [undefined, "default", "small"],
      table: {
        category: "inputs",
        type: {
          summary: "FileUploadSize | undefined",
          detail: "default \nsmall",
        },
        defaultValue: { summary: "undefined" },
      },
    },
    fileRemove: {
      description:
        "Emits each file that leaves the list, whether removed, cleared or replaced, so its upload can be aborted.",
      action: "fileRemove",
      table: { category: "outputs", type: { summary: "FileUploadFile" } },
    },
    filesChange: {
      description: "Emits the new list whenever files are added or removed.",
      action: "filesChange",
      table: { category: "outputs", type: { summary: "FileUploadFile[]" } },
    },
  },
  args: {
    inputId: "file-upload",
    name: "file",
  },
  parameters: {
    controls: { disable: true },
    status: { type: ["mobileViewDifference"] },
  },
} as Meta<FileUploadComponent>;

type Story = StoryObj<FileUploadComponent>;

export const Default: StoryObj = {
  parameters: { controls: { disable: false } },
  args: {
    multiple: false,
    keepRejectedFiles: false,
    showRestrictions: true,
    readOnly: false,
    disabled: false,
    invalid: false,
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <tedi-form-field>
        <label tedi-label [for]="inputId">Manused</label>
        <tedi-file-upload ${argsToTemplate(args)} />
      </tedi-form-field>
    `,
  }),
};

export const Size: Story = {
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-form-field>
  <label tedi-label for="documents">Dokumendid</label>
  <tedi-file-upload inputId="documents" name="documents" />
</tedi-form-field>

<tedi-form-field size="small">
  <label tedi-label for="documents-small">Dokumendid</label>
  <tedi-file-upload inputId="documents-small" name="documents" />
</tedi-form-field>`,
      },
    },
  },
  render: () => ({
    template: `
      <story-property-table property="Size">
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Default</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="size-default">Dokumendid</label>
            <tedi-file-upload inputId="size-default" name="file" />
          </tedi-form-field>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Small</tedi-tag>
        </div>
        <div>
          <tedi-form-field size="small">
            <label tedi-label for="size-small">Dokumendid</label>
            <tedi-file-upload inputId="size-small" name="file" />
          </tedi-form-field>
        </div>
      </story-property-table>
    `,
  }),
};

export const Structure: Story = {
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-form-field>
  <label tedi-label for="documents">Dokumendid</label>
  <tedi-file-upload inputId="documents" name="documents" />
</tedi-form-field>

<tedi-form-field>
  <label tedi-label for="documents-hint">Dokumendid</label>
  <tedi-file-upload inputId="documents-hint" name="documents" hint="JPG, PNG, PDF suuruses 10MB" />
</tedi-form-field>`,
      },
    },
  },
  render: () => ({
    template: `
      <story-property-table property="Structure">
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Default</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="structure-default">Dokumendid</label>
            <tedi-file-upload inputId="structure-default" name="file" />
          </tedi-form-field>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">With hint</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="structure-hint">Dokumendid</label>
            <tedi-file-upload inputId="structure-hint" name="file" hint="JPG, PNG, PDF suuruses 10MB" />
          </tedi-form-field>
        </div>
      </story-property-table>
    `,
  }),
};

export const ValueType: Story = {
  name: "Value type",
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<!-- No value -->
<tedi-form-field>
  <label tedi-label for="documents">Dokumendid</label>
  <tedi-file-upload inputId="documents" name="documents" />
</tedi-form-field>

<!-- Single: files = [{ id: "1", name: "taotlus_scan_lk_2.pdf" }] -->
<tedi-form-field>
  <label tedi-label for="document">Dokumendid</label>
  <tedi-file-upload inputId="document" name="document" [files]="files" />
</tedi-form-field>

<!-- Tags: one of the files has isValid: false -->
<tedi-form-field>
  <label tedi-label for="documents-tags">Dokumendid</label>
  <tedi-file-upload inputId="documents-tags" name="documents" multiple error="Failiformaat ei vasta nõuetele" [files]="files" />
</tedi-form-field>

<!-- Read-only -->
<tedi-form-field>
  <label tedi-label for="documents-read-only">Dokumendid</label>
  <tedi-file-upload inputId="documents-read-only" name="documents" multiple readOnly [files]="files" />
</tedi-form-field>`,
      },
    },
  },
  render: () => ({
    props: {
      single: [{ id: "1", name: "taotlus_scan_lk_2.pdf" }],
      tags: [
        ...TAGS,
        { id: "5", name: "taotlus_scan_lk_1.pdf", isValid: false },
      ],
      readOnly: ["1", "2", "3", "4"].map((id) => ({
        id,
        name: "taotlus_scan_lk_1.pdf",
      })),
    },
    template: `
      <story-property-table property="Value type">
        <div class="story-property-table__value">
          <tedi-tag type="secondary">No value</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="value-none">Dokumendid</label>
            <tedi-file-upload inputId="value-none" name="file" />
          </tedi-form-field>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Single</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="value-single">Dokumendid</label>
            <tedi-file-upload inputId="value-single" name="file" [files]="single" />
          </tedi-form-field>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Tags</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="value-tags">Dokumendid</label>
            <tedi-file-upload inputId="value-tags" name="file" multiple error="Failiformaat ei vasta nõuetele" [files]="tags" />
          </tedi-form-field>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Read-only</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="value-read-only">Dokumendid</label>
            <tedi-file-upload inputId="value-read-only" name="file" multiple readOnly [files]="readOnly" />
          </tedi-form-field>
        </div>
      </story-property-table>
    `,
  }),
};

/**
 * Below the `md` breakpoint the field stacks on its own: its buttons move under
 * the files and fill its width.
 */
export const Responsiveness: Story = {
  // The phone frame is snapshotted as its own story, at a phone's width.
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      source: {
        language: "html",
        code: `<!-- No input needed: below the md breakpoint the field stacks on its own. -->
<tedi-form-field>
  <label tedi-label for="documents">Dokumendid</label>
  <tedi-file-upload inputId="documents" name="documents" multiple />
</tedi-form-field>`,
      },
    },
  },
  render: () => ({
    template: `
      <story-property-table property="Mode">
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Desktop</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__phone story-property-table__desktop-only">
            <tedi-form-field>
              <label tedi-label for="mode-desktop">Dokumendid</label>
              <tedi-file-upload inputId="mode-desktop" name="file" />
            </tedi-form-field>
          </div>
          <p tedi-text color="secondary" class="story-property-table__desktop-note">
            Open this story on a screen at least 768px wide to see the desktop layout.
          </p>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Mobile</tedi-tag>
        </div>
        <div>
          <story-mobile-frame
            storyId="tedi-ready-components-form-fileupload--responsiveness-mobile"
            title="FileUpload on a phone"
          />
        </div>
      </story-property-table>
    `,
  }),
};

/** The Mobile row of Responsiveness, which shows it in a phone-wide frame. */
export const ResponsivenessMobile: Story = {
  name: "Responsiveness – mobile",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen", chromatic: { viewports: [360] } },
  render: () => ({
    props: {
      files: ["1", "2", "3", "4", "5"].map((id) => ({
        id,
        name: "taotlus_scan_lk_1.pdf",
      })),
    },
    template: `
      <div [tediVerticalSpacing]="1">
        <tedi-form-field>
          <label tedi-label for="mobile-empty">Dokumendid</label>
          <tedi-file-upload inputId="mobile-empty" name="file" />
        </tedi-form-field>
        <tedi-form-field>
          <label tedi-label for="mobile-files">Dokumendid</label>
          <tedi-file-upload inputId="mobile-files" name="file" multiple [files]="files" />
        </tedi-form-field>
      </div>
    `,
  }),
};

export const States: Story = {
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-form-field>
  <label tedi-label for="documents">Dokumendid</label>
  <tedi-file-upload inputId="documents" name="documents" />
</tedi-form-field>

<tedi-form-field>
  <label tedi-label for="documents-error">Dokumendid</label>
  <tedi-file-upload inputId="documents-error" name="documents" error="Failiformaat ei vasta nõuetele" />
</tedi-form-field>

<tedi-form-field>
  <label tedi-label for="documents-success">Dokumendid</label>
  <tedi-file-upload inputId="documents-success" name="documents" success="Fail on üles laaditud" />
</tedi-form-field>

<tedi-form-field>
  <label tedi-label for="documents-disabled">Dokumendid</label>
  <tedi-file-upload inputId="documents-disabled" name="documents" disabled />
</tedi-form-field>`,
      },
    },
  },
  render: () => ({
    props: { STATES },
    template: `
      <story-property-table property="State">
        @for (state of STATES; track state.label) {
          <div class="story-property-table__value">
            <tedi-tag type="secondary">{{ state.label }}</tedi-tag>
          </div>
          <div>
            <tedi-form-field>
              <label tedi-label [for]="'state-' + state.label">Dokumendid</label>
              <tedi-file-upload
                [inputId]="'state-' + state.label"
                name="file"
                [disabled]="!!state.disabled"
                [error]="state.feedback === 'error' ? 'Failiformaat ei vasta nõuetele' : undefined"
                [success]="state.feedback === 'valid' ? 'Fail on üles laaditud' : undefined"
              />
            </tedi-form-field>
          </div>
        }
      </story-property-table>
    `,
  }),
};

const APPLICATION_TYPES = [
  { value: "benefit", label: "Toetuse taotlus" },
  { value: "service", label: "Teenuse taotlus" },
];

export const UsageExample: Story = {
  name: "Usage example",
  render: () => ({
    props: { APPLICATION_TYPES },
    template: `
      <div [tediVerticalSpacing]="1">
        <tedi-select
          inputId="usage-example-type"
          label="Taotluse tüüp"
          [options]="APPLICATION_TYPES"
          bindLabel="label"
          bindValue="value"
        />
        <tedi-form-field>
          <label tedi-label for="usage-example-files">Dokumendid</label>
          <tedi-file-upload inputId="usage-example-files" name="usage-example-files" multiple />
        </tedi-form-field>
      </div>
    `,
  }),
};

/**
 * `hint` is guidance of your own, added after the restrictions in the same
 * line. `[showRestrictions]="false"` hides only the restrictions: `hint` and
 * rejection errors still show.
 */
export const WithRestrictions: Story = {
  name: "With restrictions",
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-form-field>
  <label tedi-label for="hint-own">Dokumendid</label>
  <tedi-file-upload inputId="hint-own" name="documents" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" />
</tedi-form-field>

<tedi-form-field>
  <label tedi-label for="hint-extra">Dokumendid</label>
  <tedi-file-upload inputId="hint-extra" name="documents" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" hint="Lisa allkirjastatud avalduse koopia." />
</tedi-form-field>

<tedi-form-field>
  <label tedi-label for="hint-replaced">Dokumendid</label>
  <tedi-file-upload inputId="hint-replaced" name="documents" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" [showRestrictions]="false" hint="JPG, PNG, PDF suurusega kuni 1 MB." />
</tedi-form-field>`,
      },
    },
  },
  render: () => ({
    template: `
      <story-property-table property="Hint">
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Restrictions</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="hint-own">Dokumendid</label>
            <tedi-file-upload inputId="hint-own" name="documents" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" />
          </tedi-form-field>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Restrictions + hint</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="hint-extra">Dokumendid</label>
            <tedi-file-upload inputId="hint-extra" name="documents" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" hint="Lisa allkirjastatud avalduse koopia." />
          </tedi-form-field>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">showRestrictions: false + hint</tedi-tag>
        </div>
        <div>
          <tedi-form-field>
            <label tedi-label for="hint-replaced">Dokumendid</label>
            <tedi-file-upload inputId="hint-replaced" name="documents" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" [showRestrictions]="false" hint="JPG, PNG, PDF suurusega kuni 1 MB." />
          </tedi-form-field>
        </div>
      </story-property-table>
    `,
  }),
};

export const Loading: Story = {
  render: () => ({
    props: {
      files: [
        { id: "1", name: "report.pdf", isLoading: true },
        { id: "2", name: "report_1.pdf" },
      ],
    },
    template: `
      <tedi-form-field>
        <label tedi-label for="loading">Dokumendid</label>
        <tedi-file-upload inputId="loading" name="file" multiple [files]="files" />
      </tedi-form-field>
    `,
  }),
};

/**
 * The default: a file that fails `accept`, `maxSize` or `validator` is
 * discarded, and only the error under the field remains.
 */
export const DiscardingRejectedFiles: Story = {
  name: "Validation: discarding rejected files",
  render: () => ({
    props: { files: [{ id: "1", name: "taotlus_scan_lk_2.pdf" }] },
    template: `
      <tedi-form-field>
        <label tedi-label for="rejected-discarded">Dokumendid</label>
        <tedi-file-upload inputId="rejected-discarded" name="file" multiple accept=".pdf,.txt" [maxSize]="1024" [files]="files" storyRejectedFile="taotlus_scan_lk_1.png" />
      </tedi-form-field>
    `,
  }),
};

/**
 * With `keepRejectedFiles` a file that fails `accept`, `maxSize` or `validator`
 * stays in the list marked invalid, so the user can see which file failed and
 * remove it.
 */
export const KeepingRejectedFiles: Story = {
  name: "Validation: keeping rejected files",
  render: () => ({
    props: { files: [{ id: "1", name: "taotlus_scan_lk_2.pdf" }] },
    template: `
      <tedi-form-field>
        <label tedi-label for="rejected-kept">Dokumendid</label>
        <tedi-file-upload inputId="rejected-kept" name="file" multiple accept=".pdf,.txt" [maxSize]="1024" keepRejectedFiles [files]="files" storyRejectedFile="taotlus_scan_lk_1.png" />
      </tedi-form-field>
    `,
  }),
};

/**
 * Describe the validator's rule in `hint`; the field shows it after the allowed
 * types and size. When the story opens, it selects a `.png` with a space in its
 * name, which breaks two rules.
 */
export const WithValidator: Story = {
  name: "With validator",
  render: () => ({
    props: {
      noSpaces: (file: File) =>
        file.name.includes(" ") ? "Failinimes ei tohi olla tühikuid" : null,
    },
    template: `
      <tedi-form-field>
        <label tedi-label for="validator">Dokumendid</label>
        <tedi-file-upload
          inputId="validator"
          name="file"
          multiple
          accept=".pdf,.txt"
          [maxSize]="100 * 1024"
          [validator]="noSpaces"
          hint="Failinimes ei tohi olla tühikuid."
          storyRejectedFile="taotlus scan lk 1.png"
        />
      </tedi-form-field>
    `,
  }),
};

/**
 * Bind `files` two-way (`[(files)]`) to control the file list from the parent
 * component, for example to clear it after a successful upload. A one-way
 * binding only sets the initial list; later changes in the parent do not reach
 * the field.
 */
export const ControlledClearing: Story = {
  name: "Controlled clearing",
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => {
    const files = signal<FileUploadFile[]>([
      { id: "1", name: "report.pdf" },
      { id: "2", name: "report_1.pdf" },
      { id: "3", name: "report_2.pdf" },
    ]);

    return {
      props: {
        files,
        clear: () => files.set([]),
        names: () => files().map((file) => file.name),
      },
      template: `
        <tedi-row [cols]="1" [gapY]="3">
          <tedi-col>
            <tedi-form-field>
              <label tedi-label for="controlled">Dokumendid</label>
              <tedi-file-upload inputId="controlled" name="file" multiple [(files)]="files" />
            </tedi-form-field>
          </tedi-col>
          <tedi-col>
            <button tedi-button type="button" (click)="clear()">Clear files</button>
          </tedi-col>
          <tedi-col>
            <tedi-alert type="info" [showClose]="false">
              <pre tedi-text modifiers="small">{{ { files: names() } | json }}</pre>
            </tedi-alert>
          </tedi-col>
        </tedi-row>
      `,
    };
  },
};

/**
 * The field validates itself: with `keepRejectedFiles`, rejected files stay in
 * the value with `isValid: false` and the control fails with a `rejectedFiles`
 * error while one is listed. Still filter on `isValid` before uploading.
 *
 * Resetting the control clears the field, the rejection summary and the error
 * border, so the form can return the field to its starting state.
 */
export const WithReactiveForms: Story = {
  name: "With reactive forms",
  render: () => {
    const control = new FormControl<FileUploadFile[]>([], {
      nonNullable: true,
      validators: [Validators.required],
    });

    return {
      props: {
        control,
        reset: () => control.reset(),
        invalidCount: () =>
          control.value.filter((file) => file.isValid === false).length,
      },
      template: `
        <tedi-row [cols]="1" [gapY]="3">
          <tedi-col>
            <tedi-form-field>
              <label tedi-label for="reactive" [required]="true">Dokumendid</label>
              <tedi-file-upload inputId="reactive" name="file" multiple accept=".pdf,.txt" [maxSize]="1024 ** 2" keepRejectedFiles [formControl]="control" />
            </tedi-form-field>
          </tedi-col>
          <tedi-col>
            <button tedi-button type="button" variant="secondary" (click)="reset()">Reset form</button>
          </tedi-col>
          <tedi-col>
            <tedi-alert type="info" [showClose]="false">
              <pre tedi-text modifiers="small">{{
                {
                  files: control.value.length,
                  invalidFiles: invalidCount(),
                  touched: control.touched,
                  dirty: control.dirty,
                  invalid: control.invalid
                } | json
              }}</pre>
            </tedi-alert>
          </tedi-col>
        </tedi-row>
      `,
    };
  },
};

/**
 * The field paints its own surface and renders its own clear button, hint,
 * error and success text, so it works with no wrapper, and a sibling label
 * still names the add button. Wrap it in a `tedi-form-field` to lay out the
 * label and share `size` and `clearable` with it.
 */
export const Standalone: Story = {
  render: () => ({
    template: `
      <label tedi-label for="standalone">Dokumendid</label>
      <tedi-file-upload inputId="standalone" name="file" accept=".pdf" />
    `,
  }),
};
