/** 免登录模式：默认放行全部菜单与权限 */
export default function access() {
  return {
    canAdmin: true,
    hasPermission: (_perm: string) => true,
    hasRole: (_role: string) => true,
  };
}
