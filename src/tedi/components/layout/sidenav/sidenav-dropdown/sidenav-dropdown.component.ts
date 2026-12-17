import {
  AfterViewInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  forwardRef,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from "@angular/core";
import { SideNavDropdownItemComponent } from "../sidenav-dropdown-item/sidenav-dropdown-item.component";
import { SideNavItemComponent } from "../sidenav-item/sidenav-item.component";
import { SideNavService } from "../../../../services/sidenav/sidenav.service";

/** Text size of the items in a secondary sidenav. */
export type SideNavSecondaryTextSize = "default" | "small";

@Component({
  selector: "ul[tedi-sidenav-dropdown]",
  standalone: true,
  templateUrl: "./sidenav-dropdown.component.html",
  styleUrl: "./sidenav-dropdown.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [forwardRef(() => SideNavDropdownItemComponent)],
  host: {
    "[class]": "classes()",
  },
})
export class SideNavDropdownComponent implements AfterViewInit {
  private readonly host = inject(ElementRef);

  /**
   * Text size of the items when they show in a secondary sidenav: `default` (16px) or
   * `small` (14px).
   * @default "default"
   */
  textSize = input<SideNavSecondaryTextSize>("default");
  /**
   * Draw a line between the items when they show in a secondary sidenav.
   * @default false
   */
  divided = input(false, { transform: booleanAttribute });
  /**
   * Show the parent's name as the title of the secondary sidenav, whether or not the parent
   * has its own page.
   * @default true
   */
  showTitle = input(true, { transform: booleanAttribute });

  open = signal(false);
  element = signal<HTMLElement | null>(null);
  sidenavService = inject(SideNavService);
  sidenavItem = inject(
    forwardRef(() => SideNavItemComponent),
    { host: true, optional: true },
  );

  ngAfterViewInit(): void {
    if (this.host.nativeElement) {
      this.element.set(this.host.nativeElement);
    }
  }

  classes = computed(() => {
    const classList = ["tedi-sidenav-dropdown"];

    if (this.open()) {
      classList.push("tedi-sidenav-dropdown--open");
    }

    if (this.textSize() === "small") {
      classList.push("tedi-sidenav-dropdown--small");
    }

    if (this.divided()) {
      classList.push("tedi-sidenav-dropdown--divided");
    }

    return classList.join(" ");
  });
}
