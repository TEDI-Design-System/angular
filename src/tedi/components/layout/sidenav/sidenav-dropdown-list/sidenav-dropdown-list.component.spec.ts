import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SideNavDropdownListComponent } from "./sidenav-dropdown-list.component";

describe("SideNavDropdownListComponent", () => {
  let fixture: ComponentFixture<SideNavDropdownListComponent>;
  let list: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SideNavDropdownListComponent],
    });
    fixture = TestBed.createComponent(SideNavDropdownListComponent);
    fixture.detectChanges();
    list = fixture.nativeElement;
  });

  it("is default-sized and undivided by default", () => {
    expect(list.className).toBe("tedi-sidenav-dropdown-list");
  });

  it("adds textSize and divided as modifier classes", () => {
    fixture.componentRef.setInput("textSize", "small");
    fixture.componentRef.setInput("divided", true);
    fixture.detectChanges();

    expect(list.classList).toContain("tedi-sidenav-dropdown-list--small");
    expect(list.classList).toContain("tedi-sidenav-dropdown-list--divided");
  });
});
