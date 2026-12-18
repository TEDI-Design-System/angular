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
import { formatFileSize } from "../../../utils/file.util";
import {
  exampleCard,
  ExampleCardComponent,
  ExampleStepsComponent,
  fieldWidth,
  FieldWidthComponent,
  PropertyTableComponent,
} from "../../../../../.storybook/story-property-table";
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
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { FormFieldComponent } from "../form-field/form-field.component";
import { SelectComponent } from "../select/select.component";
import { TextareaComponent } from "../textarea/textarea.component";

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

const FLOW_FILE: FileDropzoneFile = {
  id: "1",
  name: "Kodukülastusakt_Triin.pdf",
  size: 943_718,
};

const UPLOAD_FLOW = {
  uploading: [
    FLOW_FILE,
    { id: "2", name: "esitlus.mp4", size: 140_000_000, isLoading: true },
  ] as FileDropzoneFile[],
  added: [
    FLOW_FILE,
    { id: "2", name: "Kodukülastusakt_Triin_2.pdf", size: 1_258_291 },
  ] as FileDropzoneFile[],
};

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
        PropertyTableComponent,
        ExampleCardComponent,
        ExampleStepsComponent,
        FeedbackTextComponent,
        FieldWidthComponent,
        FormFieldComponent,
        SelectComponent,
        TextareaComponent,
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
        "What happens when a listed file is picked again: `skip` leaves the list alone, `rename` keeps both, `replace` swaps them. A single-file zone treats `rename` as `skip`.",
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
        "Whether the allowed types and maximum size (from `accept` and `maxSize`) are shown in the hint.",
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
    zoneClass: {
      description:
        "Class names for the drop zone alone, not its file list or messages. Use it to make the zone narrower while the files keep the full width.",
      control: "text",
      table: { category: "inputs", type: { summary: "string" } },
    },
    hint: {
      description:
        "Guidance of your own, shown after the restrictions in the same hint.",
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
  parameters: {
    controls: { disable: true },
    // The width and card a story is framed in are decorators, not markup a
    // consumer writes, so they stay out of "Show code".
    docs: { source: { excludeDecorators: true } },
  },
  render: (args) => ({
    props: { ...args },
    template: `<tedi-file-dropzone ${argsToTemplate(args)} />`,
  }),
} as Meta<FileDropzoneComponent>;

type Story = StoryObj<FileDropzoneComponent>;

export const Default: Story = {
  decorators: [fieldWidth],
  args: { maxSize: MAX_SIZE },
  parameters: { controls: { disable: false } },
};

export const Structure: Story = {
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-file-dropzone name="files" [maxSize]="30 * 1024 ** 2" />

<tedi-file-dropzone name="files" [maxSize]="30 * 1024 ** 2" [showRestrictions]="false" />

<!-- files: [{ id: "1", name: "Kodukülastusakt_Triin.pdf" }, …] -->
<tedi-file-dropzone name="files" [maxSize]="30 * 1024 ** 2" multiple [files]="files" />

<label tedi-label for="applications" [required]="true">Avalduse failid</label>
<tedi-file-dropzone inputId="applications" name="files" required [maxSize]="30 * 1024 ** 2" />`,
      },
    },
  },
  render: () => ({
    props: {
      maxSize: MAX_SIZE,
      attachments: [
        { id: "1", name: "Kodukülastusakt_Triin.pdf" },
        { id: "2", name: "Raport.pdf" },
        { id: "3", name: "Kokkuvõte.pdf" },
      ],
    },
    template: `
      <story-property-table property="Structure">
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Default</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <tedi-file-dropzone name="files" [maxSize]="maxSize" />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">showRestrictions: false</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <tedi-file-dropzone name="files" [maxSize]="maxSize" [showRestrictions]="false" />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Show attachments</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <tedi-file-dropzone name="files" [maxSize]="maxSize" multiple [files]="attachments" />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Show label</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <label tedi-label for="structure-label" [required]="true">Avalduse failid</label>
          <tedi-file-dropzone name="files" inputId="structure-label" required [maxSize]="maxSize" />
          </div>
        </div>
      </story-property-table>
    `,
  }),
};

export const WithAttachment: Story = {
  name: "With attachment",
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<!-- With attachments -->
<tedi-file-dropzone name="files" multiple accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" [files]="files" />

<!-- Discard rejected (the default): a rejected file is named in the error under the dropzone -->
<tedi-file-dropzone name="files" multiple accept=".pdf,.txt" [maxSize]="1024 ** 2" [files]="files" />

<!-- Keep rejected: a rejected file stays listed with its reason under its row -->
<tedi-file-dropzone name="files" multiple accept=".pdf,.txt" keepRejectedFiles [files]="files" />

<!-- With file size -->
<tedi-file-dropzone name="files" multiple showFileSize [files]="files" />

<!-- Attachment props: a file template composes each row -->
<tedi-file-dropzone name="files" multiple [maxSize]="200 * 1024 ** 2" [files]="files">
  <ng-template tediFileDropzoneFile let-file let-remove="remove" let-removeLabel="removeLabel" let-removeIcon="removeIcon" let-disabled="disabled">
    <tedi-attachment [name]="file.name" icon="description" [fileSize]="size(file.size)">
      @if (file.isLoading) {
        <tedi-progress-bar [value]="64" [ariaLabel]="file.name" />
      }
      <tedi-attachment-actions>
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
</tedi-file-dropzone>`,
      },
    },
  },
  render: () => ({
    props: {
      size: (bytes: number) => formatFileSize(bytes),
      reports: [
        { id: "1", name: "report.pdf" },
        { id: "2", name: "report_1.pdf" },
        { id: "3", name: "report_2.pdf" },
      ],
      discarded: [
        { id: "1", name: "Kodukülastusakt_Triin.pdf" },
        { id: "2", name: "Kodukülastusakt_Triin_2.pdf" },
      ],
      kept: [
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
      sized: [
        { id: "1", name: "arve_2026_06.pdf", size: 1_200_000 },
        { id: "2", name: "aastaaruanne_2025.pdf", size: 5_400_000 },
      ],
      withProgress: [
        { id: "1", name: "arve_2026_06.pdf", size: 1_200_000 },
        { id: "2", name: "aastaaruanne_2025.pdf", size: 5_400_000 },
        { id: "3", name: "esitlus.mp4", size: 140_000_000, isLoading: true },
      ],
    },
    template: `
      <story-property-table property="With attachment">
        <div class="story-property-table__value">
          <tedi-tag type="secondary">With attachments</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <tedi-file-dropzone name="files" multiple accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" [files]="reports" />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Discard rejected</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <tedi-file-dropzone name="files" multiple accept=".pdf,.txt" [maxSize]="1024 ** 2" [files]="discarded" storyRejectedDrop="Kodukülastusakt_Triin.png" />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Keep rejected</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <tedi-file-dropzone name="files" multiple accept=".pdf,.txt" keepRejectedFiles [files]="kept" />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">With file size</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <tedi-file-dropzone name="files" multiple showFileSize [files]="sized" />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Attachment props</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
          <tedi-file-dropzone name="files" multiple [maxSize]="200 * 1024 ** 2" [files]="withProgress">
            <ng-template tediFileDropzoneFile let-file let-remove="remove" let-removeLabel="removeLabel" let-removeIcon="removeIcon" let-disabled="disabled">
              <tedi-attachment [name]="file.name" icon="description" [fileSize]="size(file.size)">
                @if (file.isLoading) {
                  <tedi-progress-bar [value]="64" [ariaLabel]="file.name" />
                }
                <tedi-attachment-actions>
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
        </div>
      </story-property-table>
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
    docs: {
      source: {
        language: "html",
        code: `<tedi-file-dropzone name="files" [maxSize]="30 * 1024 ** 2" />

<tedi-file-dropzone name="files" [maxSize]="30 * 1024 ** 2" error="Fail on liiga suur. Valige mõni teine fail või vähendage suurust." />

<tedi-file-dropzone name="files" [maxSize]="30 * 1024 ** 2" disabled />`,
      },
    },
  },
  render: () => ({
    props: { STATES, maxSize: MAX_SIZE },
    template: `
      <story-property-table property="State">
        @for (state of STATES; track state.id) {
          <div class="story-property-table__value">
            <tedi-tag type="secondary">{{ state.label }}</tedi-tag>
          </div>
          <div>
            <div class="story-property-table__field">
              <tedi-file-dropzone
                [id]="state.id"
                [inputId]="state.id + '-input'"
                [maxSize]="maxSize"
                [disabled]="!!state.disabled"
                [error]="state.error"
                [storyDropOver]="!!state.dropOver"
              />
            </div>
          </div>
        }
      </story-property-table>
    `,
  }),
};

const SERVICES = [
  { value: "home-care", label: "Koduteenus" },
  { value: "personal-assistant", label: "Isikliku abistaja teenus" },
];

const SIZE_ERROR = "Fail ületab lubatud suuruse, üleslaadimine ebaõnnestus";

const USAGE_FILES: FileDropzoneFile[] = [
  {
    id: "1",
    name: "Kodukülastusakt_21.07.2024.pdf",
    isValid: false,
    error: SIZE_ERROR,
  },
  {
    id: "2",
    name: "Kodukülastusakt_21.07.2024.pdf",
    isValid: false,
    error: SIZE_ERROR,
  },
  { id: "3", name: "Kodukülastusakt_21.08.2024.pdf" },
  { id: "4", name: "Kodukülastusakt_21.08.2024.pdf" },
  { id: "5", name: "Kodukülastusakt_21.08.2024.pdf" },
];

/**
 * `zoneClass` puts a class of your own on the drop zone alone, so the zone can
 * be narrower than the file list. The class is yours to define: the snippet
 * shows the rule this example uses.
 */
export const UsageExample: Story = {
  name: "Usage example",
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<div [tediVerticalSpacing]="1">
  <p tedi-text modifiers="italic" color="secondary">
    <span tedi-text color="danger">*</span>Tärniga märgitud väljad on kohustuslikud
  </p>
  <tedi-select
    inputId="usage-example-service"
    label="Teenus"
    [required]="true"
    [options]="services"
    bindLabel="label"
    bindValue="value"
  />
  <tedi-form-field>
    <label tedi-label for="usage-example-description">Lühikirjeldus</label>
    <textarea tedi-textarea id="usage-example-description"></textarea>
  </tedi-form-field>
  <div>
    <label tedi-label for="usage-example-files" class="sr-only">Manused</label>
    <tedi-file-dropzone
      inputId="usage-example-files"
      multiple
      [maxSize]="30 * 1024 ** 2"
      [files]="files"
      zoneClass="usage-example-zone"
    />
  </div>
</div>

<!-- In your global stylesheet: half the form with a 16px gap, full width below md -->
<style>
  .usage-example-zone {
    width: calc(50% - var(--layout-grid-gutters-08));
  }

  @media (max-width: 767.98px) {
    .usage-example-zone {
      width: 100%;
    }
  }
</style>`,
      },
    },
  },
  render: () => ({
    props: { SERVICES, USAGE_FILES, maxSize: MAX_SIZE },
    // The consumer's global stylesheet, which Storybook scopes to the story:
    // the zone is inside the dropzone's template, so only here the rule has to
    // reach past the story's own markup.
    styles: [
      `
        :host ::ng-deep .usage-example-zone {
          width: calc(50% - var(--layout-grid-gutters-08));
        }

        @media (max-width: 767.98px) {
          :host ::ng-deep .usage-example-zone {
            width: 100%;
          }
        }
      `,
    ],
    template: `
      <div [tediVerticalSpacing]="1">
        <p tedi-text modifiers="italic" color="secondary">
          <span tedi-text color="danger">*</span>Tärniga märgitud väljad on kohustuslikud
        </p>
        <tedi-select
          inputId="usage-example-service"
          label="Teenus"
          [required]="true"
          [options]="SERVICES"
          bindLabel="label"
          bindValue="value"
        />
        <tedi-form-field>
          <label tedi-label for="usage-example-description">Lühikirjeldus</label>
          <textarea tedi-textarea id="usage-example-description"></textarea>
        </tedi-form-field>
        <div>
          <label tedi-label for="usage-example-files" class="sr-only">Manused</label>
          <tedi-file-dropzone
            inputId="usage-example-files"
            multiple
            [maxSize]="maxSize"
            [files]="USAGE_FILES"
            zoneClass="usage-example-zone"
          />
        </div>
      </div>
    `,
  }),
};

export const UploadFlow: Story = {
  name: "Upload flow",
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-file-dropzone name="files" multiple [maxSize]="30 * 1024 ** 2" />

<!-- Uploading: set isLoading on the file and show its progress in the file template -->
<tedi-file-dropzone name="files" multiple [maxSize]="30 * 1024 ** 2" [(files)]="files">
  <ng-template tediFileDropzoneFile let-file let-remove="remove" let-removeLabel="removeLabel" let-removeIcon="removeIcon">
    <tedi-attachment [name]="file.name" [fileSize]="size(file.size)">
      @if (file.isLoading) {
        <tedi-progress-bar [value]="progress" valuePosition="bottom" [ariaLabel]="file.name">
          <tedi-feedback-text text="Üleslaadimine" type="hint" />
        </tedi-progress-bar>
      }
      <!-- remove button in tedi-attachment-actions -->
    </tedi-attachment>
  </ng-template>
</tedi-file-dropzone>`,
      },
    },
  },
  render: () => ({
    props: { UPLOAD_FLOW, maxSize: MAX_SIZE, size: formatFileSize },
    template: `
      <story-example-steps>
        <li class="story-example-steps__step">
          <h4 tedi-text modifiers="h4" class="story-example-steps__title">1. Default</h4>
          <div class="story-example-steps__card">
            <story-field-width>
              <tedi-file-dropzone inputId="flow-default" multiple [maxSize]="maxSize" />
            </story-field-width>
          </div>
        </li>
        <li class="story-example-steps__step">
          <h4 tedi-text modifiers="h4" class="story-example-steps__title">2. Drop over</h4>
          <div class="story-example-steps__card">
            <story-field-width>
              <tedi-file-dropzone inputId="flow-drop-over" multiple [maxSize]="maxSize" [storyDropOver]="true" />
            </story-field-width>
          </div>
        </li>
        <li class="story-example-steps__step">
          <h4 tedi-text modifiers="h4" class="story-example-steps__title">3. Uploading</h4>
          <div class="story-example-steps__card">
            <story-field-width>
              <tedi-file-dropzone inputId="flow-uploading" multiple [maxSize]="maxSize" [files]="UPLOAD_FLOW.uploading">
                <ng-template tediFileDropzoneFile let-file let-remove="remove" let-removeLabel="removeLabel" let-removeIcon="removeIcon" let-disabled="disabled">
                  <tedi-attachment [name]="file.name" [fileSize]="size(file.size)">
                    @if (file.isLoading) {
                      <tedi-progress-bar [value]="64" valuePosition="bottom" [ariaLabel]="file.name">
                        <tedi-feedback-text text="Üleslaadimine" type="hint" />
                      </tedi-progress-bar>
                    }
                    <tedi-attachment-actions>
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
            </story-field-width>
          </div>
        </li>
        <li class="story-example-steps__step">
          <h4 tedi-text modifiers="h4" class="story-example-steps__title">4. Files added</h4>
          <div class="story-example-steps__card">
            <story-field-width>
              <tedi-file-dropzone inputId="flow-files-added" multiple showFileSize [maxSize]="maxSize" [files]="UPLOAD_FLOW.added" />
            </story-field-width>
          </div>
        </li>
      </story-example-steps>
    `,
  }),
};

/**
 * By default a rejected file is left out, and the dropzone says why in its
 * error. When the story opens, it adds a `.png`, which `accept` rejects.
 */
export const ValidationDiscardingRejectedFiles: Story = {
  name: "Validation: discarding rejected files",
  decorators: [fieldWidth, exampleCard],
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-file-dropzone name="files" multiple showFileSize accept=".pdf,.txt" [maxSize]="1024 ** 2" />`,
      },
    },
  },
  render: () => ({
    props: {
      files: [
        FLOW_FILE,
        { id: "2", name: "Kodukülastusakt_Triin_2.pdf", size: 1_258_291 },
      ] as FileDropzoneFile[],
    },
    template: `
      <tedi-file-dropzone
        inputId="file-dropzone-discarding"
        name="file-discarding"
        multiple
        showFileSize
        accept=".pdf,.txt"
        [maxSize]="1024 ** 2"
        [files]="files"
        storyRejectedDrop="Kodukülastusakt_Triin.png"
      />
    `,
  }),
};

/**
 * With `keepRejectedFiles`, a rejected file stays in the list with its reason,
 * ahead of the others, until the user removes it.
 */
export const ValidationKeepingRejectedFiles: Story = {
  name: "Validation: keeping rejected files",
  decorators: [fieldWidth, exampleCard],
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<tedi-file-dropzone name="files" multiple showFileSize accept=".pdf,.txt" keepRejectedFiles />`,
      },
    },
  },
  render: () => ({
    props: {
      files: [
        FLOW_FILE,
        {
          id: "5",
          name: "Kodukülastusakt_Triin_4.pdf",
          isValid: false,
          error: "Fail on liiga suur",
        },
        { id: "2", name: "Kodukülastusakt_Triin_2.pdf", size: 1_258_291 },
        { id: "3", name: "Kodukülastusakt_Triin_3.pdf", size: 943_718 },
        {
          id: "4",
          name: "Kodukülastusakt_Triin.png",
          isValid: false,
          error: "Failiformaat ei ole lubatud",
        },
      ] as FileDropzoneFile[],
    },
    template: `
      <tedi-file-dropzone
        inputId="file-dropzone-keeping"
        name="file-keeping"
        multiple
        showFileSize
        accept=".pdf,.txt"
        keepRejectedFiles
        [files]="files"
      />
    `,
  }),
};

/**
 * Describe the validator's rule in `hint`; the dropzone shows it after the
 * allowed types and size. When the story opens, it adds a `.png` with a space
 * in its name, which breaks two rules.
 */
export const WithValidator: Story = {
  name: "With validator",
  decorators: [fieldWidth, exampleCard],
  render: () => ({
    props: {
      files: [],
      noSpaces: (file: File) =>
        file.name.includes(" ") ? "Failinimes ei tohi olla tühikuid" : null,
    },
    template: `
      <tedi-file-dropzone
        inputId="file-dropzone-validator"
        name="file-validator"
        multiple
        keepRejectedFiles
        accept=".pdf,.txt"
        [maxSize]="100 * 1024"
        [validator]="noSpaces"
        hint="Failinimes ei tohi olla tühikuid."
        [files]="files"
        storyRejectedDrop="taotlus scan lk 1.png"
      />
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
        code: `<tedi-file-dropzone inputId="hint-own" name="files" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" />

<tedi-file-dropzone inputId="hint-extra" name="files" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" hint="Lisa allkirjastatud avalduse koopia." />

<tedi-file-dropzone inputId="hint-replaced" name="files" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" [showRestrictions]="false" hint="JPG, PNG, PDF suurusega kuni 1 MB." />`,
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
          <div class="story-property-table__field">
            <tedi-file-dropzone inputId="hint-own" name="files" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">Restrictions + hint</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
            <tedi-file-dropzone inputId="hint-extra" name="files" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" hint="Lisa allkirjastatud avalduse koopia." />
          </div>
        </div>
        <div class="story-property-table__value">
          <tedi-tag type="secondary">showRestrictions: false + hint</tedi-tag>
        </div>
        <div>
          <div class="story-property-table__field">
            <tedi-file-dropzone inputId="hint-replaced" name="files" accept=".jpg,.png,.pdf" [maxSize]="1024 ** 2" [showRestrictions]="false" hint="JPG, PNG, PDF suurusega kuni 1 MB." />
          </div>
        </div>
      </story-property-table>
    `,
  }),
};

/**
 * Bind `files` two-way (`[(files)]`) to control the file list from the parent
 * component, for example to clear it after a successful upload.
 */
export const ControlledClearing: Story = {
  name: "Controlled clearing",
  decorators: [fieldWidth],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => ({
    props: {
      maxSize: MAX_SIZE,
      files: [
        { id: "1", name: "Kodukülastusakt_Triin.pdf" },
        { id: "2", name: "Kodukülastusakt_Triin_2.pdf" },
        { id: "3", name: "Kodukülastusakt_Triin_3.pdf" },
      ] as FileDropzoneFile[],
      names: (files: FileDropzoneFile[]) => files.map((file) => file.name),
    },
    template: `
      <div [tediVerticalSpacing]="1">
        <tedi-file-dropzone
          inputId="file-dropzone-controlled"
          name="file-controlled"
          multiple
          [maxSize]="maxSize"
          [(files)]="files"
        />
        <div>
          <button tedi-button type="button" (click)="files = []">Clear files</button>
        </div>
        <pre>{{ { files: names(files) } | json }}</pre>
      </div>
    `,
  }),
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
  decorators: [fieldWidth],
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
      `,
    };
  },
};
