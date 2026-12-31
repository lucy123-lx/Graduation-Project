import { PageContainer, ProTable, type ProColumns } from '@ant-design/pro-components';
import { Button } from 'antd';
import { TableActions } from '@/components/TableActions';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { SysRole } from "@root/types/roleType/SysRole";
import { mockRoleList } from "@root/types/mockData.ts/SysRole";

const columns: ProColumns<SysRole>[] = [
  { title: '角色姓名', dataIndex: 'roleName' },
  { title: '角色权限', dataIndex: 'roleKey', search: false },
  //后期使用字典
  { title: '角色分类', dataIndex: 'roleSort',valueEnum: { '0': '正常', '1': '停用' } },
  { title: '状态', dataIndex: 'status', valueEnum: { '0': '正常', '1': '停用' } },
  { title: '备注', dataIndex: 'remark', valueType: 'textarea', search: false },
  { title: '创建时间', dataIndex: 'createTime', valueType: 'dateTime', search: false },
  {
    title: '操作',
    dataIndex: 'option',
    valueType: 'option',
    width: 220,
    render: (_, record) => (
      <TableActions
        max={2}
        actions={[
          {
            key: 'edit',
            icon: <EditOutlined />,
            label: '修改',
            onClick: () => console.log('修改用户', record.roleId),
          },
          {
            key: 'delete',
            label: '删除',
            icon: <DeleteOutlined />,
            danger: true,
            confirm: { title: `确认删除用户 ${record.roleName} 吗？` },
            onClick: () => console.log('删除用户', record.roleId),
          },
        ]}
      />
    ),
  },

];

export default function UserPage() {
  return (
    <PageContainer>
      <ProTable<SysRole>
        headerTitle="角色管理"
        rowKey="roleId"
        columns={columns}
        toolBarRender={() => [
          <Button key="add" type="primary" onClick={() => console.log('点击新增')}>
            新增
          </Button>,
        ]}
        request={async ({ current = 1, pageSize = 10 }) => {
          const start = (current - 1) * pageSize;
          return {
            data: mockRoleList.slice(start, start + pageSize),
            success: true,
            total: mockRoleList.length,
          };
        }}
        search={{
          labelWidth: 60,          // 两字标签用 60 更紧凑（原来是 80）
          span: 6,                 // 一行 3 个
          defaultCollapsed: false, // 默认全展开，不出现「展开」按钮
          collapseRender: false,    // 不显示「展开」按钮
          searchGutter: 16,        // 框与框之间的间距
        }}
      />
    </PageContainer>
  );
}
