export interface IBreadcrumb {
  label: string;
  value: any;
  link?: string;
  queryParams?: Record<string, unknown>;
}
