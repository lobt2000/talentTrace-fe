export interface ISidebarItem {
  name: string;
  icon: string;
  link?: string;
}

/** Items without a link are planned and shown as "Arriving soon". */
export const SidebarItemsManager: ISidebarItem[] = [
  {
    name: 'Vacancy dashboard',
    icon: 'work_outline',
    link: '/manager/vacancy-dashboard',
  },
  {
    name: 'All candidates',
    icon: 'person_search',
    link: '/manager/candidates',
  },
  {
    name: 'Employee dashboard',
    icon: 'groups',
    link: '/manager/employee-dashboard',
  },
  { name: 'Messenger', icon: 'chat_bubble_outline' },
];

export const SidebarItemsCompany: ISidebarItem[] = [
  {
    name: 'Managers',
    icon: 'supervisor_account',
    link: '/company/manager-department',
  },
  {
    name: 'Company members',
    icon: 'groups',
    link: '/company/company-members',
  },
  {
    name: 'Notifications',
    icon: 'notifications_none',
    link: '/company/notiffications',
  },
];
