import { Component, ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatTabsModule } from '@angular/material/tabs';
import { createComponent, testProviders } from 'src/app/testing/providers';
import { RichTextComponent } from './rich-text.component';

@Component({
  selector: 'app-host',
  imports: [MatTabsModule, RichTextComponent],
  template: `
    <mat-tab-group>
      @for (tab of tabs; track tab) {
        <mat-tab [label]="tab">
          @switch (tab) {
            @default {
              <app-rich-text initialText="<p>Hello</p>"></app-rich-text>
            }
          }
        </mat-tab>
      }
    </mat-tab-group>
  `,
})
class HostComponent {
  tabs = ['One'];
}

describe('RichTextComponent', () => {
  it('starts inside a tab and shows the text', async () => {
    const handleError = jasmine.createSpy('handleError');
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        { provide: ErrorHandler, useValue: { handleError } },
      ],
    });
    const fixture = createComponent(HostComponent);
    const editable = () =>
      fixture.nativeElement.querySelector('.ck-editor__editable');
    for (let i = 0; i < 40 && !editable(); i++) {
      fixture.detectChanges();
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    expect(editable()?.textContent).toBe('Hello');
    expect(handleError).not.toHaveBeenCalled();
  });
});
