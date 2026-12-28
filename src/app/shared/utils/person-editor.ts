import { DestroyRef, Directive, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EMPTY, Observable, switchMap, tap } from 'rxjs';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { DialogService } from 'src/app/service/dialog.service';
import { IRequest } from '../interfaces/common/common.interface';

/**
 * Creates, shows and edits one person. The URL says which: `id` is empty for a
 * new one, and `actionType=creation` opens the form.
 */
@Directive()
export abstract class PersonEditor implements OnInit {
  person;
  id: string | null = null;
  isEditing: boolean = false;
  protected form: FormGroup;

  protected route = inject(ActivatedRoute);
  protected router = inject(Router);
  protected dialogs = inject(DialogService);
  protected destroyRef = inject(DestroyRef);
  private breadcrumbsService = inject(BreadcrumbsService);

  protected abstract readonly deleteQuestion: string;
  protected abstract load(id: string): Observable<IRequest>;
  protected abstract save(id: string | null, body): Observable<IRequest>;
  protected abstract remove(id: string): Observable<unknown>;
  protected afterSave(_id: string, _isNew: boolean) {}

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(
        tap((params) => {
          this.id = params.get('id');
          this.isEditing = !this.id || params.get('actionType') === 'creation';
          this.person = null;
          this.setBreadcrumb('New');
        }),
        switchMap(() => (this.id ? this.load(this.id) : EMPTY)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(({ data }) => {
        this.person = data;
        this.setBreadcrumb(data.name);
      });
  }

  onUpdateFormValue(form: FormGroup) {
    this.form = form;
  }

  onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const isNew = !this.id;
    this.save(this.id, this.form.getRawValue()).subscribe(({ data }) => {
      this.openProfile(data.id);
      this.afterSave(data.id, isNew);
    });
  }

  onDelete() {
    this.dialogs
      .confirm(this.deleteQuestion)
      .pipe(switchMap(() => this.remove(this.id)))
      .subscribe(() => this.openList());
  }

  onCancel() {
    if (this.person) this.isEditing = false;
    else this.openList();
  }

  /** `saved` makes the URL differ, so the saved profile is loaded again. */
  private openProfile(id: string) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { actionType: 'editing', id, saved: Date.now() },
      replaceUrl: true,
    });
  }

  private openList() {
    this.router.navigate(['..'], { relativeTo: this.route });
  }

  private setBreadcrumb(label: string) {
    this.breadcrumbsService.setTrail({ label, value: label });
  }
}
