import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  distinctUntilChanged,
  map,
  switchMap,
  timer,
} from 'rxjs';

const HIDE_DELAY = 150;

/** Counts running requests, so the loader stays until the last one ends. */
@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private running = new BehaviorSubject(0);

  /** Hides with a short delay so that chained requests don't make it flicker. */
  loading$ = this.running.pipe(
    map((count) => count > 0),
    distinctUntilChanged(),
    switchMap((busy) => timer(busy ? 0 : HIDE_DELAY).pipe(map(() => busy))),
    distinctUntilChanged(),
  );

  start() {
    this.running.next(this.running.value + 1);
  }

  stop() {
    this.running.next(Math.max(0, this.running.value - 1));
  }
}
