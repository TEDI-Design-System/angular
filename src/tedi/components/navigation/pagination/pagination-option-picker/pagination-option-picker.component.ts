import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  signal,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import {
  CdkVirtualScrollViewport,
  ScrollingModule,
} from "@angular/cdk/scrolling";

export interface PaginationOptionPickerOption {
  /** Value emitted when this option is selected. */
  value: number;
  /** Visible label inside the row. */
  label: string;
  /** Full accessible name for the row's button. */
  ariaLabel: string;
}

const ITEM_SIZE_PX = 48;

/**
 * Option list shown in the mobile page-jump and page-size sheets of
 * `tedi-pagination`. Not exported publicly.
 */
@Component({
  selector: "tedi-pagination-option-picker",
  standalone: true,
  imports: [ScrollingModule],
  templateUrl: "./pagination-option-picker.component.html",
  styleUrl: "./pagination-option-picker.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: "tedi-pagination-option-picker",
  },
})
export class PaginationOptionPickerComponent implements AfterViewInit {
  /** Available options to choose from. */
  readonly options = input.required<PaginationOptionPickerOption[]>();
  /** Currently selected value — drives the active styling and scroll-into-view target. */
  readonly selectedValue = input.required<number>();

  /** Emits the chosen value. */
  readonly optionSelect = output<number>();

  protected readonly itemSize = ITEM_SIZE_PX;

  protected readonly ready = signal(false);

  private readonly viewport = viewChild.required(CdkVirtualScrollViewport);

  ngAfterViewInit(): void {
    const options = this.options();
    const selectedIndex = options.findIndex(
      (option) => option.value === this.selectedValue(),
    );

    if (selectedIndex < 0) {
      this.ready.set(true);
      return;
    }

    // The virtual scroll sizes its content a tick late, so wait for it before
    // scrolling. The list stays hidden until then to avoid a flash of page 1.
    const targetHeight = options.length * ITEM_SIZE_PX;
    let attempts = 0;

    const attempt = () => {
      const viewport = this.viewport();
      const scrollHeight = viewport.elementRef.nativeElement.scrollHeight;

      if (scrollHeight + 1 < targetHeight && attempts < 20) {
        attempts++;
        requestAnimationFrame(attempt);
        return;
      }

      viewport.checkViewportSize();

      const viewportSize = viewport.getViewportSize();
      const offset = Math.max(
        0,
        (selectedIndex + 0.5) * ITEM_SIZE_PX - viewportSize / 2,
      );

      viewport.scrollToOffset(offset, "auto");
      this.ready.set(true);
    };

    requestAnimationFrame(attempt);
  }

  protected trackByValue(
    _: number,
    option: PaginationOptionPickerOption,
  ): number {
    return option.value;
  }
}
