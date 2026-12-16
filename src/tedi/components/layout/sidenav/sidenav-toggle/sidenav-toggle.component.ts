import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  HostListener,
  inject,
  input,
  ViewEncapsulation,
} from "@angular/core";
import { IconComponent } from "../../../base/icon/icon.component";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";
import { TediTranslationService } from "../../../../services/translation/translation.service";

@Component({
  selector: "button[tedi-sidenav-toggle]",
  standalone: true,
  templateUrl: "./sidenav-toggle.component.html",
  styleUrl: "./sidenav-toggle.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [IconComponent],
  host: {
    "[class]": "classes()",
    "[attr.aria-label]": "showLabel() ? null : resolvedLabel()",
    "[attr.aria-expanded]": "sidenavService.isMobileOpen()",
  },
})
export class SideNavToggleComponent {
  /**
   * Shows the label below the icon.
   * @default false
   */
  showLabel = input(false, { transform: booleanAttribute });
  /** Label text; defaults to the `sidenav.toggle` translation. */
  label = input<string>();

  sidenavService = inject(SideNavService);
  translationService = inject(TediTranslationService);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const element = this.host.nativeElement;

    this.sidenavService.registerToggle(element);
    inject(DestroyRef).onDestroy(() =>
      this.sidenavService.unregisterToggle(element),
    );
  }

  @HostListener("click")
  onClick() {
    this.sidenavService.isMobileOpen.update((prev) => !prev);
    this.sidenavService.handleGoToMainMenu();
  }

  private readonly defaultLabel =
    this.translationService.track("sidenav.toggle");

  resolvedLabel = computed(() => {
    const label = this.label();

    return label?.trim() ? label : this.defaultLabel();
  });

  classes = computed(() => {
    const classList = ["tedi-sidenav-toggle"];

    if (!this.sidenavService.isMobile()) {
      classList.push("tedi-sidenav-toggle--hidden");
    }

    if (this.showLabel()) {
      classList.push("tedi-sidenav-toggle--with-label");
    }

    if (this.sidenavService.isMobileDrawerOpen()) {
      classList.push("tedi-sidenav-toggle--open");
    }

    return classList.join(" ");
  });
}
