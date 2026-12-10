import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  ViewEncapsulation,
} from "@angular/core";

export type SpinnerSize = 8 | 10 | 12 | 16 | 18 | 24 | 36 | 48;
export type SpinnerColor = "primary" | "secondary";

const VIEWBOX_SIZE = 44;

@Component({
  selector: "tedi-spinner",
  standalone: true,
  templateUrl: "./spinner.component.html",
  styleUrl: "./spinner.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "classes()",
    role: "status",
    "aria-live": "polite",
    "[attr.aria-label]": "label() ? label() : null",
    "[attr.aria-hidden]": "!label()",
  },
})
export class SpinnerComponent {
  /**
   * Size of the spinner in px.
   * @default 16
   */
  size = input<SpinnerSize>(16);
  /**
   * Specifies the color theme of the spinner.
   * The color should meet accessibility standards for color contrast.
   * @default primary
   */
  color = input<SpinnerColor>("primary");
  /**
   * Provides a text label for screen readers to announce the spinner's purpose or status.
   */
  label = input<string>();

  private readonly strokeWidthPx: Record<SpinnerSize, number> = {
    8: 1,
    10: 1,
    12: 1.5,
    16: 2,
    18: 2,
    24: 2.5,
    36: 3,
    48: 4,
  };

  strokeWidth = computed(
    () => (this.strokeWidthPx[this.size()] * VIEWBOX_SIZE) / this.size(),
  );
  r = computed(() => (VIEWBOX_SIZE - this.strokeWidth()) / 2);

  classes = computed(() => {
    const classList = [
      "tedi-spinner",
      `tedi-spinner--size-${this.size()}`,
      `tedi-spinner--color-${this.color()}`,
    ];

    return classList.join(" ");
  });
}
