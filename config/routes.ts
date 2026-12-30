export default [
  {
    path: '/index',
    name: '监控面板',
    icon: 'monitor', //在iconMap中找
    component: './Welcome',
  },
  {
    path: '/',
    redirect: '/index',
  },
  {
    path: '*',
    layout: false,
    component: './404',
  },
];
