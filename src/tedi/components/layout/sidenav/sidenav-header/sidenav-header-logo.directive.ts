import { Directive } from "@angular/core";

/**
 * Marks the logo of a `div[tedi-sidenav-header]`. Hidden while the nav is collapsed.
 */
@Directive({
  selector: "[tedi-sidenav-header-logo]",
  standalone: true,
  host: {
    class: "tedi-sidenav-header__logo",
  },
})
export class SideNavHeaderLogoDirective {}
