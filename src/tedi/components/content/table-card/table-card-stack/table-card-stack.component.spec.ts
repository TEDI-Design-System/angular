import { BreakpointObserver } from "@angular/cdk/layout";
import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import { TEDI_TRANSLATION_DEFAULT_TOKEN } from "../../../../tokens/translation.token";
import { TableCardRowComponent } from "../table-card-row/table-card-row.component";
import { TableCardComponent } from "../table-card.component";
import { TableCardStackComponent } from "./table-card-stack.component";

@Component({
  standalone: true,
  imports: [TableCardStackComponent, TableCardComponent, TableCardRowComponent],
  template: `
    <tedi-table-card-stack>
      <tedi-table-card title="Meelis Mägi" selectable>
        <div tedi-table-card-row label="Vanus" value="23"></div>
      </tedi-table-card>
      <tedi-table-card title="Madis Tamm" selectable>
        <div tedi-table-card-row label="Vanus" value="12"></div>
      </tedi-table-card>
    </tedi-table-card-stack>
  `,
})
class TestHostComponent {}

describe("TableCardStackComponent", () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let stack: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [
        {
          provide: BreakpointObserver,
          useValue: {
            observe: () =>
              of({ matches: true, breakpoints: { "(min-width: 0px)": true } }),
          },
        },
        { provide: TEDI_TRANSLATION_DEFAULT_TOKEN, useValue: "et" },
      ],
    });

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    stack = fixture.nativeElement.querySelector("tedi-table-card-stack");
  });

  it("adds the block class to the host", () => {
    expect(stack.classList).toContain("tedi-table-card-stack");
  });

  it("projects its cards as direct children", () => {
    const cards = Array.from(stack.children);

    expect(cards).toHaveLength(2);
    cards.forEach((card) =>
      expect(card.classList).toContain("tedi-table-card"),
    );
  });
});
