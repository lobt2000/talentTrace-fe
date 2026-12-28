import { Component, inject } from '@angular/core';
import { PersonEditor } from 'src/app/shared/utils/person-editor';
import { StaffDepartmentService } from '../services/staff-department.service';

@Component({
  selector: 'app-manuall-addition',
  templateUrl: './manuall-addition.component.html',
  standalone: false,
})
export class ManuallAdditionComponent extends PersonEditor {
  protected readonly deleteQuestion = 'Delete this employee?';
  private service = inject(StaffDepartmentService);

  protected load(id: string) {
    return this.service.getEmployee(id);
  }

  protected save(id: string | null, body) {
    return id
      ? this.service.updateEmployee(id, body)
      : this.service.createEmployee(body);
  }

  protected remove(id: string) {
    return this.service.deleteEmployee(id);
  }
}
