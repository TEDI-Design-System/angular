import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { SideNavListComponent } from "./sidenav-list.component";

@Component({
  standalone: true,
  imports: [SideNavListComponent],
  template: `<ul tedi-sidenav-list>
    <li>Item</li>
  </ul>`,
})
class HostComponent {}

describe("SideNavListComponent", () => {
  it("renders a list with its class and projects the items", () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const list: HTMLElement = fixture.nativeElement.querySelector("ul");

    expect(list.classList).toContain("tedi-sidenav-list");
    expect(list.querySelector("li")?.textContent).toBe("Item");
  });
});
