import {
  Component,
  EventEmitter,
  Input,
  Output,
  afterNextRender,
  signal,
} from '@angular/core';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import {
  BlockQuote,
  Bold,
  ClassicEditor,
  EditorConfig,
  Essentials,
  Heading,
  Italic,
  Link,
  List,
  Paragraph,
} from 'ckeditor5';

@Component({
  selector: 'app-rich-text',
  imports: [CKEditorModule],
  template: `
    @if (isInPage()) {
      <ckeditor
        [editor]="editor"
        [config]="config"
        [data]="initialText"
        (change)="textChange.emit($event.editor.getData())"
      ></ckeditor>
    }
  `,
})
export class RichTextComponent {
  readonly editor = ClassicEditor;
  readonly config: EditorConfig = {
    // CKEditor is used under its open-source licence
    licenseKey: 'GPL',
    plugins: [
      BlockQuote,
      Bold,
      Essentials,
      Heading,
      Italic,
      Link,
      List,
      Paragraph,
    ],
    toolbar: [
      'heading',
      '|',
      'bold',
      'italic',
      'link',
      'bulletedList',
      'numberedList',
      'blockQuote',
      '|',
      'undo',
      'redo',
    ],
  };
  /** Only read when the editor opens; it keeps its own state after that. */
  @Input() initialText = '';
  @Output() textChange = new EventEmitter<string>();

  /** The editor can't start in a tab whose content isn't in the page yet. */
  readonly isInPage = signal(false);

  constructor() {
    afterNextRender(() => this.isInPage.set(true));
  }
}
