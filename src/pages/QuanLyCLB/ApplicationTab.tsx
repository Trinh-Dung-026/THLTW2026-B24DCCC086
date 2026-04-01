import React, { useState } from 'react';
import { Table, Button, Space, Tag, Modal, Input, Form, message, Drawer, List, Popconfirm, Select, Descriptions } from 'antd';
import moment from 'moment';
import { Application, Club, ActionHistory, AppStatus } from './types';

interface Props {
  apps: Application[];
  setApps: (data: Application[]) => void;
  clubs: Club[];
  history: ActionHistory[];
  setHistory: (data: ActionHistory[]) => void;
}

const ApplicationTab: React.FC<Props> = ({ apps, setApps, clubs, history, setHistory }) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [isRejectModalVisible, setIsRejectModalVisible] = useState(false);
  const [isHistoryVisible, setIsHistoryVisible] = useState(false);
  
  // States cho các chức năng mới (Thêm/Sửa/Xem)
  const [isFormModalVisible, setIsFormModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [viewingApp, setViewingApp] = useState<Application | null>(null);

  const [rejectForm] = Form.useForm();
  const [appForm] = Form.useForm();

  // --- XỬ LÝ DUYỆT / TỪ CHỐI HÀNG LOẠT ---
  const handleProcessApps = (status: AppStatus, reason?: string) => {
    const updatedApps = apps.map(app => 
      selectedRowKeys.includes(app.id) ? { ...app, status, rejectReason: reason } : app
    );
    
    const newHistoryEntries = selectedRowKeys.map(id => ({
      id: Date.now().toString() + Math.random().toString(),
      applicationId: id as string,
      action: status as 'Approved' | 'Rejected',
      timestamp: moment().toISOString(),
      reason: reason,
      adminName: 'Admin'
    }));

    setApps(updatedApps);
    setHistory([...newHistoryEntries, ...history]);
    setSelectedRowKeys([]);
    setIsRejectModalVisible(false);
    rejectForm.resetFields();
    message.success(`Đã ${status === 'Approved' ? 'Duyệt' : 'Từ chối'} ${selectedRowKeys.length} đơn!`);
  };

  // --- XỬ LÝ THÊM / SỬA / XÓA ĐƠN ---
  const handleOpenAdd = () => {
    setEditingAppId(null);
    appForm.resetFields();
    setIsFormModalVisible(true);
  };

  const handleOpenEdit = (record: Application) => {
    setEditingAppId(record.id);
    appForm.setFieldsValue(record);
    setIsFormModalVisible(true);
  };

  const handleViewDetail = (record: Application) => {
    setViewingApp(record);
    setIsDetailModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setApps(apps.filter(app => app.id !== id));
    message.success('Đã xóa đơn đăng ký!');
  };

  const handleSaveApp = (values: any) => {
    if (editingAppId) {
      // Cập nhật đơn cũ
      const updatedApps = apps.map(app => 
        app.id === editingAppId ? { ...app, ...values } : app
      );
      setApps(updatedApps);
      message.success('Cập nhật đơn thành công!');
    } else {
      // Thêm đơn mới
      const newApp: Application = {
        id: Date.now().toString(),
        ...values,
        status: 'Pending', // Đơn mới mặc định là Chờ duyệt
      };
      setApps([newApp, ...apps]);
      message.success('Thêm đơn mới thành công!');
    }
    setIsFormModalVisible(false);
    appForm.resetFields();
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'fullName' },
    { title: 'SĐT', dataIndex: 'phone' },
    { title: 'CLB đăng ký', render: (r: Application) => clubs.find(c => c.id === r.clubId)?.name },
    { title: 'Lý do', dataIndex: 'reason' },
    { title: 'Trạng thái', render: (r: Application) => (
      <Tag color={r.status === 'Approved' ? 'green' : r.status === 'Rejected' ? 'red' : 'orange'}>{r.status}</Tag>
    )},
    {
      title: 'Thao tác',
      render: (r: Application) => (
        <Space size="middle">
          <Button type="link" size="small" onClick={() => handleViewDetail(r)} style={{ padding: 0 }}>Xem</Button>
          <Button type="link" size="small" onClick={() => handleOpenEdit(r)} style={{ padding: 0 }}>Sửa</Button>
          <Popconfirm title="Xóa đơn đăng ký này?" onConfirm={() => handleDelete(r.id)}>
            <Button type="link" danger size="small" style={{ padding: 0 }}>Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap' }}>
        <Button type="primary" onClick={handleOpenAdd}>
          + Thêm Đơn mới
        </Button>
        <Button type="primary" style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }} disabled={selectedRowKeys.length === 0} onClick={() => handleProcessApps('Approved')}>
          Duyệt {selectedRowKeys.length} đơn
        </Button>
        <Button danger disabled={selectedRowKeys.length === 0} onClick={() => setIsRejectModalVisible(true)}>
          Từ chối {selectedRowKeys.length} đơn
        </Button>
        <Button onClick={() => setIsHistoryVisible(true)}>Xem Lịch sử thao tác</Button>
      </Space>

      <Table 
        rowSelection={{ 
          selectedRowKeys, 
          onChange: setSelectedRowKeys,
          getCheckboxProps: (record: Application) => ({
            disabled: record.status !== 'Pending', 
          }),
        }} 
        dataSource={apps} 
        columns={columns} 
        rowKey="id" 
      />

      {/* --- MODAL THÊM / SỬA ĐƠN --- */}
      <Modal 
        title={editingAppId ? "Chỉnh sửa Đơn đăng ký" : "Thêm Đơn đăng ký mới"} 
        visible={isFormModalVisible} 
        onCancel={() => setIsFormModalVisible(false)} 
        onOk={() => appForm.submit()} 
        destroyOnClose
        width={600}
      >
        <Form form={appForm} layout="vertical" onFinish={handleSaveApp}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <Form.Item name="fullName" label="Họ tên" rules={[{ required: true, message: 'Nhập họ tên!' }]}><Input /></Form.Item>
            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Email không hợp lệ!' }]}><Input /></Form.Item>
            <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true, pattern: /^0\d{9}$/, message: 'SĐT không hợp lệ (gồm 10 số)!' }]}><Input maxLength={10} /></Form.Item>
            <Form.Item name="gender" label="Giới tính" rules={[{ required: true, message: 'Chọn giới tính!' }]}>
              <Select>
                <Select.Option value="Nam">Nam</Select.Option>
                <Select.Option value="Nữ">Nữ</Select.Option>
                <Select.Option value="Khác">Khác</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <Form.Item name="address" label="Địa chỉ" rules={[{ required: true, message: 'Nhập địa chỉ!' }]}><Input /></Form.Item>
          <Form.Item name="skills" label="Sở trường"><Input /></Form.Item>
          <Form.Item name="clubId" label="Câu lạc bộ đăng ký" rules={[{ required: true, message: 'Chọn CLB!' }]}>
            <Select placeholder="Chọn câu lạc bộ...">
              {clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="reason" label="Lý do đăng ký" rules={[{ required: true, message: 'Nhập lý do!' }]}><Input.TextArea rows={3} /></Form.Item>
        </Form>
      </Modal>

      {/* --- MODAL XEM CHI TIẾT --- */}
      <Modal 
        title="Chi tiết Đơn đăng ký" 
        visible={isDetailModalVisible} 
        onCancel={() => setIsDetailModalVisible(false)} 
        footer={[<Button key="close" onClick={() => setIsDetailModalVisible(false)}>Đóng</Button>]}
        width={600}
      >
        {viewingApp && (
          <Descriptions bordered column={1} size="small">
            <Descriptions.Item label="Trạng thái">
              <Tag color={viewingApp.status === 'Approved' ? 'green' : viewingApp.status === 'Rejected' ? 'red' : 'orange'}>{viewingApp.status}</Tag>
            </Descriptions.Item>
            {viewingApp.status === 'Rejected' && viewingApp.rejectReason && (
              <Descriptions.Item label="Lý do từ chối"><span style={{ color: 'red' }}>{viewingApp.rejectReason}</span></Descriptions.Item>
            )}
            <Descriptions.Item label="Họ tên"><strong>{viewingApp.fullName}</strong></Descriptions.Item>
            <Descriptions.Item label="Email">{viewingApp.email}</Descriptions.Item>
            <Descriptions.Item label="Số điện thoại">{viewingApp.phone}</Descriptions.Item>
            <Descriptions.Item label="Giới tính">{viewingApp.gender}</Descriptions.Item>
            <Descriptions.Item label="Địa chỉ">{viewingApp.address}</Descriptions.Item>
            <Descriptions.Item label="Sở trường">{viewingApp.skills || 'Không có'}</Descriptions.Item>
            <Descriptions.Item label="CLB đăng ký"><strong>{clubs.find(c => c.id === viewingApp.clubId)?.name}</strong></Descriptions.Item>
            <Descriptions.Item label="Lý do tham gia">{viewingApp.reason}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>

      {/* Modal nhập lý do từ chối (Duyệt hàng loạt) */}
      <Modal title="Lý do từ chối" visible={isRejectModalVisible} onCancel={() => setIsRejectModalVisible(false)} onOk={() => rejectForm.submit()}>
        <Form form={rejectForm} onFinish={(values) => handleProcessApps('Rejected', values.reason)}>
          <Form.Item name="reason" rules={[{ required: true, message: 'Bắt buộc nhập lý do!' }]}>
            <Input.TextArea placeholder="Nhập lý do từ chối..." rows={4} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Drawer xem lịch sử */}
      <Drawer title="Lịch sử duyệt đơn" visible={isHistoryVisible} onClose={() => setIsHistoryVisible(false)} width={450}>
        <List
          dataSource={history}
          renderItem={item => {
            const app = apps.find(a => a.id === item.applicationId);
            return (
              <List.Item>
                <List.Item.Meta
                  title={`${item.adminName} đã ${item.action === 'Approved' ? 'Duyệt' : 'Từ chối'} đơn của ${app?.fullName || 'Ứng viên'}`}
                  description={
                    <>
                      <span>Lúc: {moment(item.timestamp).format('HH:mm DD/MM/YYYY')}</span>
                      {item.reason && <div>Lý do: <span style={{ color: 'red' }}>{item.reason}</span></div>}
                    </>
                  }
                />
              </List.Item>
            );
          }}
        />
      </Drawer>
    </div>
  );
};

export default ApplicationTab;