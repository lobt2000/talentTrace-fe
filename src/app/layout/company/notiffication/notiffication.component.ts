import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { NotifficationService } from './services/notiffication.service';
import { Router } from '@angular/router';
import { CommonUrls } from 'src/app/shared/constansts/common/common.constants';
import {
  notifficationEnum,
  notifficationEnumKeys,
} from 'src/app/shared/constansts/notiffication.model';

@Component({
  selector: 'app-notiffication',
  templateUrl: './notiffication.component.html',
  styleUrls: ['./notiffication.component.scss'],
  imports: [CommonModule, SharedModule, TranslatePipe],
})
export class NotifficationComponent implements OnInit {
  notiffications: Array<any> = [];

  constructor(
    private notifficationService: NotifficationService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.notifficationService.getCompanyNotiffication().subscribe((res) => {
      this.notiffications = res.data;
    });
  }

  acceptNotiffiAction(notiffication) {
    this.router.navigate(
      [CommonUrls.Company, 'manager-department', 'add-manually'],
      {
        queryParams: {
          actionType: 'creation',
          id: notiffication.managerId,
          notifficationId: notiffication._id,
        },
      },
    );
  }

  declineNotiffiAction(notiffication) {
    this.notifficationService
      .declineNotiffication(notiffication._id)
      .subscribe(() => {
        notiffication.active = false;
      });
  }

  getNotifficationTitle(notiffication: notifficationEnumKeys): string {
    return notifficationEnum[notiffication];
  }
}
