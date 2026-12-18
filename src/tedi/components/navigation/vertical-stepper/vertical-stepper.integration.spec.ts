import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter, Router, RouterLink } from "@angular/router";
import { By } from "@angular/platform-browser";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../tokens/translation.token";
import { VerticalStepperComponent } from "./vertical-stepper.component";
import { VerticalStepperItemComponent } from "./vertical-stepper-item/vertical-stepper-item.component";

@Component({
  imports: [VerticalStepperComponent, VerticalStepperItemComponent],
  template: `
    <tedi-vertical-stepper [compact]="compact()" enumerated>
      <tedi-vertical-stepper-item
        title="Parent"
        [(opened)]="opened"
        [disabled]="parentDisabled()"
      >
        @for (child of children(); track child) {
          <tedi-vertical-stepper-item
            [title]="child"
            [completed]="completed()"
            [error]="error()"
            [selected]="selected()"
            [disabled]="disabled()"
            [informative]="informative()"
            (itemSelect)="selections = selections + 1"
          />
        }
      </tedi-vertical-stepper-item>
      <tedi-vertical-stepper-item title="Last" />
    </tedi-vertical-stepper>
  `,
})
class NestedItemsHost {
  compact = signal(false);
  opened = signal(false);
  parentDisabled = signal(false);
  completed = signal(false);
  error = signal(false);
  selected = signal(false);
  disabled = signal(false);
  informative = signal(false);
  children = signal(["Child"]);
  selections = 0;
}

@Component({
  imports: [VerticalStepperComponent, VerticalStepperItemComponent],
  template: `
    <tedi-vertical-stepper>
      <tedi-vertical-stepper-item title="Fallback" completed>
        <a href="#custom" item-title><strong>Custom title</strong></a>
        <div item-description>
          <em>Custom description</em><button>Action</button>
        </div>
        <span class="asset">Related content</span>
      </tedi-vertical-stepper-item>
      <tedi-vertical-stepper-item title="Parent" [opened]="true">
        <tedi-vertical-stepper-item title="Nested fallback" error>
          <button item-title>Custom nested title</button>
          <span item-description>Nested description</span>
        </tedi-vertical-stepper-item>
      </tedi-vertical-stepper-item>
    </tedi-vertical-stepper>
  `,
})
class ProjectionHost {}

@Component({
  imports: [VerticalStepperComponent, VerticalStepperItemComponent],
  template: `
    <tedi-vertical-stepper>
      <tedi-vertical-stepper-item title="Single" [opened]="true">
        @if (show) {
          <tedi-vertical-stepper-item title="A" />
        }
      </tedi-vertical-stepper-item>
      <tedi-vertical-stepper-item title="Several" [opened]="true">
        @if (show) {
          <ng-container ngProjectAs="tedi-vertical-stepper-item">
            <tedi-vertical-stepper-item title="B" />
            <tedi-vertical-stepper-item title="C" />
          </ng-container>
        }
      </tedi-vertical-stepper-item>
    </tedi-vertical-stepper>
  `,
})
class ControlFlowHost {
  show = true;
}

@Component({ template: "" })
class RoutePage {}

@Component({
  imports: [VerticalStepperComponent, VerticalStepperItemComponent],
  template: `
    <tedi-vertical-stepper>
      <tedi-vertical-stepper-item title="Parent" [(opened)]="opened">
        <tedi-vertical-stepper-item
          title="Nested route"
          [route]="route()"
          [disabled]="disabled()"
          [selected]="nestedSelected()"
          (itemSelect)="
            nestedActivations = nestedActivations + 1; nestedSelected.set(true)
          "
        />
        <tedi-vertical-stepper-item
          title="Second nested route"
          route="/second"
          [disabled]="disabled()"
          [selected]="secondSelected()"
          (itemSelect)="
            secondActivations = secondActivations + 1; secondSelected.set(true)
          "
        />
      </tedi-vertical-stepper-item>
      <tedi-vertical-stepper-item
        title="Top-level route"
        route="/third"
        [disabled]="disabled()"
        (itemSelect)="topActivations = topActivations + 1"
      />
    </tedi-vertical-stepper>
  `,
})
class RoutingHost {
  route = signal<RouterLink["routerLink"]>(["/first"]);
  disabled = signal(false);
  opened = signal(false);
  nestedSelected = signal(false);
  secondSelected = signal(false);
  nestedActivations = 0;
  secondActivations = 0;
  topActivations = 0;
}

@Component({
  imports: [VerticalStepperComponent, VerticalStepperItemComponent],
  template: `
    <tedi-vertical-stepper>
      <tedi-vertical-stepper-item
        title="Taotlus"
        route="/apply"
        [selected]="selected() === 'apply'"
        (itemSelect)="select('apply')"
      />
      <tedi-vertical-stepper-item
        title="Dokumendid"
        route="/apply/docs"
        [selected]="selected() === 'docs'"
        (itemSelect)="select('docs')"
      />
    </tedi-vertical-stepper>
  `,
})
class NestedRoutesHost {
  selected = signal<string | null>(null);
  activations: string[] = [];

  select(step: string) {
    this.activations.push(step);
    this.selected.set(step);
  }
}

const providers = [
  {
    provide: TediTranslationService,
    useValue: {
      translate: (key: string) => key,
      track: (key: string) => () => key,
    },
  },
  { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
];

describe("VerticalStepper nested item integration", () => {
  let fixture: ComponentFixture<NestedItemsHost>;
  let host: NestedItemsHost;
  const parent = () =>
    fixture.nativeElement.querySelector(
      "tedi-vertical-stepper-item",
    ) as HTMLElement;
  const child = () =>
    parent().querySelector("tedi-vertical-stepper-item") as HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [NestedItemsHost], providers });
    fixture = TestBed.createComponent(NestedItemsHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("renders nested items as sub-steps and numbers only top-level items", () => {
    expect(child().classList).toContain("tedi-vertical-stepper-item--sub-item");
    expect(child().parentElement?.classList).toContain(
      "tedi-vertical-stepper-item__sub-list",
    );
    expect(
      child().querySelector(".tedi-vertical-stepper-item__dot"),
    ).toBeTruthy();
    expect(
      Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-vertical-stepper-item__number",
        ),
        (el: Element) => el.textContent?.trim(),
      ),
    ).toEqual(["1", "2"]);
  });

  it("supports enumerated compact labels without numbering nested items", () => {
    host.compact.set(true);
    fixture.detectChanges();
    expect(
      Array.from(
        fixture.nativeElement.querySelectorAll(
          ".tedi-vertical-stepper-item__number-prefix",
        ),
        (el: Element) => el.textContent?.trim(),
      ),
    ).toEqual(["1.", "2."]);
  });

  it("supports two-way opened binding through the parent toggle", () => {
    parent()
      .querySelector<HTMLButtonElement>(".tedi-vertical-stepper-item__toggle")!
      .click();
    fixture.detectChanges();
    expect(host.opened()).toBe(true);
    expect(child().parentElement?.hidden).toBe(false);
    host.opened.set(false);
    fixture.detectChanges();
    expect(child().parentElement?.hidden).toBe(true);
  });

  it("reveals a selected nested item and still allows the parent to be collapsed", () => {
    host.selected.set(true);
    fixture.detectChanges();
    expect(host.opened()).toBe(true);
    expect(child().querySelector("button")?.getAttribute("aria-current")).toBe(
      "step",
    );
    parent()
      .querySelector<HTMLButtonElement>(".tedi-vertical-stepper-item__toggle")!
      .click();
    fixture.detectChanges();
    expect(host.opened()).toBe(false);
  });

  it.each(["completed", "error"] as const)(
    "retains %s status while disabled",
    (state) => {
      host[state].set(true);
      host.disabled.set(true);
      fixture.detectChanges();
      expect(child().classList).toContain(
        `tedi-vertical-stepper-item--${state}`,
      );
      expect(child().classList).toContain(
        "tedi-vertical-stepper-item--disabled",
      );
      expect(child().querySelector("a, button")).toBeNull();
      expect(child().textContent).toContain(`vertical-stepper.${state}`);
      expect(child().textContent).toContain("vertical-stepper.disabled");
      expect(
        child()
          .querySelector(".tedi-vertical-stepper-item__label-icon")
          ?.textContent?.trim(),
      ).toBe(state === "completed" ? "check" : "error");
    },
  );

  it("emits itemSelect for non-routed leaf buttons", () => {
    child().querySelector<HTMLButtonElement>("button")!.click();
    expect(host.selections).toBe(1);
  });

  it("renders informative nested items as text", () => {
    host.informative.set(true);
    fixture.detectChanges();
    expect(child().classList).toContain(
      "tedi-vertical-stepper-item--informative",
    );
    expect(child().querySelector("a, button")).toBeNull();
    expect(child().getAttribute("aria-disabled")).toBeNull();
    expect(child().textContent).not.toContain("vertical-stepper.informative");
  });

  it("disables the expansion control without blocking a selected child's visibility", () => {
    host.parentDisabled.set(true);
    host.selected.set(true);
    fixture.detectChanges();
    expect(
      parent().querySelector<HTMLButtonElement>(
        ".tedi-vertical-stepper-item__toggle",
      )?.disabled,
    ).toBe(true);
    expect(host.opened()).toBe(true);
  });

  it("keeps newly added children in the sub-step list", () => {
    host.children.set(["Child", "New child"]);
    fixture.detectChanges();
    expect(
      parent().querySelectorAll(".tedi-vertical-stepper-item--sub-item"),
    ).toHaveLength(2);
  });
});

describe("VerticalStepper projected content", () => {
  it("replaces title and description fallbacks without nesting interactive controls", () => {
    TestBed.configureTestingModule({ imports: [ProjectionHost], providers });
    const fixture = TestBed.createComponent(ProjectionHost);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const first = root.querySelector("tedi-vertical-stepper-item")!;
    expect(
      first.querySelector(".tedi-vertical-stepper-item__title a strong")
        ?.textContent,
    ).toBe("Custom title");
    expect(
      first.querySelector(".tedi-vertical-stepper-item__description em")
        ?.textContent,
    ).toBe("Custom description");
    expect(
      first.querySelector(".tedi-vertical-stepper-item__end .asset"),
    ).toBeTruthy();
    expect(first.textContent).not.toContain("Fallback");
    expect(
      root.querySelector("a a, button button, a button, button a"),
    ).toBeNull();
    expect(
      root.querySelectorAll(".tedi-vertical-stepper-item__label-icon"),
    ).toHaveLength(2);
    expect(
      root.querySelector(".tedi-vertical-stepper-item--sub-item [item-title]")
        ?.textContent,
    ).toBe("Custom nested title");
  });
});

@Component({
  imports: [VerticalStepperComponent, VerticalStepperItemComponent],
  template: `
    <tedi-vertical-stepper>
      <tedi-vertical-stepper-item
        title="Vaimne tervis"
        titleId="step-mental"
        completed
        [opened]="true"
      >
        <a href="#m" aria-describedby="step-mental">Loe rohkem</a>
        <tedi-vertical-stepper-item title="Sõbrad" titleId="sub-friends">
          <a href="#f" aria-describedby="sub-friends">Vaata</a>
        </tedi-vertical-stepper-item>
      </tedi-vertical-stepper-item>
      <tedi-vertical-stepper-item title="Ülevaade" />
    </tedi-vertical-stepper>
  `,
})
class TitleIdLinksHost {}

describe("VerticalStepper titleId", () => {
  it("lets actions in a step reference the step title with aria-describedby", () => {
    TestBed.configureTestingModule({ imports: [TitleIdLinksHost], providers });
    const fixture = TestBed.createComponent(TitleIdLinksHost);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const description = (link: Element | null) =>
      root
        .querySelector(`#${link?.getAttribute("aria-describedby")}`)
        ?.textContent?.trim();

    expect(description(root.querySelector('a[href="#m"]'))).toBe(
      "Vaimne tervis",
    );
    expect(description(root.querySelector('a[href="#f"]'))).toBe("Sõbrad");
    expect(
      root.querySelectorAll(".tedi-vertical-stepper-item__label-text[id]"),
    ).toHaveLength(2);
  });
});

describe("VerticalStepper nested items in control flow", () => {
  it("projects a single-item @if and an ngProjectAs-wrapped multi-item @if into the sub-list", () => {
    TestBed.configureTestingModule({ imports: [ControlFlowHost], providers });
    const fixture = TestBed.createComponent(ControlFlowHost);
    fixture.detectChanges();

    const parents = Array.from(
      fixture.nativeElement.querySelectorAll(
        ".tedi-vertical-stepper__list > tedi-vertical-stepper-item",
      ) as NodeListOf<HTMLElement>,
    );
    const inSubList = (parent: HTMLElement) =>
      parent.querySelectorAll(
        ":scope > .tedi-vertical-stepper-item__sub-list .tedi-vertical-stepper-item--sub-item",
      ).length;
    const inRelatedAssets = (parent: HTMLElement) =>
      parent.querySelectorAll(
        ":scope > .tedi-vertical-stepper-item__row .tedi-vertical-stepper-item__end tedi-vertical-stepper-item",
      ).length;

    expect(parents.map(inSubList)).toEqual([1, 2]);
    expect(parents.map(inRelatedAssets)).toEqual([0, 0]);
  });
});

describe("VerticalStepper Angular routing", () => {
  let fixture: ComponentFixture<RoutingHost>;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RoutingHost],
      providers: [
        ...providers,
        provideRouter([
          { path: "first", component: RoutePage },
          { path: "second", component: RoutePage },
          { path: "third", component: RoutePage },
          { path: "other", component: RoutePage },
        ]),
      ],
    });
    fixture = TestBed.createComponent(RoutingHost);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  async function navigate(url: string) {
    await router.navigateByUrl(url);
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it("emits itemSelect and reveals nested selection after programmatic navigation", async () => {
    await navigate("/first");
    expect(fixture.componentInstance.nestedActivations).toBe(1);
    expect(fixture.componentInstance.opened()).toBe(true);
    expect(
      fixture.nativeElement
        .querySelector('a[href="/first"]')
        ?.getAttribute("aria-current"),
    ).toBe("step");
    await navigate("/other");
    expect(fixture.componentInstance.nestedActivations).toBe(1);
    await navigate("/first");
    expect(fixture.componentInstance.nestedActivations).toBe(2);
  });

  it("keeps aria-current on an already selected step when its route becomes active", async () => {
    fixture.componentInstance.nestedSelected.set(true);
    fixture.detectChanges();
    await navigate("/first");
    await navigate("/other");
    await navigate("/first");
    expect(
      fixture.nativeElement
        .querySelector('a[href="/first"]')
        ?.getAttribute("aria-current"),
    ).toBe("step");
  });

  it("supports route activation on further nested and top-level steps", async () => {
    await navigate("/second");
    expect(fixture.componentInstance.secondActivations).toBe(1);
    expect(fixture.componentInstance.opened()).toBe(true);
    await navigate("/third");
    expect(fixture.componentInstance.topActivations).toBe(1);
  });

  it("accepts UrlTree destinations and does not emit selection twice on click", async () => {
    fixture.componentInstance.route.set(router.createUrlTree(["/first"]));
    fixture.detectChanges();
    const link = fixture.debugElement.queryAll(By.directive(RouterLink))[0];
    link.nativeElement.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe("/first");
    expect(fixture.componentInstance.nestedActivations).toBe(1);
  });

  it("removes route links while disabled and does not emit on programmatic navigation", async () => {
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector("a")).toBeNull();
    await navigate("/first");
    await navigate("/second");
    await navigate("/third");
    expect(fixture.componentInstance.nestedActivations).toBe(0);
    expect(fixture.componentInstance.secondActivations).toBe(0);
    expect(fixture.componentInstance.topActivations).toBe(0);
  });
});

describe("VerticalStepper routes nested under another step's route", () => {
  it("activates only the step whose route matches the URL exactly", async () => {
    TestBed.configureTestingModule({
      imports: [NestedRoutesHost],
      providers: [
        ...providers,
        provideRouter([
          { path: "apply", component: RoutePage },
          { path: "apply/docs", component: RoutePage },
        ]),
      ],
    });
    const fixture = TestBed.createComponent(NestedRoutesHost);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    const navigate = async (url: string) => {
      await router.navigateByUrl(url);
      await fixture.whenStable();
      fixture.detectChanges();
    };

    await navigate("/apply");
    await navigate("/apply/docs");
    await navigate("/apply?tab=1");

    expect(fixture.componentInstance.activations).toEqual([
      "apply",
      "docs",
      "apply",
    ]);
    expect(
      fixture.nativeElement
        .querySelector('a[href="/apply"]')
        ?.getAttribute("aria-current"),
    ).toBe("step");
  });
});
