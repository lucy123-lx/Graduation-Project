export interface SysUser {
  userId: number;
  userName: string;
  deptName?: string; //部门ID
  phonenumber?: string;  //手机号
  status: string; //状态
  createTime?: string;
  sex?: string;
  roleIds?: number[]; //角色权限
  password?: string;
}