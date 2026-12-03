import {
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  input,
} from "@angular/core";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { CommonModule } from "@angular/common";
import {
  argsToTemplate,
  Meta,
  moduleMetadata,
  StoryObj,
} from "@storybook/angular";
import { FileDropzoneComponent } from "./file-dropzone.component";
import { FileDropzoneFileDirective } from "./file-dropzone-file.directive";
import { FileDropzoneFile } from "./file-dropzone.types";
import { AlertComponent } from "../../notifications/alert/alert.component";
import { AttachmentComponent } from "../../helpers/attachment/attachment.component";
import { AttachmentActionsComponent } from "../../helpers/attachment/attachment-actions.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { ColComponent } from "../../helpers/grid/col/col.component";
import { RowComponent } from "../../helpers/grid/row/row.component";
import { IconComponent } from "../../base/icon/icon.component";
import { ProgressBarComponent } from "../../loader/progress-bar/progress-bar.component";
import { TextComponent } from "../../base/text/text.component";
import { LabelComponent } from "../../content/label/label.component";
import { TooltipComponent } from "../../overlay/tooltip/tooltip.component";
import { TooltipTriggerComponent } from "../../overlay/tooltip/tooltip-trigger/tooltip-trigger.component";
import { TooltipContentComponent } from "../../overlay/tooltip/tooltip-content/tooltip-content.component";
import { TagComponent } from "../../tags/tag/tag.component";
import { VerticalSpacingDirective } from "../../../directives/vertical-spacing/vertical-spacing.directive";

const MAX_SIZE = 30 * 1024 ** 2;

const STATES = [
  { id: "Default", label: "Default" },
  { id: "Hover", label: "Hover" },
  { id: "Active", label: "Active" },
  { id: "Focus", label: "Focus" },
  { id: "DropOver", label: "Drop over", dropOver: true },
  {
    id: "Error",
    label: "Error",
    error: "Fail on liiga suur. Valige mõni teine fail või vähendage suurust.",
  },
  { id: "Disabled", label: "Disabled", disabled: true },
];

const UPLOAD_FLOW: {
  label: string;
  examples: { dropOver?: boolean; files: FileDropzoneFile[] }[];
}[] = [
  { label: "Default", examples: [{ files: [] }] },
  { label: "Adding files", examples: [{ dropOver: true, files: [] }] },
  {
    label: "Files added",
    examples: [
      {
        files: [
          { id: "1", name: "Kodukülastusakt_Triin.pdf" },
          { id: "2", name: "Kodukülastusakt_Triin_2.pdf" },
        ],
      },
      {
        files: [
          {
            id: "1",
            name: "Kodukülastusakt_Triin.pdf",
            isValid: false,
            error: "Failiformaat ei ole lubatud",
          },
          { id: "2", name: "Kodukülastusakt_Triin_2.pdf" },
          { id: "3", name: "Kodukülastusakt_Triin_3.pdf" },
          { id: "4", name: "Kodukülastusakt_Triin.png" },
        ],
      },
    ],
  },
];

/**
 * `drop-over` is live drag state, not an input — the showcase row has to raise a
 * real `dragenter` carrying files for the dropzone to react to it.
 */
@Directive({ selector: "[storyDropOver]", standalone: true })
class StoryDropOverDirective implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly storyDropOver = input(false);

  ngAfterViewInit(): void {
    if (!this.storyDropOver()) return;

    const zone = this.host.nativeElement.querySelector(
      ".tedi-file-dropzone__zone",
    );
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File([""], "example.pdf"));
    zone?.dispatchEvent(
      new DragEvent("dragenter", {
        dataTransfer,
        bubbles: true,
        cancelable: true,
      }),
    );
  }
}

/**
 * Lets a story show the summary the dropzone writes for itself, by actually
 * dropping a file it will reject. A hardcoded `error` would stay on screen
 * after the user has fixed the selection.
 */
@Directive({ selector: "[storyRejectedDrop]", standalone: true })
class StoryRejectedDropDirective implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly storyRejectedDrop = input<string>();

  ngAfterViewInit(): void {
    const name = this.storyRejectedDrop();
    if (!name) return;

    const zone = this.host.nativeElement.querySelector(
      ".tedi-file-dropzone__zone",
    );
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File([""], name));
    ["dragenter", "dragover", "drop"].forEach((type) =>
      zone?.dispatchEvent(
        new DragEvent(type, { dataTransfer, bubbles: true, cancelable: true }),
      ),
    );
  }
}

/**
 * <a href="https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-Ready-2.114.107?node-id=12457-128384&m=dev" target="_blank">Figma ↗</a><br />
 * <a href="https://www.tedi.ee/1ee8444b7/p/70876f-file-dropzone" target="_blank">Zeroheight ↗</a>
 */
export default {
  title: "TEDI-Ready/Components/Form/FileDropzone",
  component: FileDropzoneComponent,
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        ReactiveFormsModule,
        FileDropzoneFileDirective,
        AlertComponent,
        AttachmentComponent,
        AttachmentActionsComponent,
        ButtonComponent,
        ProgressBarComponent,
        IconComponent,
        RowComponent,
        ColComponent,
        TextComponent,
        LabelComponent,
        TooltipComponent,
        TooltipTriggerComponent,
        TooltipContentComponent,
        TagComponent,
        VerticalSpacingDirective,
        StoryDropOverDirective,
        StoryRejectedDropDirective,
      ],
    }),
  ],
  argTypes: {
    files: {
      description:
        "Files held by the dropzone, and the value written by `formControl` / `ngModel`.",
      control: "object",
      table: {
        category: "inputs",
        type: { summary: "FileDropzoneFile[]" },
        defaultValue: { summary: "[]" },
      },
    },
    inputId: {
      description: "Id of the file input, generated when not set.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    name: {
      description: "`name` attribute of the file input.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    instructions: {
      description:
        "The sentence inside the dropzone, falling back to the translated `file-dropzone.instructions`. Not the field's label.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    required: {
      description:
        "Announces the field as required; pair it with a visible `tedi-label` marked `[required]`, which draws the asterisk.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    accept: {
      description:
        "Allowed file types as comma-separated extensions and MIME types (`.pdf`, `image/*`).",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    maxSize: {
      description: "Largest accepted file size, in bytes.",
      control: "number",
      table: { category: "inputs", type: { summary: "number" } },
    },
    validator: {
      description:
        "A rule of your own for each selected file, returning the reason it is rejected or nothing to accept it.",
      control: false,
      table: {
        category: "inputs",
        type: { summary: "(file: File) => string | null | undefined" },
      },
    },
    multiple: {
      description:
        "Whether more than one file can be held at a time. Left unset it follows `uploadFolder`, since a folder arrives as the files inside it.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "undefined (follows uploadFolder)" },
      },
    },
    duplicates: {
      description:
        "What happens when a listed file is picked again: `skip` leaves the list alone, `rename` keeps both, `replace` swaps them. A single-file zone always skips.",
      control: "inline-radio",
      options: ["skip", "rename", "replace"],
      table: {
        category: "inputs",
        type: { summary: '"skip" | "rename" | "replace"' },
        defaultValue: { summary: '"skip"' },
      },
    },
    uploadFolder: {
      description:
        "Lets the user pick a whole folder, which the browser hands over as the files inside it — so this turns `multiple` on unless you set it yourself.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    keepRejectedFiles: {
      description:
        "Keeps rejected files in the list, each carrying its own reason, unless one would replace a valid file in a single-file zone.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    showRestrictions: {
      description:
        "Whether the allowed types and maximum size are summarised in the hint below the dropzone.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    showFileSize: {
      description: "Whether each file's size is shown next to its name.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    hint: {
      description:
        "Guidance of your own, shown after the allowed types and maximum size.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    error: {
      description:
        "An error of your own, added to the dropzone's error text after its own rejection message.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    success: {
      description:
        "A success message, shown only while the dropzone has no error.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    disabled: {
      description:
        "Disables the dropzone from a parent template, combined with the reactive-forms disabled state.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    invalid: {
      description:
        "Marks the dropzone as invalid, on top of the state derived from the bound control and from rejected files.",
      control: "boolean",
      table: {
        category: "inputs",
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    fileRemove: {
      description:
        "Emits each file that leaves the list, whether removed or replaced by a selection, so its upload can be aborted.",
      table: { category: "outputs", type: { summary: "FileDropzoneFile" } },
    },
    filesChange: {
      description: "Emits the new list whenever files are added or removed.",
      table: { category: "outputs", type: { summary: "FileDropzoneFile[]" } },
    },
  },
  args: {
    name: "file-dropzone",
  },
  parameters: { controls: { disable: true } },
  render: (args) => ({
    props: { ...args },
    template: `
      <div style="max-width: 420px">
        <tedi-file-dropzone ${argsToTemplate(args)} />
      </div>
    `,
  }),
} as Meta<FileDropzoneComponent>;

type Story = StoryObj<FileDropzoneComponent>;

export const Default: Story = {
  args: { maxSize: MAX_SIZE },
  parameters: { controls: { disable: false } },
};

/**
 * Label the dropzone with a sibling `tedi-label` whose `for` matches `inputId`,
 * not by wrapping it in `tedi-form-field`. A required dropzone needs a visible
 * label marked `[required]`.
 */
export const WithLabel: Story = {
  name: "With label",
  args: { inputId: "avaldus", maxSize: MAX_SIZE, required: true },
  render: (args) => ({
    props: { ...args },
    template: `
      <div style="max-width: 420px">
        <label tedi-label for="avaldus" [required]="true">Avalduse failid</label>
        <tedi-file-dropzone ${argsToTemplate(args)} />
      </div>
    `,
  }),
};

export const States: Story = {
  parameters: {
    // The states live on the drop zone, not on the component host, and the addon
    // only rewrites a pseudo-class to a class on the styled element itself — so
    // every selector has to reach the zone. It is also the focusable element:
    // the file input is `display: none` and out of the tab order.
    pseudo: {
      hover: "#Hover .tedi-file-dropzone__zone",
      active: "#Active .tedi-file-dropzone__zone",
      focusVisible: "#Focus .tedi-file-dropzone__zone",
    },
  },
  render: () => ({
    props: { STATES, maxSize: MAX_SIZE },
    template: `
      <tedi-row class="example-list" [cols]="1">
        @for (state of STATES; track state.id) {
          <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center" class="padding-14-16" [class.border-bottom]="!$last">
            <tedi-col width="1">
              <tedi-tag type="secondary">{{ state.label }}</tedi-tag>
            </tedi-col>
            <tedi-col width="5">
              <div style="max-width: 420px">
                <tedi-file-dropzone
                  [id]="state.id"
                  [inputId]="state.id + '-input'"
                  [maxSize]="maxSize"
                  [disabled]="!!state.disabled"
                  [error]="state.error"
                  [storyDropOver]="!!state.dropOver"
                />
              </div>
            </tedi-col>
          </tedi-row>
        }
      </tedi-row>
    `,
  }),
};

export const UploadFlow: Story = {
  name: "Upload flow",
  render: () => ({
    props: { UPLOAD_FLOW, maxSize: MAX_SIZE },
    template: `
      <tedi-row class="example-list" [cols]="1">
        @for (step of UPLOAD_FLOW; track step.label; let stepIndex = $index) {
          <tedi-row cols="1" [sm]="{ cols: 6 }" alignItems="center" class="padding-14-16" [class.border-bottom]="!$last">
            <tedi-col width="1">
              <tedi-tag type="secondary">{{ step.label }}</tedi-tag>
            </tedi-col>
            <tedi-col width="5">
              <div style="max-width: 420px" [tediVerticalSpacing]="1">
                @for (example of step.examples; track $index) {
                  <tedi-file-dropzone
                    [inputId]="'flow-' + stepIndex + '-' + $index"
                    multiple
                    [maxSize]="maxSize"
                    [files]="example.files"
                    [storyDropOver]="!!example.dropOver"
                  />
                }
              </div>
            </tedi-col>
          </tedi-row>
        }
      </tedi-row>
    `,
  }),
};

/**
 * `accept` and `maxSize` are summarised in a hint below the dropzone, and
 * `hint` adds guidance of your own after them. Set `showRestrictions` to
 * `false` when the same information is already shown elsewhere.
 */
export const WithHint: Story = {
  name: "With hint",
  args: {
    accept: ".jpg,.png,.pdf",
    maxSize: 1024 ** 2,
    hint: "Lisa allkirjastatud avalduse koopia.",
  },
};

export const Multiple: Story = {
  args: {
    multiple: true,
    accept: ".jpg,.png,.pdf",
    maxSize: 1024 ** 2,
    files: [
      { id: "1", name: "report.pdf" },
      { id: "2", name: "report_1.pdf" },
      { id: "3", name: "report_2.pdf" },
    ],
  },
};

/**
 * The default. A rejected file is discarded, so only the files that passed
 * remain and the failure is reported once under the dropzone, which turns its
 * border red.
 */
export const DiscardingRejectedFiles: Story = {
  name: "Validation: discarding rejected files",
  args: {
    accept: ".pdf,.txt",
    maxSize: 1024 ** 2,
    multiple: true,
    keepRejectedFiles: false,
    files: [
      { id: "1", name: "Kodukülastusakt_Triin.pdf" },
      { id: "2", name: "Kodukülastusakt_Triin_2.pdf" },
    ],
  },
  render: (args) => ({
    props: { ...args },
    template: `
      <div style="max-width: 420px">
        <tedi-file-dropzone ${argsToTemplate(args)} storyRejectedDrop="Kodukülastusakt_Triin.png" />
      </div>
    `,
  }),
};

/**
 * The value keeps every rejected file, marked `isValid: false`, and in arrival
 * order — only the display puts them first. A bound control fails while one is
 * listed, but that does not stop a submit handler: check validity yourself and
 * skip the files marked `isValid: false`.
 */
export const KeepingRejectedFiles: Story = {
  name: "Validation: keeping rejected files",
  args: {
    multiple: true,
    keepRejectedFiles: true,
    accept: ".pdf,.txt",
    files: [
      { id: "1", name: "Kodukülastusakt_Triin.pdf" },
      {
        id: "5",
        name: "Kodukülastusakt_Triin_4.pdf",
        isValid: false,
        error: "Fail on liiga suur",
      },
      { id: "2", name: "Kodukülastusakt_Triin_2.pdf" },
      { id: "3", name: "Kodukülastusakt_Triin_3.pdf" },
      {
        id: "4",
        name: "Kodukülastusakt_Triin.png",
        isValid: false,
        error: "Failiformaat ei ole lubatud",
      },
    ],
  },
};

/**
 * Describe the validator's rule in `hint`; the dropzone shows it after the
 * allowed types. Pick a file with a space in its name to try it.
 */
export const WithValidator: Story = {
  name: "With validator",
  render: () => ({
    props: {
      files: [],
      noSpaces: (file: File) =>
        file.name.includes(" ") ? "Failinimes ei tohi olla tühikuid" : null,
    },
    template: `
      <div style="max-width: 420px">
        <tedi-file-dropzone
          multiple
          keepRejectedFiles
          accept=".pdf,.txt"
          [validator]="noSpaces"
          hint="Failinimes ei tohi olla tühikuid."
          [files]="files"
        />
      </div>
    `,
  }),
};

export const WithFileSize: Story = {
  name: "With file size",
  args: {
    multiple: true,
    showFileSize: true,
    files: [
      { id: "1", name: "arve_2026_06.pdf", size: 1_200_000 },
      { id: "2", name: "aastaaruanne_2025.pdf", size: 5_400_000 },
    ],
  },
};

/**
 * An `*tediFileDropzoneFile` template replaces the built-in attachment row. It
 * receives each file along with `remove`, `removeLabel` and `removeIcon`, so a
 * custom row can carry the same remove control as the built-in one while
 * composing anything `tedi-attachment` supports — a leading icon, a progress
 * bar, per-file feedback, extra actions.
 *
 * Ordering stays with the dropzone: rejected files lead the list whichever
 * template renders them.
 */
export const WithCustomFileTemplate: Story = {
  name: "With custom file template",
  render: () => {
    const files: FileDropzoneFile[] = [
      { id: "1", name: "arve_2026_06.pdf", size: 1_200_000 },
      { id: "2", name: "aastaaruanne_2025.pdf", size: 24_500, isValid: false },
      { id: "3", name: "esitlus.mp4", size: 140_000_000, isLoading: true },
    ];

    return {
      props: { files, progress: 64 },
      template: `
      <div style="max-width: 420px">
        <tedi-file-dropzone multiple [files]="files" accept=".pdf,.mp4">
          <ng-template tediFileDropzoneFile let-file let-remove="remove" let-removeLabel="removeLabel" let-removeIcon="removeIcon" let-disabled="disabled">
            <tedi-attachment
              [name]="file.name"
              icon="description"
              [error]="file.isValid === false ? 'Fail on liiga suur. Lubatud on failid suurusega kuni 1 MB' : undefined"
            >
              @if (file.isLoading) {
                <tedi-progress-bar [value]="progress" [ariaLabel]="file.name" />
              }
              <tedi-attachment-actions>
                @if (file.isValid !== false && !file.isLoading) {
                  <tedi-tooltip>
                    <tedi-tooltip-trigger [interactive]="false">
                      <button tedi-button variant="neutral" [attr.aria-label]="'Laadi alla ' + file.name">
                        <tedi-icon name="download" [size]="18" color="inherit" />
                      </button>
                    </tedi-tooltip-trigger>
                    <tedi-tooltip-content>Laadi alla {{ file.name }}</tedi-tooltip-content>
                  </tedi-tooltip>
                }
                <tedi-tooltip>
                  <tedi-tooltip-trigger [interactive]="false">
                    <button tedi-button variant="neutral" [disabled]="disabled" [attr.aria-label]="removeLabel" (click)="remove()">
                      <tedi-icon [name]="removeIcon" [size]="18" color="inherit" />
                    </button>
                  </tedi-tooltip-trigger>
                  <tedi-tooltip-content>{{ removeLabel }}</tedi-tooltip-content>
                </tedi-tooltip>
              </tedi-attachment-actions>
            </tedi-attachment>
          </ng-template>
        </tedi-file-dropzone>
      </div>
      `,
    };
  },
};

/**
 * Rejected files stay in the value with `isValid: false`, so the control holds
 * what the user picked rather than a silently filtered subset. The dropzone
 * validates itself, so the control fails with a `rejectedFiles` error while one
 * is listed — no validator of your own needed. Still filter on `isValid` before
 * uploading.
 */
export const WithReactiveForms: Story = {
  name: "With reactive forms",
  render: () => {
    const control = new FormControl<FileDropzoneFile[]>([], {
      nonNullable: true,
      validators: [Validators.required],
    });

    return {
      props: {
        control,
        invalidCount: () =>
          control.value.filter((file) => file.isValid === false).length,
      },
      template: `
        <div style="max-width: 420px">
        <tedi-row [cols]="1" [gapY]="3">
          <tedi-col>
            <tedi-file-dropzone
              multiple
              keepRejectedFiles
              accept=".pdf,.txt"
              [maxSize]="1024 ** 2"
              [formControl]="control"
            />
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
        </div>
      `,
    };
  },
};
