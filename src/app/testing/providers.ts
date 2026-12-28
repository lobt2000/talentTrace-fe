import {
  EnvironmentProviders,
  Provider,
  Type,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { uiProviders } from '../app.providers';

/** What nearly every component of the app needs. Requests never leave the test. */
export const testProviders = (): (Provider | EnvironmentProviders)[] => [
  provideZoneChangeDetection(),
  provideHttpClient(withInterceptorsFromDi()),
  provideHttpClientTesting(),
  provideRouter([]),
  provideTranslateService(),
  ...uiProviders,
];

export const createComponent = <T>(
  component: Type<T>,
  inputs: Record<string, unknown> = {},
): ComponentFixture<T> => {
  const fixture = TestBed.createComponent(component);
  Object.entries(inputs).forEach(([name, value]) =>
    fixture.componentRef.setInput(name, value),
  );
  fixture.detectChanges();
  return fixture;
};
