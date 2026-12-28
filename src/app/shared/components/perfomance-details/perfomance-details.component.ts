import { Component, Input, OnChanges, OnDestroy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatTabsModule } from '@angular/material/tabs';
import { Observable, catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { EmployeeDashboardService } from 'src/app/layout/manager/employee-dashboard/services/employee-dashboard.service';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { DialogService } from 'src/app/service/dialog.service';
import { CommonUrls } from '../../constansts/common/common.constants';
import { PageActions } from '../../constansts/page-actions.model';
import { decodeLegacyHtml } from '../../utils/html';
import { FileFieldComponent } from '../file-field/file-field.component';
import { RichTextComponent } from '../rich-text/rich-text.component';
import { EnglishFeedbackComponent } from './english-feedback/english-feedback.component';
import { TechFeedbackComponent } from './tech-feedback/tech-feedback.component';

const FEEDBACK_TYPES = [
  { id: 0, name: 'General Feedback', type: 'HR' },
  { id: 1, name: 'English Feedback', type: 'ENGLISH' },
  { id: 2, name: 'Tech Feedback', type: 'TECH' },
  { id: 3, name: 'Evidence Feedback', type: 'EVIDENCE' },
];

/**
 * One performance review. Files are stored apart from it: a feedback keeps the
 * file id, and a new file always gets a new id. The API then deletes the files
 * that no feedback refers to.
 */
@Component({
  selector: 'app-perfomance-details',
  templateUrl: './perfomance-details.component.html',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatTabsModule,
    EnglishFeedbackComponent,
    FileFieldComponent,
    RichTextComponent,
    TechFeedbackComponent,
  ],
})
export class PerfomanceDetailsComponent implements OnChanges, OnDestroy {
  /** From the URL; it changes from 'Creation' to the real id after saving. */
  @Input() id = '';

  select = 0;
  isEditing = false;
  feedbacks: any[] = [];
  titleControl = this.fb.nonNullable.control('', [
    Validators.required,
    Validators.pattern(/\S/),
  ]);
  private readonly employeeId: string =
    this.route.snapshot.parent?.params['id'];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeDashboardService,
    private breadcrumbsService: BreadcrumbsService,
    private dialogs: DialogService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnChanges(): void {
    this.isEditing = this.isCreation;
    if (this.isCreation) this.setBreadcrumb('New review');
    else this.loadReview();
  }

  get isCreation(): boolean {
    return this.id === PageActions.CREATION;
  }

  get availableTypes() {
    return FEEDBACK_TYPES.filter(
      ({ id }) => !this.feedbacks.some((el) => el.id === id),
    );
  }

  decode = decodeLegacyHtml;

  onAddFeedback(type) {
    this.feedbacks = [...this.feedbacks, { ...type, scores: [] }];
    this.select = this.feedbacks.length - 1;
  }

  onRemoveFeedback(feedback) {
    this.dialogs
      .confirm(`Remove "${feedback.name}" from this review?`)
      .subscribe(
        () => (this.feedbacks = this.feedbacks.filter((el) => el !== feedback)),
      );
  }

  onChangeFile(feedback, data: string | null) {
    feedback.fileData = data;
    feedback.file = undefined;
  }

  onCancel() {
    if (this.isCreation) this.openPage();
    else {
      this.isEditing = false;
      this.loadReview();
    }
  }

  onSave() {
    this.titleControl.markAsTouched();
    if (this.titleControl.invalid || !this.feedbacks.length) {
      this.dialogs.message('Add a title and at least one feedback.');
      return;
    }
    if (this.isCreation) this.create();
    else this.update();
  }

  ngOnDestroy(): void {
    this.breadcrumbsService.setLeaf(null);
  }

  /** The files need the id of a saved review, so they follow it. */
  private create() {
    this.employeeService
      .createEmployeePerfomace(this.employeeId, this.getBody())
      .pipe(
        switchMap(({ data }) =>
          (this.newFiles.length ? this.saveWithFiles(data.id) : of(null)).pipe(
            // The review exists by now; the error is already on the screen
            catchError(() => of(null)),
            map(() => data.id),
          ),
        ),
      )
      .subscribe((id) => this.openPage('perfomance', id));
  }

  private update() {
    this.saveWithFiles(this.id).subscribe(() => {
      this.isEditing = false;
      this.setBreadcrumb(this.titleControl.value);
    });
  }

  private saveWithFiles(id: string): Observable<unknown> {
    const uploads = this.newFiles.map((feedback) => {
      const fileId = crypto.randomUUID();
      return this.employeeService
        .uploadPerfomanceFile({
          id: fileId,
          data: feedback.fileData,
          perfomanceId: id,
        })
        .pipe(map(() => (feedback.file = { id: fileId })));
    });
    return (uploads.length ? forkJoin(uploads) : of([])).pipe(
      switchMap(() =>
        this.employeeService.updatePerfomance(id, this.getBody()),
      ),
    );
  }

  private get newFiles(): any[] {
    return this.feedbacks.filter(({ fileData, file }) => fileData && !file?.id);
  }

  private getBody() {
    return {
      name: this.titleControl.value.trim(),
      feedbacks: this.feedbacks.map(({ fileData, ...feedback }) => feedback),
    };
  }

  private loadReview() {
    this.employeeService
      .getPerfomance(this.employeeId, this.id)
      .subscribe(({ data }) => {
        this.titleControl.setValue(data.name);
        this.feedbacks = data.feedbacks;
        this.setBreadcrumb(data.name);
        this.loadFiles();
      });
  }

  private loadFiles() {
    this.feedbacks
      .filter(({ file }) => file?.id)
      .forEach((feedback) =>
        this.employeeService
          .getPerfomanceFile(feedback.file.id)
          .subscribe(({ data }) => (feedback.fileData = data.file.data)),
      );
  }

  private setBreadcrumb(label: string) {
    this.breadcrumbsService.setLeaf({ label, value: label });
  }

  private openPage(...path: string[]) {
    this.router.navigate([
      CommonUrls.Manager,
      'employee-dashboard',
      this.employeeId,
      ...path,
    ]);
  }
}
