import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-ui-search',
  templateUrl: './ui-search.component.html',
  styleUrls: ['./ui-search.component.scss'],
  imports: [ReactiveFormsModule, TranslatePipe, MatIconModule],
})
export class UiSearchComponent {
  @Input() placeholder: string = 'Search by name or position';
  @Output() changed = new EventEmitter<string>();
  search = new FormControl('', { nonNullable: true });

  constructor() {
    this.search.valueChanges
      .pipe(debounceTime(200), takeUntilDestroyed())
      .subscribe((text) => this.changed.emit(text));
  }
}
