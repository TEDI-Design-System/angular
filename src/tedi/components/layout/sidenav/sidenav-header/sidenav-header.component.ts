import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
  ViewEncapsulation,
} from "@angular/core";
import { ButtonComponent } from "../../../buttons/button/button.component";
import { IconComponent } from "../../../base/icon/icon.component";
import {
  TooltipComponent,
  TooltipContentComponent,
  TooltipTriggerComponent,
} from "../../../overlay/tooltip";
import { TediTranslationPipe } from "../../../../services/translation/translation.pipe";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";

/**
 * Header of `nav[tedi-sidenav]`: an optional logo (`[tedi-sidenav-header-logo]`),
 * the collapse toggle when the nav is `collapsible`, and any other content below them.
 * Hidden while the nav is collapsed.
 *
 * ```html
 * <nav tedi-sidenav collapsible>
 *   <div tedi-sidenav-header>
 *     <img tedi-sidenav-header-logo src="logo.svg" alt="Asutus" />
 *     <button tedi-button variant="secondary-inverted">Metsavedu OÜ</button>
 *   </div>
 *   <ul tedi-sidenav-list>…</ul>
 * </nav>
 * ```
 */
@Component({
  selector: "div[tedi-sidenav-header]",
  standalone: true,
  templateUrl: "./sidenav-header.component.html",
  styleUrl: "./sidenav-header.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    ButtonComponent,
    IconComponent,
    TediTranslationPipe,
    TooltipComponent,
    TooltipTriggerComponent,
    TooltipContentComponent,
  ],
  host: {
    class: "tedi-sidenav-header",
  },
})
export class SideNavHeaderComponent implements OnInit, OnDestroy {
  protected readonly sidenavService = inject(SideNavService);

  protected readonly showCollapse = computed(
    () =>
      this.sidenavService.collapsible() &&
      !this.sidenavService.isMobile() &&
      !this.sidenavService.isCollapsed(),
  );

  ngOnInit(): void {
    this.sidenavService.hasHeader.set(true);
  }

  ngOnDestroy(): void {
    this.sidenavService.hasHeader.set(false);
  }
}
