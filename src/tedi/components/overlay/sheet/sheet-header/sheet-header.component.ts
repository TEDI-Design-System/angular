import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  afterRenderEffect,
  signal,
  inject,
  input,
  OnDestroy,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { TediTranslationService } from "../../../../services/translation/translation.service";
import { IconComponent } from "../../../base/icon/icon.component";
import {
  HeadingModifiers,
  TextComponent,
} from "../../../base/text/text.component";
import { ClosingButtonComponent } from "../../../buttons/closing-button/closing-button.component";
import { ButtonComponent } from "../../../buttons/button/button.component";
import { CollapseButtonComponent } from "../../../buttons/collapse-button/collapse-button.component";
import { SheetComponent } from "../sheet.component";

export type SheetHeaderVariant = "brand" | "default";
export type SheetHeaderTitlePosition = "start" | "center";
export type SheetHeaderHeadingLevel = HeadingModifiers;

/**
 * Sheet header. Project leading content with `tedi-sheet-header-start`,
 * trailing content with `tedi-sheet-header-end`, and extra icon buttons
 * (between the collapse and close buttons) with `tedi-sheet-header-actions`.
 * An element with the `tedi-sheet-header-content` attribute replaces the whole layout.
 */
@Component({
  standalone: true,
  selector: "tedi-sheet-header",
  imports: [
    NgTemplateOutlet,
    TextComponent,
    IconComponent,
    ButtonComponent,
    ClosingButtonComponent,
    CollapseButtonComponent,
  ],
  templateUrl: "./sheet-header.component.html",
  styleUrl: "../sheet.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[class]": "'tedi-sheet-header tedi-sheet-header--' + variant()",
    "[class.tedi-sheet-header--center]":
      "titlePosition() === 'center' && !docked()",
    "[class.tedi-sheet-header--multiple]": "!!sheet.navigation() && !docked()",
    "[class.tedi-sheet-header--docked]": "docked()",
    "[class.tedi-sheet-header--docked-center]": "dockedLayout() === 'center'",
  },
})
export class SheetHeaderComponent implements OnDestroy {
  /** Title. Labels the sheet dialog. */
  readonly title = input<string>();

  /**
   * Heading level of the title. It always looks like an H6; set the level
   * that fits the page's heading outline.
   * @default h3
   */
  readonly headingLevel = input<SheetHeaderHeadingLevel>("h3");

  /**
   * `brand` is a brand-blue header with white content.
   * @default default
   */
  readonly variant = input<SheetHeaderVariant>("default");

  /**
   * Title alignment. With `center`, the start content and buttons stay at the edges.
   * @default start
   */
  readonly titlePosition = input<SheetHeaderTitlePosition>("start");

  /**
   * Show a button that collapses the sheet to its header.
   * @default false
   */
  readonly collapsible = input(false, { transform: booleanAttribute });

  /**
   * Show the close button. While the sheet is docked in a group it is hidden unless `dockedCloseButton` is set.
   * @default false
   */
  readonly closeButton = input(false, { transform: booleanAttribute });

  /**
   * Keep the close button while the sheet is docked in a group. Hidden by default, so the user expands the
   * sheet and sees its content before closing it. Only applies with `closeButton`.
   * @default false
   */
  readonly dockedCloseButton = input(false, { transform: booleanAttribute });

  protected readonly sheet = inject(SheetComponent);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly translationService = inject(TediTranslationService);

  /** Whether an element with `tedi-sheet-header-content` is projected. */
  protected readonly customContent = signal(false);

  private readonly expandLabel = this.translationService.track("sheet.expand");
  private readonly collapseLabel =
    this.translationService.track("sheet.collapse");

  /** Docked in a group: one row laid out by `titlePosition`, with the arrows on the outside. */
  protected readonly docked = computed(
    () =>
      !!this.sheet.navigation() &&
      this.sheet.collapsed() &&
      !this.customContent(),
  );

  protected readonly dockedLayout = computed(() =>
    this.docked() ? this.titlePosition() : null,
  );

  protected readonly collapseToggleLabel = computed(() =>
    this.sheet.collapsed() ? this.expandLabel() : this.collapseLabel(),
  );
  protected readonly previousLabel =
    this.translationService.track("sheet.previous");
  protected readonly nextLabel = this.translationService.track("sheet.next");
  protected readonly positionId = this.sheet.titleId + "-position";

  private readonly collapseToggle = viewChild("collapseToggle", {
    read: ElementRef<HTMLElement>,
  });

  /** Set when the collapse button switches the header between the docked and expanded layouts. */
  private refocusCollapseToggle = false;

  constructor() {
    // Docking switches the header layout, which recreates the collapse button; keep focus on it.
    afterRenderEffect(() => {
      const toggle = this.collapseToggle()?.nativeElement;
      if (!toggle || !this.refocusCollapseToggle) return;
      this.refocusCollapseToggle = false;
      toggle.focus({ preventScroll: true });
    });

    afterRenderEffect(() =>
      this.customContent.set(
        !!this.host.nativeElement.querySelector(
          ":scope > [tedi-sheet-header-content]",
        ),
      ),
    );

    effect(() =>
      this.sheet.hasTitle.set(!!this.title() && !this.customContent()),
    );
  }

  protected toggleCollapsed(open: boolean): void {
    // Only a grouped header switches layout.
    this.refocusCollapseToggle =
      !!this.sheet.navigation() && !this.customContent();
    this.sheet.collapsed.set(!open);
  }

  ngOnDestroy(): void {
    this.sheet.hasTitle.set(false);
  }
}
