/** 角色数据类型 */
export interface SysRole {
    roleId: number;
    roleName: string;
    roleKey: string;
    //后期字典
    roleSort: number;
    status: string;

    remark?: string;
    createTime?: string;

    menuCheckStrictly?: boolean;
    /** 数据范围：1=全部 2=自定义 3=本部门 4=本部门及以下 5=仅本人 6=部门及以下或本人 */
    dataScope?: string;
    /** 自定义数据权限关联的部门 ID 集合 */
    deptIds?: number[];
    deptCheckStrictly?: boolean;
}