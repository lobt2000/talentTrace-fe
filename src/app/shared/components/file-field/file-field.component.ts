import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { PdfViewerComponent } from 'ng2-pdf-viewer';
import { DialogService } from 'src/app/service/dialog.service';
import { FileKind, MAX_FILE_MB, readPickedFile } from '../../utils/file';

// The viewer would load its worker from a CDN otherwise
(window as any).pdfWorkerSrc = '/assets/pdf.worker.min.mjs';

const ACCEPT: Record<FileKind, string> = {
  image: 'image/*',
  pdf: 'application/pdf',
  video: 'video/mp4,video/webm,video/ogg',
};

/** Shows a PDF or a video, or lets the user pick one. */
@Component({
  selector: 'app-file-field',
  imports: [MatIconModule, PdfViewerComponent, TranslatePipe],
  templateUrl: './file-field.component.html',
  styleUrls: ['./file-field.component.scss'],
})
export class FileFieldComponent {
  readonly maxMb = MAX_FILE_MB;
  @Input() title = 'Upload a file';
  @Input() kinds: FileKind[] = ['pdf'];
  @Input() canEdit = false;
  /** The file as a data URL. */
  @Input() data: string | null | undefined;
  @Output() dataChange = new EventEmitter<string | null>();

  constructor(private dialogs: DialogService) {}

  get accept(): string {
    return this.kinds.map((kind) => ACCEPT[kind]).join(',');
  }

  get isVideo(): boolean {
    return !!this.data?.startsWith('data:video');
  }

  async onPick(event: Event) {
    try {
      const data = await readPickedFile(event, ...this.kinds);
      if (data) this.dataChange.emit(data);
    } catch (error) {
      this.dialogs.message(error.message, "Can't use this file");
    }
  }
}
