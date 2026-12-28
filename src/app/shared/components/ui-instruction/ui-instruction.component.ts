import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ui-instruction',
  templateUrl: './ui-instruction.component.html',
  styleUrls: ['./ui-instruction.component.scss'],
  standalone: false,
})
export class UiInstructionComponent {
  @Input() withButtons: boolean;
}
