import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { DialogService } from '../service/dialog.service';
import { SessionService } from '../service/session.service';
import { PerfomanceDetailsComponent } from '../shared/components/perfomance-details/perfomance-details.component';
import { createComponent, testProviders } from '../testing/providers';
import { ManuallAdditionComponent } from './company/manager-department/manuall-addition/manuall-addition.component';
import { ManagerDepartmentModule } from './company/manager-department/manager-department.module';
import { CandidatesComponent } from './manager/candidates/candidates.component';
import { CandidatesModule } from './manager/candidates/candidates.module';
import { CandidatesListComponent } from './manager/vacancy-dashboard/vacancy-details/candidates-list/candidates-list.component';
import { VacancyDetailsComponent } from './manager/vacancy-dashboard/vacancy-details/vacancy-details.component';
import { VacancyDetailsModule } from './manager/vacancy-dashboard/vacancy-details/vacancy-details.module';

describe('Pages', () => {
  let requests: HttpTestingController;
  let navigate: jasmine.Spy;
  let dialogs: any;
  let queryParams: BehaviorSubject<any>;

  beforeEach(() => {
    localStorage.clear();
    queryParams = new BehaviorSubject(convertToParamMap({}));
    dialogs = {
      confirm: jasmine.createSpy('confirm').and.returnValue(of(true)),
      message: jasmine.createSpy('message').and.returnValue(of(null)),
      open: jasmine.createSpy('open'),
    };
    TestBed.configureTestingModule({
      imports: [
        CandidatesModule,
        ManagerDepartmentModule,
        VacancyDetailsModule,
      ],
      providers: [
        ...testProviders(),
        { provide: DialogService, useValue: dialogs },
        {
          provide: ActivatedRoute,
          useValue: {
            queryParamMap: queryParams,
            snapshot: {
              get queryParamMap() {
                return queryParams.value;
              },
              parent: { params: { id: 'e1' } },
            },
          },
        },
      ],
    });
    requests = TestBed.inject(HttpTestingController);
    navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    TestBed.inject(SessionService).setUser({
      id: 'me',
      name: 'Me',
      role: 'manager',
    });
  });

  afterEach(() => requests.verify());

  describe('managers', () => {
    const open = (params: object) => {
      queryParams.next(convertToParamMap(params));
      return createComponent(ManuallAdditionComponent).componentInstance;
    };
    const fill = (component: ManuallAdditionComponent) => {
      const form = component['form'];
      const special = { workEmail: 'a@b.co', startDate: new Date() };
      Object.keys(form.controls).forEach((name) =>
        form.get(name).setValue(special[name] ?? { id: 1 }),
      );
      expect(form.valid).toBeTrue();
    };

    it('does not send an incomplete form', () => {
      const component = open({ actionType: 'creation' });
      component.onSubmit();
      expect(component['form'].touched).toBeTrue();
    });

    it('offers the invite link after creating a manager', () => {
      const component = open({ actionType: 'creation' });
      fill(component);
      component.onSubmit();
      requests
        .expectOne({ method: 'POST', url: '/api/v1/managers' })
        .flush({ data: { id: 'm1' } });
      requests.expectOne('/api/v1/managers/m1/invite').flush({ data: {} });
      expect(dialogs.open).toHaveBeenCalledTimes(1);
    });

    it('accepts a pending manager, closing the request without an invite', () => {
      const component = open({
        actionType: 'creation',
        id: 'm1',
        notifficationId: 'n1',
      });
      requests
        .expectOne('/api/v1/managers/m1')
        .flush({ data: { name: 'New', status: { name: 'Pending' } } });
      expect(component.isPending).toBeTrue();
      fill(component);
      component.onSubmit();
      requests
        .expectOne({ method: 'PATCH', url: '/api/v1/managers/m1' })
        .flush({ data: { id: 'm1' } });
      const { request } = requests.expectOne('/api/v1/company/notiffications');
      expect(request.body).toEqual({ id: 'n1' });
      expect(dialogs.open).not.toHaveBeenCalled();
    });
  });

  it('deletes a candidate only after a confirmation, and updates the list', () => {
    const { componentInstance: component } =
      createComponent(CandidatesComponent);
    requests
      .expectOne('/api/v1/candidates')
      .flush({ data: [{ id: '1', name: 'Ann' }] });
    component.onDelete(component.candidates[0]);
    expect(dialogs.confirm).toHaveBeenCalled();
    requests.expectOne('/api/v1/candidates/1').flush(null);
    expect(component.candidates).toEqual([]);
  });

  describe('candidates of a vacancy', () => {
    const picked = { id: '2', name: 'Bob' };
    beforeEach(() =>
      dialogs.open.and.returnValue({ afterClosed: () => of(picked) }),
    );

    it('saves the whole list with one request', () => {
      const { componentInstance: component } = createComponent(
        CandidatesListComponent,
        { id: 'v1' },
      );
      requests
        .expectOne('/api/v1/vacancies/v1/candidates')
        .flush({ data: [{ id: '1', name: 'Ann' }] });
      component.onAddCandidate();
      requests.expectOne('/api/v1/candidates').flush({ data: [picked] });
      const { request } = requests.expectOne('/api/v1/vacancies/v1');
      expect(request.body).toEqual({ candidates: ['1', '2'] });
    });

    it('keeps them until a new vacancy is saved', () => {
      const { componentInstance: component } = createComponent(
        CandidatesListComponent,
        { id: 'Creation' },
      );
      const drafts: any[] = [];
      component.updateCandidate.subscribe((el) => drafts.push(el));
      component.onAddCandidate();
      requests.expectOne('/api/v1/candidates').flush({ data: [picked] });
      expect(drafts).toEqual([[picked]]);
    });
  });

  it('keeps at least one manager on a vacancy', () => {
    const { componentInstance: component } = createComponent(
      VacancyDetailsComponent,
      { id: 'v1' },
    );
    requests.expectOne('/api/v1/managers').flush({ data: [] });
    requests
      .expectOne('/api/v1/vacancies/v1')
      .flush({ data: { name: 'Dev', managers: [{ id: 'me' }] } });
    expect(component.canEdit).toBeTrue();
    component.onChangeTeam([]);
    expect(dialogs.message).toHaveBeenCalled();
    component.onChangeTeam([{ id: 'other' }]);
    requests.expectOne('/api/v1/vacancies/v1').flush({ data: {} });
    expect(component.canEdit).toBeFalse();
  });

  describe('performance review', () => {
    const PDF = 'data:application/pdf;base64,aGk=';
    const isUpload = (method: string) => ({
      method,
      url: '/api/v1/perfomances/files',
    });

    it('needs a title and a feedback', () => {
      createComponent(PerfomanceDetailsComponent, {
        id: 'Creation',
      }).componentInstance.onSave();
      expect(dialogs.message).toHaveBeenCalled();
    });

    it('creates the review, uploads its file and links the two', () => {
      const { componentInstance: component } = createComponent(
        PerfomanceDetailsComponent,
        { id: 'Creation' },
      );
      component.titleControl.setValue('2026');
      component.onAddFeedback(component.availableTypes[0]);
      component.onChangeFile(component.feedbacks[0], PDF);
      component.onSave();

      const create = requests.expectOne('/api/v1/employees/e1/perfomances');
      expect(JSON.stringify(create.request.body)).not.toContain('base64');
      create.flush({ data: { id: 'p1' } });

      const upload = requests.expectOne(isUpload('POST'));
      const file = JSON.parse(upload.request.body.get('file'));
      expect(file).toEqual({
        id: jasmine.any(String),
        data: PDF,
        perfomanceId: 'p1',
      });
      upload.flush({ data: {} });

      const link = requests.expectOne('/api/v1/perfomances/p1');
      expect(link.request.body.feedbacks[0].file).toEqual({ id: file.id });
      link.flush({ data: {} });
      expect(navigate).toHaveBeenCalledWith([
        'manager',
        'employee-dashboard',
        'e1',
        'perfomance',
        'p1',
      ]);
    });

    it('does not upload an unchanged file again', () => {
      const { componentInstance: component } = createComponent(
        PerfomanceDetailsComponent,
        { id: 'p1' },
      );
      requests.expectOne('/api/v1/employees/e1/perfomances/p1').flush({
        data: {
          name: '2026',
          feedbacks: [
            { id: 0, name: 'General', type: 'HR', file: { id: 'f' } },
          ],
        },
      });
      requests
        .expectOne('/api/v1/perfomances/files?id=f')
        .flush({ data: { file: { data: PDF } } });
      component.isEditing = true;
      component.onSave();
      const { request } = requests.expectOne('/api/v1/perfomances/p1');
      expect(request.body.feedbacks[0].file).toEqual({ id: 'f' });
      // The file stays on the page while it is being saved
      expect(component.feedbacks[0].fileData).toBe(PDF);
    });
  });
});
