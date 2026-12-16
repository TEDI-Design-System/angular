import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BreakpointObserver, BreakpointState } from "@angular/cdk/layout";
import { BehaviorSubject } from "rxjs";
import {
  Breakpoint,
  BreakpointInput,
  BREAKPOINTS,
} from "../../../../services/breakpoint/breakpoint.service";
import { SideNavFooterComponent } from "./sidenav-footer.component";
import { SideNavFooterCollapsedComponent } from "./sidenav-footer-collapsed.component";

@Component({
  standalone: true,
  imports: [SideNavFooterComponent, SideNavFooterCollapsedComponent],
  template: `
    <div tedi-sidenav-footer [sticky]="sticky()">
      <button class="expanded">Mari Maasikas</button>
      <button
        tedi-sidenav-footer-collapsed
        icon="account_circle"
        [caret]="caret()"
        aria-label="Mari Maasikas"
      >
        Mari
      </button>
    </div>
  `,
})
class FooterHost {
  caret = signal(false);
  sticky = signal<BreakpointInput<boolean>>(true);
}

const stateAt = (current: Breakpoint): BreakpointState => ({
  matches: true,
  breakpoints: Object.fromEntries(
    Object.entries(BREAKPOINTS).map(([, value]) => [
      `(min-width: ${value}rem)`,
      value <= BREAKPOINTS[current],
    ]),
  ),
});

describe("SideNavFooterComponent", () => {
  let state$: BehaviorSubject<BreakpointState>;
  const setBreakpoint = (breakpoint: Breakpoint) =>
    state$.next(stateAt(breakpoint));

  beforeEach(() => {
    state$ = new BehaviorSubject(stateAt("xs"));
    TestBed.configureTestingModule({
      providers: [
        {
          provide: BreakpointObserver,
          useValue: { observe: () => state$.asObservable() },
        },
      ],
    });
  });

  const setup = () => {
    const fixture = TestBed.createComponent(FooterHost);
    fixture.detectChanges();
    const footer = fixture.nativeElement.querySelector(
      "[tedi-sidenav-footer]",
    ) as HTMLElement;
    const collapsed = footer.querySelector(
      "[tedi-sidenav-footer-collapsed]",
    ) as HTMLElement;

    return { fixture, footer, collapsed };
  };

  it("renders a footer block with its projected content", () => {
    const { footer } = setup();

    expect(footer.classList).toContain("tedi-sidenav-footer");
    expect(footer.querySelector(".expanded")?.textContent).toBe(
      "Mari Maasikas",
    );
  });

  it("is sticky by default and can be turned off", () => {
    const { fixture, footer } = setup();

    expect(footer.classList).toContain("tedi-sidenav-footer--sticky");

    fixture.componentInstance.sticky.set(false);
    fixture.detectChanges();

    expect(footer.classList).not.toContain("tedi-sidenav-footer--sticky");
  });

  it("takes sticky per breakpoint", () => {
    const { fixture, footer } = setup();
    const stickyClass = "tedi-sidenav-footer--sticky";

    fixture.componentInstance.sticky.set({ xs: false, lg: true });
    fixture.detectChanges();
    expect(footer.classList).not.toContain(stickyClass);

    setBreakpoint("md");
    fixture.detectChanges();
    expect(footer.classList).not.toContain(stickyClass);

    setBreakpoint("xl");
    fixture.detectChanges();
    expect(footer.classList).toContain(stickyClass);

    fixture.componentInstance.sticky.set({ xs: true, md: false });
    fixture.detectChanges();
    expect(footer.classList).not.toContain(stickyClass);
  });

  it("renders the collapsed item as an icon above its label", () => {
    const { collapsed } = setup();

    expect(collapsed.classList).toContain("tedi-sidenav-footer-collapsed");
    expect(
      collapsed
        .querySelector(".tedi-sidenav-footer-collapsed__icon tedi-icon")
        ?.textContent?.trim(),
    ).toBe("account_circle");
    expect(
      collapsed
        .querySelector(".tedi-sidenav-footer-collapsed__text")
        ?.textContent?.trim(),
    ).toBe("Mari");
  });

  it("shows the caret only when requested", () => {
    const { fixture, collapsed } = setup();
    const caret = () =>
      collapsed.querySelector(".tedi-sidenav-footer-collapsed__caret");

    expect(caret()).toBeNull();

    fixture.componentInstance.caret.set(true);
    fixture.detectChanges();

    expect(caret()?.textContent?.trim()).toBe("chevron_right");
  });
});
