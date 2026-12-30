export default [
  {
    path: '/index',
    name: '首页',
    icon: 'smile',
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
