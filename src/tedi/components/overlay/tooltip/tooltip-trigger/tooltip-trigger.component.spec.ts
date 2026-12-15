import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TooltipTriggerComponent } from "./tooltip-trigger.component";
import { TooltipComponent } from "../tooltip.component";
import { Component, signal, viewChild } from "@angular/core";
import { Renderer2 } from "@angular/core";
import { provideRouter, RouterLink } from "@angular/router";
import { ButtonComponent } from "../../../buttons/button/button.component";
import { TediTranslationService } from "../../../../services/translation/translation.service";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../../tokens/translation.token";

class MockTooltipComponent {
  descriptionId = "mock-tooltip-id";
  isVisualOnly = signal(false);
  isContentHovered = jest.fn(() => false);
  timeoutDelay = jest.fn(() => 100);
  hideTimeout?: ReturnType<typeof setTimeout>;
  showTooltip = jest.fn();
  showTooltipOnHover = jest.fn();
  cancelPendingShow = jest.fn();
  hideTooltip = jest.fn();
  toggleTooltip = jest.fn();
  openWith = jest.fn(() => "both" as "hover" | "click" | "both");
}

@Component({
  standalone: true,
  imports: [TooltipTriggerComponent],
  template: `<tedi-tooltip-trigger>Trigger text</tedi-tooltip-trigger>`,
})
class TestHostComponent {
  trigger = viewChild.required(TooltipTriggerComponent);
}

describe("TooltipTriggerComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TooltipTriggerComponent;
  let tooltip: MockTooltipComponent;
  let hostEl: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [
        { provide: TooltipComponent, useClass: MockTooltipComponent },
      ],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    component = fixture.componentInstance.trigger();
    tooltip = TestBed.inject(
      TooltipComponent,
    ) as unknown as MockTooltipComponent;
    hostEl = component.host.nativeElement;
  });

  it("should create the component", () => {
    expect(component).toBeTruthy();
  });

  describe("Event listeners", () => {
    describe("click", () => {
      it("should call toggleTooltip when openWith is 'click'", () => {
        tooltip.openWith = jest.fn(() => "click");
        hostEl.click();
        expect(tooltip.toggleTooltip).toHaveBeenCalled();
      });

      it("should call toggleTooltip when openWith is 'both'", () => {
        tooltip.openWith = jest.fn(() => "both");
        hostEl.click();
        expect(tooltip.toggleTooltip).toHaveBeenCalled();
      });

      it("should not call toggleTooltip when openWith is 'hover'", () => {
        tooltip.openWith = jest.fn(() => "hover");
        hostEl.click();
        expect(tooltip.toggleTooltip).not.toHaveBeenCalled();
      });
    });

    describe("mouseenter", () => {
      it("should call showTooltip when openWith is 'hover'", () => {
        tooltip.openWith = jest.fn(() => "hover");
        hostEl.dispatchEvent(new Event("mouseenter"));
        expect(tooltip.showTooltipOnHover).toHaveBeenCalled();
      });

      it("should call showTooltip when openWith is 'both'", () => {
        tooltip.openWith = jest.fn(() => "both");
        hostEl.dispatchEvent(new Event("mouseenter"));
        expect(tooltip.showTooltipOnHover).toHaveBeenCalled();
      });

      it("should not call showTooltip when openWith is 'click'", () => {
        tooltip.openWith = jest.fn(() => "click");
        hostEl.dispatchEvent(new Event("mouseenter"));
        expect(tooltip.showTooltipOnHover).not.toHaveBeenCalled();
      });

      it("should not call showTooltip after recent touchstart", () => {
        tooltip.openWith = jest.fn(() => "both");

        hostEl.dispatchEvent(new Event("touchstart"));
        hostEl.dispatchEvent(new Event("mouseenter"));

        expect(tooltip.showTooltipOnHover).not.toHaveBeenCalled();
      });
    });

    describe("touch interaction", () => {
      it("should toggle tooltip on touchend regardless of openWith", () => {
        tooltip.openWith = jest.fn(() => "hover");

        hostEl.dispatchEvent(new Event("touchstart"));
        hostEl.dispatchEvent(new Event("touchend"));

        expect(tooltip.toggleTooltip).toHaveBeenCalledTimes(1);
      });

      it("should not double-toggle on touch (click is ignored)", () => {
        tooltip.openWith = jest.fn(() => "both");

        hostEl.dispatchEvent(new Event("touchstart"));
        hostEl.dispatchEvent(new Event("mouseenter"));
        hostEl.dispatchEvent(new Event("focusin"));
        hostEl.dispatchEvent(new Event("touchend"));
        hostEl.click();

        expect(tooltip.showTooltipOnHover).not.toHaveBeenCalled();
        expect(tooltip.toggleTooltip).toHaveBeenCalledTimes(1);
      });

      it("should reset isTouch flag after touchend timeout", () => {
        jest.useFakeTimers();
        tooltip.openWith = jest.fn(() => "both");

        hostEl.dispatchEvent(new Event("touchstart"));
        hostEl.dispatchEvent(new Event("touchend"));

        jest.advanceTimersByTime(300);

        hostEl.dispatchEvent(new Event("mouseenter"));
        expect(tooltip.showTooltipOnHover).toHaveBeenCalled();

        jest.useRealTimers();
      });
    });

    describe("mouseleave", () => {
      beforeEach(() => {
        jest.useFakeTimers();
      });

      afterEach(() => {
        jest.useRealTimers();
      });

      it("should call hideTooltip after delay when openWith is 'hover'", () => {
        tooltip.openWith = jest.fn(() => "hover");
        hostEl.dispatchEvent(new Event("mouseleave"));

        expect(tooltip.hideTooltip).not.toHaveBeenCalled();
        jest.advanceTimersByTime(100);
        expect(tooltip.hideTooltip).toHaveBeenCalled();
      });

      it("should call hideTooltip after delay when openWith is 'both'", () => {
        tooltip.openWith = jest.fn(() => "both");
        hostEl.dispatchEvent(new Event("mouseleave"));

        expect(tooltip.hideTooltip).not.toHaveBeenCalled();
        jest.advanceTimersByTime(100);
        expect(tooltip.hideTooltip).toHaveBeenCalled();
      });

      it("should not call hideTooltip when openWith is 'click'", () => {
        tooltip.openWith = jest.fn(() => "click");
        hostEl.dispatchEvent(new Event("mouseleave"));

        jest.advanceTimersByTime(100);
        expect(tooltip.hideTooltip).not.toHaveBeenCalled();
      });

      it("should not call hideTooltip after recent touchstart", () => {
        tooltip.openWith = jest.fn(() => "both");

        hostEl.dispatchEvent(new Event("touchstart"));
        hostEl.dispatchEvent(new Event("mouseleave"));

        jest.advanceTimersByTime(100);
        expect(tooltip.hideTooltip).not.toHaveBeenCalled();
      });
    });

    describe("focusin", () => {
      it("should call showTooltip when openWith is 'hover'", () => {
        tooltip.openWith = jest.fn(() => "hover");
        hostEl.dispatchEvent(new Event("focusin"));
        expect(tooltip.showTooltip).toHaveBeenCalled();
      });

      it("should call showTooltip when openWith is 'both'", () => {
        tooltip.openWith = jest.fn(() => "both");
        hostEl.dispatchEvent(new Event("focusin"));
        expect(tooltip.showTooltip).toHaveBeenCalled();
      });

      it("should not call showTooltip when openWith is 'click'", () => {
        tooltip.openWith = jest.fn(() => "click");
        hostEl.dispatchEvent(new Event("focusin"));
        expect(tooltip.showTooltip).not.toHaveBeenCalled();
      });
    });

    describe("focusout", () => {
      it("should call hideTooltip on focusout when not hovering content and openWith is 'hover'", () => {
        tooltip.openWith = jest.fn(() => "hover");
        hostEl.dispatchEvent(new Event("focusout"));
        expect(tooltip.hideTooltip).toHaveBeenCalled();
      });

      it("should call hideTooltip on focusout when not hovering content and openWith is 'both'", () => {
        tooltip.openWith = jest.fn(() => "both");
        hostEl.dispatchEvent(new Event("focusout"));
        expect(tooltip.hideTooltip).toHaveBeenCalled();
      });

      it("should not call hideTooltip on focusout when openWith is 'click'", () => {
        tooltip.openWith = jest.fn(() => "click");
        hostEl.dispatchEvent(new Event("focusout"));
        expect(tooltip.hideTooltip).not.toHaveBeenCalled();
      });

      it("should not hideTooltip on focusout when content is hovered", () => {
        tooltip.openWith = jest.fn(() => "hover");
        tooltip.isContentHovered = jest.fn(() => true);
        hostEl.dispatchEvent(new Event("focusout"));
        expect(tooltip.hideTooltip).not.toHaveBeenCalled();
      });
    });

    describe("keydown.escape", () => {
      it("should call hideTooltip when Escape key is pressed", () => {
        hostEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        expect(tooltip.hideTooltip).toHaveBeenCalled();
      });
    });

    describe("keyboard activation", () => {
      it("should toggle on Enter for a non-native trigger when openWith is 'click'", () => {
        tooltip.openWith = jest.fn(() => "click");
        hostEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        expect(tooltip.toggleTooltip).toHaveBeenCalled();
      });

      it("should toggle on Space for a non-native trigger when openWith is 'both'", () => {
        tooltip.openWith = jest.fn(() => "both");
        hostEl.dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
        expect(tooltip.toggleTooltip).toHaveBeenCalled();
      });

      it("should not toggle on Enter when openWith is 'hover'", () => {
        tooltip.openWith = jest.fn(() => "hover");
        hostEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        expect(tooltip.toggleTooltip).not.toHaveBeenCalled();
      });

      it("should not toggle on Enter for a native button trigger (native click handles it)", () => {
        hostEl.innerHTML = "<button>Native</button>";
        component.ngAfterViewChecked();
        tooltip.openWith = jest.fn(() => "click");
        hostEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        expect(tooltip.toggleTooltip).not.toHaveBeenCalled();
      });
    });
  });

  describe("ngAfterViewChecked", () => {
    let renderer: Renderer2;

    beforeEach(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      renderer = (component as any).renderer;
      jest.spyOn(renderer, "addClass");
      jest.spyOn(renderer, "setAttribute");
      jest.spyOn(renderer, "insertBefore");
      jest.spyOn(renderer, "appendChild");
    });

    it("should do nothing if element has no children", () => {
      hostEl.innerHTML = "";
      component.ngAfterViewChecked();
      expect(renderer.addClass).not.toHaveBeenCalled();
    });

    it("should wrap text node inside span with classes and tabindex", () => {
      hostEl.innerHTML = "Just text";
      component.ngAfterViewChecked();
      const span = hostEl.querySelector("span");
      expect(span).toBeTruthy();
      expect(span?.classList.contains("tedi-tooltip-trigger__text")).toBe(true);
      expect(span?.getAttribute("tabindex")).toBe("0");
    });

    it("should NOT add the fallback focus class to a natively focusable child (it keeps its own focus styles)", () => {
      hostEl.innerHTML = `<button>Click me</button>`;
      const btn = hostEl.querySelector("button")!;
      component.ngAfterViewChecked();
      expect(btn.classList.contains("tedi-tooltip-trigger--focus")).toBe(false);
      expect(btn.getAttribute("tabindex")).toBe("0");
    });

    it("should add the fallback focus class and tabindex to a non-focusable child", () => {
      hostEl.innerHTML = `<span>Not focusable</span>`;
      const span = hostEl.querySelector("span")!;
      component.ngAfterViewChecked();
      expect(span.classList.contains("tedi-tooltip-trigger--focus")).toBe(true);
      expect(span.getAttribute("tabindex")).toBe("0");
    });

    it("should give a synthesized text-node trigger role='button'", () => {
      hostEl.innerHTML = "Just text";
      component.ngAfterViewChecked();
      const span = hostEl.querySelector("span");
      expect(span?.getAttribute("role")).toBe("button");
    });

    it("should give a non-focusable child trigger role='button'", () => {
      hostEl.innerHTML = `<span>Not focusable</span>`;
      const span = hostEl.querySelector("span")!;
      component.ngAfterViewChecked();
      expect(span.getAttribute("role")).toBe("button");
    });

    it("should not override an existing role on a non-focusable child", () => {
      hostEl.innerHTML = `<span role="link">Custom</span>`;
      const span = hostEl.querySelector("span")!;
      component.ngAfterViewChecked();
      expect(span.getAttribute("role")).toBe("link");
    });

    it("should NOT add a role to a natively focusable child", () => {
      hostEl.innerHTML = `<button>Click me</button>`;
      const btn = hostEl.querySelector("button")!;
      component.ngAfterViewChecked();
      expect(btn.getAttribute("role")).toBeNull();
    });

    it("should not override existing tabindex on child", () => {
      hostEl.innerHTML = `<button tabindex="2">Click me</button>`;
      const btn = hostEl.querySelector("button")!;
      component.ngAfterViewChecked();
      expect(btn.getAttribute("tabindex")).toBe("2");
    });

    it("should set aria-describedby on interactive element", () => {
      hostEl.innerHTML = `<button>Click me</button>`;
      const btn = hostEl.querySelector("button")!;
      component.ngAfterViewChecked();

      expect(btn.getAttribute("aria-describedby")).toBe("mock-tooltip-id");
    });

    it("should keep existing aria-describedby ids", () => {
      hostEl.innerHTML = `<button aria-describedby="hint">Click me</button>`;
      const btn = hostEl.querySelector("button")!;
      component.ngAfterViewChecked();
      fixture.detectChanges();

      expect(btn.getAttribute("aria-describedby")).toBe("hint mock-tooltip-id");
    });

    it("should not describe the element when the tooltip is aria-hidden", () => {
      const tooltip = TestBed.inject(
        TooltipComponent,
      ) as unknown as MockTooltipComponent;
      tooltip.isVisualOnly.set(true);
      hostEl.innerHTML = `<button aria-describedby="hint">Click me</button>`;
      const btn = hostEl.querySelector("button")!;
      component.ngAfterViewChecked();
      fixture.detectChanges();

      expect(btn.getAttribute("aria-describedby")).toBe("hint");
    });

    it("should remove its id from a whitespace-separated aria-describedby list", () => {
      const tooltip = TestBed.inject(
        TooltipComponent,
      ) as unknown as MockTooltipComponent;
      tooltip.isVisualOnly.set(true);
      hostEl.innerHTML = `<button aria-describedby="hint\tmock-tooltip-id">Click me</button>`;
      const btn = hostEl.querySelector("button")!;
      component.ngAfterViewChecked();
      fixture.detectChanges();

      expect(btn.getAttribute("aria-describedby")).toBe("hint");
    });

    it("should resolve the first focusable descendant when the child is a non-focusable wrapper", () => {
      hostEl.innerHTML = `<div class="wrapper"><button>Inner</button></div>`;
      const wrapper = hostEl.querySelector(".wrapper")!;
      const btn = hostEl.querySelector("button")!;
      component.ngAfterViewChecked();

      expect(btn.classList.contains("tedi-tooltip-trigger--focus")).toBe(false);
      expect(btn.getAttribute("tabindex")).toBe("0");
      expect(btn.getAttribute("aria-describedby")).toBe("mock-tooltip-id");
      expect(wrapper.getAttribute("tabindex")).toBeNull();
      expect(wrapper.classList.contains("tedi-tooltip-trigger--focus")).toBe(
        false,
      );
    });
  });
});

describe("TooltipTriggerComponent with a RouterLink child", () => {
  @Component({
    standalone: true,
    imports: [TooltipTriggerComponent, RouterLink],
    template: `
      <tedi-tooltip-trigger>
        <a [routerLink]="link()" [attr.role]="role()">Open</a>
      </tedi-tooltip-trigger>
    `,
  })
  class RouterLinkHostComponent {
    readonly link = signal<string | null>("/details");
    readonly role = signal<string | null>(null);
  }

  let fixture: ComponentFixture<RouterLinkHostComponent>;
  let anchor: HTMLElement;

  const render = (link: string | null, role: string | null = null) => {
    TestBed.configureTestingModule({
      imports: [RouterLinkHostComponent],
      providers: [
        provideRouter([]),
        { provide: TooltipComponent, useClass: MockTooltipComponent },
      ],
    });
    fixture = TestBed.createComponent(RouterLinkHostComponent);
    fixture.componentInstance.link.set(link);
    fixture.componentInstance.role.set(role);
    fixture.detectChanges();
    anchor = fixture.nativeElement.querySelector("a") as HTMLElement;
  };

  it("should treat the router link as a native anchor", () => {
    render("/details");

    expect(anchor.getAttribute("href")).toBe("/details");
    expect(anchor.getAttribute("role")).toBeNull();
    expect(anchor.getAttribute("aria-describedby")).toBe("mock-tooltip-id");
    expect(anchor.classList.contains("tedi-tooltip-trigger--focus")).toBe(
      false,
    );
  });

  it("should drop the fallback role and focus class once the href arrives", () => {
    render(null);
    expect(anchor.getAttribute("role")).toBe("button");

    fixture.componentInstance.link.set("/details");
    fixture.detectChanges();

    expect(anchor.getAttribute("href")).toBe("/details");
    expect(anchor.getAttribute("role")).toBeNull();
    expect(anchor.classList.contains("tedi-tooltip-trigger--focus")).toBe(
      false,
    );
  });

  it("should keep a role the consumer set after the fallback was added", () => {
    render(null);
    expect(anchor.getAttribute("role")).toBe("button");

    fixture.componentInstance.role.set("menuitem");
    fixture.detectChanges();
    fixture.componentInstance.link.set("/details");
    fixture.detectChanges();

    expect(anchor.getAttribute("role")).toBe("menuitem");
  });

  it("should keep a consumer-set role once the href arrives", () => {
    render(null, "menuitem");

    fixture.componentInstance.link.set("/details");
    fixture.detectChanges();

    expect(anchor.getAttribute("role")).toBe("menuitem");
    expect(anchor.classList.contains("tedi-tooltip-trigger--focus")).toBe(
      false,
    );
  });
});

@Component({
  standalone: true,
  imports: [TooltipTriggerComponent, ButtonComponent],
  template: `
    <tedi-tooltip-trigger>
      <button [attr.aria-describedby]="describedBy()">Bound</button>
    </tedi-tooltip-trigger>
    <tedi-tooltip-trigger>
      <a tedi-button href="/next" [loading]="loading()">Link</a>
    </tedi-tooltip-trigger>
  `,
})
class BoundTriggerHost {
  describedBy = signal("hint");
  loading = signal(false);
}

describe("TooltipTriggerComponent with bound children", () => {
  let fixture: ComponentFixture<BoundTriggerHost>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [BoundTriggerHost],
      providers: [
        { provide: TooltipComponent, useClass: MockTooltipComponent },
        {
          provide: TediTranslationService,
          useValue: { translate: (key: string) => key },
        },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });

    fixture = TestBed.createComponent(BoundTriggerHost);
    fixture.detectChanges();
  });

  it("keeps its id when a bound aria-describedby changes", () => {
    const button = fixture.nativeElement.querySelector("button");
    expect(button.getAttribute("aria-describedby")).toBe(
      "hint mock-tooltip-id",
    );

    fixture.componentInstance.describedBy.set("other");
    fixture.detectChanges();

    expect(button.getAttribute("aria-describedby")).toBe(
      "other mock-tooltip-id",
    );
  });

  it("keeps a loading tedi-button link a link", () => {
    const link = fixture.nativeElement.querySelector("a");

    fixture.componentInstance.loading.set(true);
    fixture.detectChanges();
    fixture.detectChanges();

    expect(link.hasAttribute("href")).toBe(false);
    expect(link.getAttribute("role")).toBe("link");

    fixture.componentInstance.loading.set(false);
    fixture.detectChanges();
    fixture.detectChanges();

    expect(link.getAttribute("href")).toBe("/next");
    expect(link.hasAttribute("role")).toBe(false);
    expect(link.classList).not.toContain("tedi-tooltip-trigger--focus");
  });
});
