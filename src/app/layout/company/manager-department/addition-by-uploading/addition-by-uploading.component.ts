import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { PermissionService } from 'src/app/service/permission.service';
import { PermissionsModalComponent } from 'src/app/shared/components/modals/permissions-modal/permissions-modal.component';
import { ColumnModel } from 'src/app/shared/models/column.model';

@Component({
  selector: 'app-addition-by-uploading',
  templateUrl: './addition-by-uploading.component.html',
  styleUrls: ['./addition-by-uploading.component.scss'],
  standalone: false,
})
export class AdditionByUploadingComponent implements OnInit {
  columns: ColumnModel[] = [
    {
      value: 1,
      label: 'Manager name',
      field: 'name',
    },
    {
      value: 2,
      label: 'Email',
      field: 'email',
    },
    {
      value: 3,
      label: 'Position',
      field: 'position',
    },
    {
      value: 4,
      label: 'Creation date',
      field: 'createDate',
    },
    {
      value: 5,
      label: 'Permissions',
      field: 'permission',
      hiddenSort: true,
    },
  ];
  parsedDataArray: any[] = [
    {
      name: 'Jone Diggle',
      email: 'helowor@emai.com',
      position: 'hr manager',
      createDate: '12.01.2001',
      permission: {},
      id: 1,
    },
  ];
  constructor(
    private breadcrumbsService: BreadcrumbsService,
    private permissionService: PermissionService,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    this.breadcrumbsService.setTrail({ label: 'Import', value: 'import' });
  }

  openPermissionsModal(elem) {
    this.dialog
      .open(PermissionsModalComponent, {
        width: '720px',
        maxWidth: '94vw',
        data: {
          permissions: elem.permission,
        },
      })
      .afterClosed()
      .subscribe((res) => {
        const permissions =
          res && this.permissionService.getCorrectPermissions(res);
        if (!permissions) return;
        this.parsedDataArray.find(
          (manager) => manager.id === elem.id,
        ).permission = permissions;
      });
  }
}
