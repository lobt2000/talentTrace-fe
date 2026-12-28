import { Component, inject } from '@angular/core';
import { GenerationUrlComponent } from 'src/app/shared/components/modals/generation-url/generation-url.component';
import { PersonEditor } from 'src/app/shared/utils/person-editor';
import { NotifficationService } from '../../notiffication/services/notiffication.service';
import { ManagerDepartmentService } from '../services/manager-department.service';

@Component({
  selector: 'app-manuall-addition',
  templateUrl: './manuall-addition.component.html',
  standalone: false,
})
export class ManuallAdditionComponent extends PersonEditor {
  protected readonly deleteQuestion = 'Delete this manager?';
  private service = inject(ManagerDepartmentService);
  private notifications = inject(NotifficationService);

  openInvite() {
    this.service
      .createInvite(this.id)
      .subscribe(({ data }) => this.dialogs.open(GenerationUrlComponent, data));
  }

  get isPending(): boolean {
    return this.person?.status?.name === 'Pending';
  }

  protected load(id: string) {
    return this.service.getManager(id);
  }

  protected save(id: string | null, body) {
    return id
      ? this.service.updateManager(id, body)
      : this.service.createManager(body);
  }

  protected remove(id: string) {
    return this.service.deleteManager(id);
  }

  /** Saving a pending manager accepts them, which settles the request. */
  protected override afterSave(id: string, isNew: boolean) {
    const request = this.route.snapshot.queryParamMap.get('notifficationId');
    if (request) this.notifications.declineNotiffication(request).subscribe();
    if (isNew) {
      this.id = id;
      this.openInvite();
    }
  }
}
