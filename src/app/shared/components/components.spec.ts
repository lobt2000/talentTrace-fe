import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { DialogService } from 'src/app/service/dialog.service';
import { SessionService } from 'src/app/service/session.service';
import { createComponent, testProviders } from 'src/app/testing/providers';
import { UiDashboardTableComponent } from './base-table/ui-dashboard-table/ui-dashboard-table.component';
import { UiDashboardTableModule } from './base-table/ui-dashboard-table/ui-dashboard-table.module';
import { CandidateCardComponent } from './candidate-card/candidate-card.component';
import { CandidateProfileComponent } from './candidate-details/candidate-profile/candidate-profile.component';
import { InteviewingStageComponent } from './candidate-details/inteviewing-stage/inteviewing-stage.component';
import { GeneralInfoProfileComponent } from './general-info-profile/general-info-profile.component';
import { GenerationUrlComponent } from './modals/generation-url/generation-url.component';
import { OptionFormComponent } from './option-form/option-form.component';
import { EnglishFeedbackComponent } from './perfomance-details/english-feedback/english-feedback.component';
import { PersonPickerComponent } from './person-picker/person-picker.component';
import { SignInComponent } from './signIn/signIn.component';
import { SignUpComponent } from './signUp/signUp.component';

describe('Shared components', () => {
  let requests: HttpTestingController;
  let dialogData: any;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [UiDashboardTableModule],
      providers: [
        ...testProviders(),
        { provide: MAT_DIALOG_DATA, useFactory: () => dialogData },
        { provide: MatDialogRef, useValue: {} },
        {
          provide: DialogService,
          useValue: { confirm: () => of(true), message: () => of(null) },
        },
      ],
    });
    requests = TestBed.inject(HttpTestingController);
  });

  const texts = (root: HTMLElement, selector: string) =>
    Array.from(root.querySelectorAll(selector)).map((el) =>
      el.textContent.trim(),
    );

  it('starts the sign-in and sign-up forms empty and hides passwords', () => {
    [SignInComponent, SignUpComponent].forEach((component) => {
      const root = createComponent<any>(component as any).nativeElement;
      const inputs = Array.from<HTMLInputElement>(
        root.querySelectorAll('input'),
      );
      expect(inputs.length).toBeGreaterThan(1);
      expect(inputs.every(({ value }) => value === '')).toBeTrue();
      expect(inputs.some(({ type }) => type === 'password')).toBeTrue();
    });
  });

  describe('table', () => {
    const columns = [
      { value: 1, label: 'Name', field: 'name' },
      { value: 2, label: 'Start', field: 'startDate' },
    ];
    const rows = [
      { name: 'Bob', startDate: '2024-12-01' },
      { name: 'ann', startDate: '2025-01-15' },
    ];
    const names = (root: HTMLElement) => texts(root, 'tbody td:first-child');

    it('sorts by the clicked column, both ways', () => {
      const fixture = createComponent(UiDashboardTableComponent, {
        columns,
        rows,
      });
      const root: HTMLElement = fixture.nativeElement;
      const [name, date] = Array.from(root.querySelectorAll('th button'));
      const click = (el: Element) => {
        (el as HTMLElement).click();
        fixture.detectChanges();
      };

      expect(names(root)).toEqual(['Bob', 'ann']);
      click(name);
      expect(names(root)).toEqual(['ann', 'Bob']);
      click(name);
      expect(names(root)).toEqual(['Bob', 'ann']);
      click(date);
      click(date);
      expect(names(root)).toEqual(['ann', 'Bob']);
      expect(rows[0].name).toBe('Bob');
    });

    it('says so when it is empty', () => {
      const { nativeElement } = createComponent(UiDashboardTableComponent, {
        columns,
        rows: [],
      });
      expect(nativeElement.textContent).toContain('Nothing here yet');
    });
  });

  it('shows the stage of the vacancy on a candidate card', () => {
    const stage = (vacancyId: string, name: string) => ({
      vacancyId,
      name,
      averageScore: 70,
      scores: [{ name: 'JS', value: 70 }],
    });
    const { nativeElement } = createComponent(CandidateCardComponent, {
      candidate: {
        name: 'Ann',
        icon: null,
        stages: [stage('1', 'HR call'), stage('2', 'Tech call')],
      },
      vacancyId: '2',
    });
    expect(nativeElement.textContent).toContain('Tech call');
    expect(nativeElement.textContent).not.toContain('HR call');
  });

  describe('profile form', () => {
    const delivery = { id: 6, name: 'Delivery' };
    const person = {
      firstName: 'Ann',
      status: { id: 9, name: 'Pending' },
      department: delivery,
      subDepartment: { id: 9, name: 'Software Engineer' },
      position: { id: 1, name: 'Dev' },
      level: { id: 2, name: 'Junior' },
      country: {},
    };
    const create = (inputs: object) => {
      let form: FormGroup;
      const fixture = TestBed.createComponent(GeneralInfoProfileComponent);
      fixture.componentInstance.updateFormValue.subscribe((el) => (form = el));
      Object.entries(inputs).forEach(([name, value]) =>
        fixture.componentRef.setInput(name, value),
      );
      fixture.detectChanges();
      return { fixture, form, component: fixture.componentInstance };
    };

    it('keeps the saved choices and makes a pending status be chosen', () => {
      const { form, component } = create({ person, editMode: true });
      expect(form.value.position).toEqual(person.position);
      expect(form.value.level).toEqual(person.level);
      expect(form.value.status).toBeNull();
      expect(form.value.country).toBeNull();
      expect(component.getOptions('status').map((el) => el.name)).not.toContain(
        'Pending',
      );
    });

    it('asks for a real name instead of the sign-up placeholder', () => {
      const { form } = create({
        person: { ...person, firstName: 'Please change me' },
        editMode: true,
      });
      expect(form.value.firstName).toBeNull();
      expect(form.get('firstName').invalid).toBeTrue();
    });

    it('resets only what depends on a changed choice', () => {
      const { form, component } = create({ person, editMode: true });
      component.onSelect('position');
      expect(form.value.position).toEqual(person.position);
      expect(form.value.level).toBeNull();
      form.patchValue({ department: { id: 1, name: 'HR' } });
      component.onSelect('department');
      expect(form.value.position).toBeNull();
      expect(form.get('subDepartment').valid).toBeTrue();
      form.patchValue({ department: delivery });
      component.onSelect('department');
      expect(form.get('subDepartment').valid).toBeFalse();
    });

    it('shows a profile with missing details', () => {
      const { fixture } = create({ person: { firstName: 'Ann' } });
      expect(fixture.nativeElement.textContent).toContain('Ann');
      expect(fixture.nativeElement.textContent).toContain('—');
    });
  });

  describe('option form', () => {
    const create = jasmine.createSpy('create');
    const setup = () => {
      create.calls.reset();
      create.and.callFake((option) =>
        of({ data: { scoreOptions: { ...option, id: 'new' } } }),
      );
      const { componentInstance } = createComponent(OptionFormComponent, {
        options: [{ id: '1', name: 'JavaScript', type: 'JAVASCRIPT' }],
        taken: ['CSS'],
        withScore: true,
        create,
      });
      const added: any[] = [];
      componentInstance.added.subscribe((el) => added.push(el));
      const submit = (name: string, value: number | null) => {
        componentInstance.form.setValue({ name, value });
        componentInstance.onSubmit();
      };
      return { added, submit };
    };

    it('reuses a saved option whatever its case', () => {
      const { added, submit } = setup();
      submit(' javascript ', 80);
      expect(added).toEqual([
        { id: '1', name: 'JavaScript', type: 'JAVASCRIPT', value: 80 },
      ]);
      expect(create).not.toHaveBeenCalled();
    });

    it('creates a new option before adding it', () => {
      const { added, submit } = setup();
      submit('Soft skills', 0);
      expect(added).toEqual([
        { id: 'new', name: 'Soft skills', type: 'SOFT_SKILLS', value: 0 },
      ]);
    });

    it('refuses duplicates, missing and impossible scores', () => {
      const { added, submit } = setup();
      submit('css', 50);
      submit('HTML', null);
      submit('HTML', 101);
      expect(added).toEqual([]);
    });
  });

  it('sends the CV of a candidate only when it changed', () => {
    const fixture = createComponent(CandidateProfileComponent, {
      candidate_details: {
        firstName: 'Ann',
        surName: 'Lee',
        email: 'ann@example.com',
        position: 'QA',
        cv: { data: 'data:application/pdf;base64,aGk=' },
        icon: null,
      },
    });
    const bodies: FormData[] = [];
    const { componentInstance } = fixture;
    componentInstance.saved.subscribe((body) => bodies.push(body));
    componentInstance.onSubmit();
    componentInstance.form.patchValue({
      cv: 'data:application/pdf;base64,eA==',
    });
    componentInstance.onSubmit();
    expect(bodies.map((body) => body.has('data'))).toEqual([false, true]);
    componentInstance.form.patchValue({ cv: null });
    componentInstance.onSubmit();
    expect(bodies.length).toBe(2);
  });

  describe('interview stages', () => {
    const vacancies = [
      { id: 'v1', name: 'One', managers: [{ id: 'me' }] },
      { id: 'v2', name: 'Two', managers: [{ id: 'other' }] },
    ];
    const setup = (vacancyId?: string) => {
      TestBed.inject(SessionService).setUser({ id: 'me', role: 'manager' });
      const fixture = createComponent(InteviewingStageComponent, {
        id: 'c1',
        vacancies,
        vacancyId,
      });
      const options = [{ id: 's', name: 'HR', type: 'HR' }];
      requests.expectOne('/api/v1/options/stage').flush({ data: options });
      requests.expectOne('/api/v1/options/score').flush({ data: [] });
      requests.expectOne('/api/v1/candidates/c1?type=stages').flush({
        data: {
          stages: [
            { id: 's', name: 'HR', vacancyId: 'v1', scores: [] },
            { id: 's', name: 'HR', vacancyId: 'v2', scores: [] },
          ],
        },
      });
      return fixture.componentInstance;
    };

    it('shows one vacancy and lets only its team edit', () => {
      const component = setup();
      expect(component.visibleStages.map((el) => el.vacancyId)).toEqual(['v1']);
      expect(component.canEdit).toBeTrue();
      component.vacancyId = 'v2';
      expect(component.canEdit).toBeFalse();
    });

    it('opens the vacancy from the address', () => {
      expect(setup('v2').vacancyId).toBe('v2');
    });

    it('deletes the stage of this vacancy only, then saves', () => {
      const component = setup();
      component.onDeleteStage(component.visibleStages[0]);
      expect(component.stages.map((el) => el.vacancyId)).toEqual(['v2']);
      component.onSave();
      const { request } = requests.expectOne('/api/v1/candidates/c1');
      expect(JSON.parse(request.body.get('candidate')).stages.length).toBe(1);
    });

    it('averages the scores of a stage', () => {
      const component = setup();
      const [stage] = component.visibleStages;
      [60, 81].forEach((value) => {
        component.scoredStage = stage;
        component.onAddScore({ name: String(value), value });
      });
      expect(stage.averageScore).toBe(71);
      expect(component.hasChanges).toBeTrue();
    });
  });

  it('works out the level of an English test and the overall one', () => {
    const feedback: any = { scores: [] };
    const { componentInstance: component } = createComponent(
      EnglishFeedbackComponent,
      { feedback, canEdit: true },
    );
    component.onAddStage(component.availableStages[0]);
    component.onAddStage(component.availableStages[0]);
    component.pointsForm.setValue({ correctPoints: 30, totalPoints: 20 });
    component.onAddTest();
    expect(feedback.scores.length).toBe(1);
    component.pointsForm.setValue({ correctPoints: 13, totalPoints: 20 });
    component.onAddTest();
    component.onSelectTest(feedback.scores[1], 1);
    expect(feedback.scores[1].level).toBe('B1');
    component.onSelectLevel(feedback.scores[0], 'B2');
    expect(feedback.averageLevel).toBe('B1+');
    expect(component.availableStages).toEqual([]);
  });

  it('offers only people who are not in the team', () => {
    dialogData = {
      people: [
        { id: '1', name: 'Ann' },
        { id: '2', name: 'Bob' },
      ],
      members: [{ id: '1' }],
    };
    const { componentInstance } = createComponent(PersonPickerComponent);
    expect(componentInstance.people.map((el) => el.name)).toEqual(['Bob']);
  });

  it('builds the invite link for the address the app runs on', () => {
    dialogData = { id: '1', token: 'a+b', expiresAt: '2026-01-01' };
    const { componentInstance } = createComponent(GenerationUrlComponent);
    expect(componentInstance.url).toBe(
      `${location.origin}/managerRegistration?id=1&token=a%2Bb`,
    );
  });
});
