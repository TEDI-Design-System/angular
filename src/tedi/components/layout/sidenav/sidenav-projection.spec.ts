// Loads the dropdown item first: it and the dropdown import each other.
import { SideNavDropdownItemComponent } from "./sidenav-dropdown-item/sidenav-dropdown-item.component";
import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { SideNavDropdownComponent } from "./sidenav-dropdown/sidenav-dropdown.component";
import { SideNavItemComponent } from "./sidenav-item/sidenav-item.component";
import { SideNavService } from "../../../services/sidenav/sidenav.service";
import { BreakpointService } from "../../../services/breakpoint/breakpoint.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";

@Component({
  standalone: true,
  imports: [
    SideNavItemComponent,
    SideNavDropdownComponent,
    SideNavDropdownItemComponent,
  ],
  template: `
    <li tedi-sidenav-item route="/history" [defaultOpen]="defaultOpen">
      Minu tervise ajalugu
      <ul tedi-sidenav-dropdown>
        <li tedi-sidenav-dropdown-item href="#">Haiguslugu</li>
      </ul>
    </li>
  `,
})
class ProjectedDropdownHost {
  defaultOpen: boolean | undefined = true;
}

describe("SideNav item with a projected dropdown", () => {
  let fixture: ComponentFixture<ProjectedDropdownHost>;

  const dropdown = () =>
    fixture.nativeElement.querySelector(
      ".tedi-sidenav-dropdown",
    ) as HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProjectedDropdownHost],
      providers: [
        provideRouter([]),
        {
          provide: BreakpointService,
          useValue: { isBelowBreakpoint: () => () => false },
        },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });
    fixture = TestBed.createComponent(ProjectedDropdownHost);
  });

  it("starts with the dropdown open for defaultOpen", () => {
    fixture.detectChanges();

    expect(dropdown().classList).toContain("tedi-sidenav-dropdown--open");
  });

  it("starts with the dropdown closed without defaultOpen", () => {
    fixture.componentInstance.defaultOpen = undefined;
    fixture.detectChanges();

    expect(dropdown().classList).not.toContain("tedi-sidenav-dropdown--open");
  });

  it("renders the parent link as a dropdown item on the collapsed rail", () => {
    TestBed.inject(SideNavService).isCollapsed.set(true);
    fixture.detectChanges();
    fixture.detectChanges();

    expect(
      dropdown()
        .querySelector(".tedi-sidenav-dropdown-item--parent a")
        ?.getAttribute("href"),
    ).toBe("/history");
  });
});
