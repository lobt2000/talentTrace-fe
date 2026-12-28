import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { IBreadcrumb } from '../../interfaces/ui-breadcrumbs.interface';

@Component({
  selector: 'app-ui-breadcrumbs',
  templateUrl: './ui-breadcrumbs.component.html',
  styleUrls: ['./ui-breadcrumbs.component.scss'],
  standalone: false,
})
export class UiBreadcrumbsComponent {
  @Input() breadcrumbs: IBreadcrumb[];

  constructor(private router: Router) {}

  onBreadcrumb({ link }: IBreadcrumb) {
    this.router.navigate([link]);
  }
}
