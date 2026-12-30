/**
 * 免登录模式下的内置菜单（结构与后端 /system/menu/getRouters 返回的 RouterVo 一致）。
 * component 字段对应 src/routes/utils.tsx 中 lazyMap 的 key。
 * 这样即使没有启动 Java 后端，也能直接看到首页与完整侧边栏。
 */
const meta = (title: string, icon?: string): RuoYi.RouterVo['meta'] => ({
  title,
  icon: icon ?? '',
  noCache: false,
  link: null,
});

const leaf = (
  path: string,
  title: string,
  component: string,
  icon?: string,
): RuoYi.RouterVo => ({
  name: title,
  path,
  hidden: false,
  redirect: '',
  component,
  meta: meta(title, icon),
});

export function getFallbackRouterVos(): RuoYi.RouterVo[] {
  return [
    {
      name: '系统管理',
      path: '/system',
      hidden: false,
      redirect: 'noRedirect',
      component: 'Layout',
      meta: meta('系统管理', 'system'),
      children: [
        leaf('user', '用户管理', 'system/user/index', 'user'),
        leaf('role', '角色管理', 'system/role/index', 'role'),
        leaf('dept', '部门管理', 'system/dept/index', 'tree'),
      //  leaf('post', '岗位管理', 'system/post/index', 'peoples'),
        leaf('config', '参数设置', 'system/config/index', 'edit'),
       // leaf('notice', '通知公告', 'system/notice/index', 'edit'),
        leaf('log', '操作日志', 'system/log/index', 'log'),
        leaf('menu', '菜单管理', 'system/menu/index', 'menu'),
        leaf('dict', '字典管理', 'system/dict/index', 'dict'),
       // leaf('oss', '文件管理', 'system/oss/index', 'server'),
       // leaf('client', '客户端管理', 'system/client/index', 'link'),
       // leaf('tenant', '租户管理', 'system/tenant/index', 'users'),
       // leaf('tenantPackage', '租户套餐', 'system/tenantPackage/index', 'dict'),
      ],
    },
    {
      name: '系统监控',
      path: '/monitor',
      hidden: false,
      redirect: 'noRedirect',
      component: 'Layout',
      meta: meta('系统监控', 'monitor'),
      children: [
        leaf('online', '在线用户', 'monitor/online/index', 'online'),
        leaf('job', '定时任务', 'monitor/job/index', 'job'),
        leaf('server', '服务监控', 'monitor/server/index', 'server'),
        leaf('cache', '缓存监控', 'monitor/cache/index', 'cache'),
        leaf('operlog', '操作日志', 'monitor/operlog/index', 'log'),
        leaf('snailjob', 'SnailJob', 'monitor/snailjob/index', 'job'),
      ],
    },
    {
      name: '开发工具',
      path: '/tool',
      hidden: true,
      redirect: 'noRedirect',
      component: 'Layout',
      meta: meta('开发工具', 'tool'),
      children: [leaf('gen', '代码生成', 'tool/gen/index', 'code')],
    },
    {
      name: '演示案例',
      path: '/demo',
      hidden: true,
      redirect: 'noRedirect',
      component: 'Layout',
      meta: meta('演示案例', 'edit'),
      children: [
        leaf('demo', '基础示例', 'demo/demo/index', 'edit'),
        leaf('tree', '树形结构', 'demo/tree/index', 'tree'),
      ],
    },
  ];
}
