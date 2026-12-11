import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SideNavGroupTitleComponent } from "./sidenav-group-title.component";

@Component({
  standalone: true,
  imports: [SideNavGroupTitleComponent],
  template: `<div tedi-sidenav-group-title>Admin</div>`,
})
class FooterTitleHost {}

describe("SideNavGroupTitleComponent", () => {
  let fixture: ComponentFixture<SideNavGroupTitleComponent>;
  let groupTitleElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SideNavGroupTitleComponent],
    });

    fixture = TestBed.createComponent(SideNavGroupTitleComponent);
    groupTitleElement = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("should create the component", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should have the base CSS class", () => {
    expect(
      groupTitleElement.classList.contains("tedi-sidenav-group-title"),
    ).toBe(true);
  });

  it("can head a group outside the menu list as a div", () => {
    const host = TestBed.createComponent(FooterTitleHost);
    host.detectChanges();
    const title = host.nativeElement.querySelector(
      "div[tedi-sidenav-group-title]",
    );

    expect(title.classList).toContain("tedi-sidenav-group-title");
    expect(
      title
        .querySelector(".tedi-sidenav-group-title__text")
        ?.textContent?.trim(),
    ).toBe("Admin");
  });

  it("shows an icon before the title only when one is given", () => {
    expect(groupTitleElement.querySelector("tedi-icon")).toBeNull();

    fixture.componentRef.setInput("icon", "settings");
    fixture.detectChanges();
    const icon = groupTitleElement.querySelector(
      ".tedi-sidenav-group-title__text > tedi-icon.tedi-sidenav-group-title__icon",
    );

    expect(icon?.textContent?.trim()).toBe("settings");
  });
});
