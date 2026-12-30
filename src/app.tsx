import { AvatarDropdown, AvatarName, Footer } from '@/components';
import { convertRoutes } from '@/routes/utils';
import { getFallbackRouterVos } from '@/routes/fallbackRouters';
import { LinkOutlined } from '@ant-design/icons';
import type { Settings as LayoutSettings } from '@ant-design/pro-components';
import { SettingDrawer } from '@ant-design/pro-components';
import type { RequestConfig, RunTimeLayoutConfig } from '@umijs/max';
import { Link, Navigate } from '@umijs/max';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import React from 'react';
import defaultSettings from '../config/defaultSettings';
import { errorConfig } from './requestErrorConfig';

dayjs.extend(relativeTime);

const isDev = process.env.NODE_ENV === 'development';

/**
 * 免登录模式：直接使用内置菜单生成动态路由，无需后端 /system/menu/getRouters。
 * patchClientRoutes 阶段同步注入，打开页面即可看到首页与完整侧边栏。
 */
const dynamicRoutesCache: any[] = convertRoutes(getFallbackRouterVos());

/**
 * 把嵌套的动态路由扁平化为 react-router 顶层路由 (path 为绝对路径)
 */
function flattenForRouter(rs: any[]): any[] {
  const flat: any[] = [];
  for (const r of rs) {
    if (r.component) {
      flat.push({ path: r.path, element: r.component });
    } else if (r.redirect) {
      flat.push({ path: r.path, element: <Navigate to={r.redirect} replace /> });
    }
    if (r.routes && r.routes.length) {
      flat.push(...flattenForRouter(r.routes));
    }
  }
  return flat;
}

/**
 * patchClientRoutes - 把动态路由注入到根 layout route 的 children 下
 * 这样动态页面会被 ProLayout 包裹（含侧边栏和头部）
 */
export function patchClientRoutes({ routes }: { routes: any[] }) {
  if (!dynamicRoutesCache.length) return;
  const flat = flattenForRouter(dynamicRoutesCache);
  const layoutRoute = routes.find(
    (r) => r.isLayout || r.id === 'ant-design-pro-layout',
  );
  if (layoutRoute) {
    if (!layoutRoute.children) layoutRoute.children = [];
    layoutRoute.children.unshift(...flat);
  } else {
    routes.unshift(...flat);
  }
}

export async function getInitialState(): Promise<{
  settings?: Partial<LayoutSettings>;
  currentUser?: RuoYi.SysUserVo;
  permissions?: string[];
  roles?: string[];
  loading?: boolean;
}> {
  return {
    currentUser: {
      userId: 1,
      userName: 'admin',
      nickName: '管理员',
    } as RuoYi.SysUserVo,
    permissions: ['*:*:*'],
    roles: ['admin'],
    settings: defaultSettings as Partial<LayoutSettings>,
  };
}

export const layout: RunTimeLayoutConfig = ({
  initialState,
  setInitialState,
}) => {
  return {
    avatarProps: {
      src: initialState?.currentUser?.avatar,
      title: <AvatarName />,
      render: (_, avatarChildren) => {
        return <AvatarDropdown>{avatarChildren}</AvatarDropdown>;
      },
    },
    waterMarkProps: {
      content: initialState?.currentUser?.nickName,
    },
    footerRender: () => <Footer />,
    onPageChange: () => {},
    menuDataRender: (menuData) => {
      if (!dynamicRoutesCache.length) return menuData;
      return [...menuData, ...dynamicRoutesCache];
    },
    menuItemRender: (item, dom) => {
      // 外链菜单 (target=_blank) 用 a 标签新窗口打开
      if (item.target === '_blank' && item.path) {
        return (
          <a href={item.path} target="_blank" rel="noreferrer">
            {dom}
          </a>
        );
      }
      // 内部菜单用 Link 跳转
      if (item.path) {
        return <Link to={item.path}>{dom}</Link>;
      }
      return dom;
    },
    links: isDev
      ? [
          <Link key="openapi" to="/umi/plugin/openapi" target="_blank">
            <LinkOutlined />
            <span>OpenAPI 文档</span>
          </Link>,
        ]
      : [],
    menuHeaderRender: undefined,
    childrenRender: (children) => {
      return (
        <>
          {children}
          {isDev && (
            <SettingDrawer
              disableUrlParams
              enableDarkTheme
              settings={initialState?.settings}
              onSettingChange={(settings) => {
                setInitialState((preInitialState) => ({
                  ...preInitialState,
                  settings,
                }));
              }}
            />
          )}
        </>
      );
    },
    ...initialState?.settings,
  };
};

export const request: RequestConfig = {
  baseURL: '/api',
  ...errorConfig,
};
