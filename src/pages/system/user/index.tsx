import { PageContainer, ProTable, type ProColumns } from '@ant-design/pro-components';
import type { SysUser } from '@root/types/userType/SysUser';
import { mockUsers } from '@root/types/mockData.ts/SysUser';
import { Button } from 'antd';
import { TableActions } from '@/components/TableActions';
import { DeleteOutlined , EditOutlined } from '@ant-design/icons';

const columns: ProColumns<SysUser>[] = [
  { title: '用户名', dataIndex: 'userName' },
  { title: '部门', dataIndex: 'deptName' },
  { title: '手机号', dataIndex: 'phonenumber' },
  //后期使用字典
  { title: '状态', dataIndex: 'status', valueEnum: { '0': '正常', '1': '停用' } },
  { title: '创建时间', dataIndex: 'createTime', valueType: 'dateTime' },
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
            icon:<EditOutlined />,
            label: '修改',
            onClick: () => console.log('修改用户', record.userId),
          },
          {
            key: 'delete',
            label: '删除',
            icon:<DeleteOutlined />,
            danger: true,
            confirm: { title: `确认删除用户 ${record.userName} 吗？` },
            onClick: () => console.log('删除用户', record.userId),
          },
          {
            key: 'authRole',
            label: '分配角色',
            onClick: () => console.log('分配角色', record.userId),
          },
        ]}
      />
    ),
  },

];

export default function UserPage() {
  return (
    <PageContainer>
      <ProTable<SysUser>
        headerTitle="用户管理"
        rowKey="userId"
        columns={columns}
        toolBarRender={() => [
          <Button key="add  " type="primary" onClick={() => console.log('点击新增')}>
            新增
          </Button>,
        ]}
        request={async ({ current = 1, pageSize = 10 }) => {
          const start = (current - 1) * pageSize;
          return {
            data: mockUsers.slice(start, start + pageSize),
            success: true,
            total: mockUsers.length,
          };
        }}
        //查询按钮
        search={{ labelWidth: 80 }}
      />
    </PageContainer>
  );
}
