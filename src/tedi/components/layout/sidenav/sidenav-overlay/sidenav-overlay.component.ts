import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostListener,
  inject,
  ViewEncapsulation,
} from "@angular/core";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";

@Component({
  selector: "tedi-sidenav-overlay",
  standalone: true,
  styleUrl: "./sidenav-overlay.component.scss",
  template: "<ng-content />",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "classes()",
    "[style.top.px]": "top()",
    "[style.left.px]": "sidenavService.secondaryPosition()?.left ?? null",
  },
})
export class SideNavOverlayComponent {
  sidenavService = inject(SideNavService);

  @HostListener("click")
  onClick() {
    if (this.sidenavService.isSecondaryOpen()) {
      this.sidenavService.closeSecondary();
      return;
    }

    this.sidenavService.closeMobileDrawer();
  }

  protected readonly top = computed(
    () =>
      this.sidenavService.drawerTop() ??
      this.sidenavService.secondaryPosition()?.top ??
      null,
  );

  classes = computed(() => {
    const classList = ["tedi-sidenav-overlay"];

    if (
      this.sidenavService.isMobileDrawerOpen() ||
      (this.sidenavService.isSecondaryOpen() &&
        this.sidenavService.showSecondaryOverlay())
    ) {
      classList.push("tedi-sidenav-overlay--visible");
    }

    return classList.join(" ");
  });
}
