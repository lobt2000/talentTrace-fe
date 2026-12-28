import { provideNativeDateAdapter } from '@angular/material/core';

/** Used by the app and by the specs, so a missing one shows up in the specs. */
export const uiProviders = [provideNativeDateAdapter()];
