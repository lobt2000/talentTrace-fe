import { TestBed } from '@angular/core/testing';
import { DialogService } from 'src/app/service/dialog.service';
import { createComponent, testProviders } from 'src/app/testing/providers';
import { FileFieldComponent } from './file-field.component';

const onePagePdf = () => {
  const objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Kids[3 0 R]/Count 1>>',
    '<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 100]>>',
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = objects.map((el, i) => {
    const offset = pdf.length;
    pdf += `${i + 1} 0 obj${el}endobj\n`;
    return `${String(offset).padStart(10, '0')} 00000 n \n`;
  });
  const start = pdf.length;
  pdf += `xref\n0 4\n0000000000 65535 f \n${offsets.join('')}`;
  pdf += `trailer<</Size 4/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`;
  return `data:application/pdf;base64,${btoa(pdf)}`;
};

describe('FileFieldComponent', () => {
  it('shows the pages of a PDF', async () => {
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        { provide: DialogService, useValue: { message: () => null } },
      ],
    });
    const { nativeElement } = createComponent(FileFieldComponent, {
      data: onePagePdf(),
    });
    const isShown = () => nativeElement.querySelector('pdf-viewer .page');
    for (let i = 0; i < 40 && !isShown(); i++)
      await new Promise((resolve) => setTimeout(resolve, 100));
    expect(isShown()).toBeTruthy();
  });
});
