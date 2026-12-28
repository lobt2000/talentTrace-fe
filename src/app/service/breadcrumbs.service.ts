import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, debounceTime, map } from 'rxjs';
import { IBreadcrumb } from '../shared/interfaces/ui-breadcrumbs.interface';

/** The page sets the first breadcrumb, the view in it the trail and a nested view the last. */
@Injectable({
  providedIn: 'root',
})
export class BreadcrumbsService {
  private root$ = new BehaviorSubject<IBreadcrumb | null>(null);
  private trail$ = new BehaviorSubject<IBreadcrumb[]>([]);
  private leaf$ = new BehaviorSubject<IBreadcrumb | null>(null);

  /** The delay keeps changes made during a render out of that same render. */
  breadcrumbs = combineLatest([this.root$, this.trail$, this.leaf$]).pipe(
    debounceTime(10),
    map(([root, trail, leaf]) => [root, ...trail, leaf].filter(Boolean)),
  );

  setDefault(breadcrumb: IBreadcrumb) {
    this.root$.next(breadcrumb);
  }

  setTrail(...trail: IBreadcrumb[]) {
    this.trail$.next(trail);
  }

  setLeaf(breadcrumb: IBreadcrumb | null) {
    this.leaf$.next(breadcrumb);
  }
}
