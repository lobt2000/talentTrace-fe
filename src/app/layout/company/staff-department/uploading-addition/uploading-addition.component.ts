import { Component, OnInit } from '@angular/core';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { ColumnModel } from 'src/app/shared/models/column.model';

@Component({
  selector: 'app-uploading-addition',
  templateUrl: './uploading-addition.component.html',
  styleUrls: ['./uploading-addition.component.scss'],
  standalone: false,
})
export class UploadingAdditionComponent implements OnInit {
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
  ];
  parsedDataArray: any[] = [
    {
      name: 'Jone Diggle',
      email: 'helowor@emai.com',
      position: 'hr manager',
      createDate: '12.01.2001',
      id: 1,
    },
  ];
  constructor(private breadcrumbsService: BreadcrumbsService) {}

  ngOnInit(): void {
    this.breadcrumbsService.setTrail({ label: 'Import', value: 'import' });
  }
}
