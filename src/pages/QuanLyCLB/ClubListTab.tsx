import React, { useState } from 'react';
import { Table, Button, Form, Input, DatePicker, Switch, Popconfirm, Modal, Space } from 'antd';
import moment from 'moment';
import { Club, Application } from './types';

interface Props {
  clubs: Club[];
  setClubs: (data: Club[]) => void;
  goToMembers: (clubId: string) => void;
  apps: Application[]; // Thêm props apps để lấy danh sách thành viên
}

const ClubListTab: React.FC<Props> = ({ clubs, setClubs, goToMembers, apps }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  
  // Lưu ID của CLB đang được chỉnh sửa (Nếu null nghĩa là đang Thêm mới)
  const [editingClubId, setEditingClubId] = useState<string | null>(null);

  // Mở Modal Thêm mới
  const handleOpenCreate = () => {
    setEditingClubId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  // Mở Modal Chỉnh sửa
  const handleOpenEdit = (club: Club) => {
    setEditingClubId(club.id);
    form.setFieldsValue({
      name: club.name,
      avatar: club.avatar,
      foundedDate: moment(club.foundedDate),
      president: club.president,
      description: club.description,
      isActive: club.isActive
    });
    setIsModalVisible(true);
  };

  // Xử lý Lưu (Dùng chung cho cả Thêm mới và Chỉnh sửa)
  const handleSave = (values: any) => {
    if (editingClubId) {
      // Logic Cập nhật (Chỉnh sửa)
      const updatedClubs = clubs.map(c => 
        c.id === editingClubId 
          ? { ...c, ...values, foundedDate: values.foundedDate.toISOString() } 
          : c
      );
      setClubs(updatedClubs);
    } else {
      // Logic Thêm mới
      const newClub: Club = {
        id: Date.now().toString(),
        ...values,
        foundedDate: values.foundedDate.toISOString(),
        isActive: values.isActive ?? true,
      };
      setClubs([newClub, ...clubs]);
    }
    
    setIsModalVisible(false);
    form.resetFields();
    setEditingClubId(null);
  };

  const filteredClubs = clubs.filter(c => c.name.toLowerCase().includes(searchText.toLowerCase()));

  const columns = [
    { 
      title: 'Ảnh', 
      dataIndex: 'avatar', 
      render: (url: string) => <img src={url || 'https://via.placeholder.com/40'} alt="avatar" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} /> 
    },
    { 
      title: 'Tên CLB', 
      dataIndex: 'name', 
      sorter: (a: Club, b: Club) => a.name.localeCompare(b.name) 
    },
    { 
      title: 'Ngày thành lập', 
      render: (r: Club) => moment(r.foundedDate).format('DD/MM/YYYY'), 
      sorter: (a: Club, b: Club) => moment(a.foundedDate).valueOf() - moment(b.foundedDate).valueOf() 
    },
    { title: 'Chủ nhiệm', dataIndex: 'president' },
    {
      title: 'Số lượng TV',
      render: (r: Club) => {
        // Đếm số lượng ứng viên có trạng thái 'Approved' thuộc về CLB này
        const approvedMembers = apps.filter(a => a.clubId === r.id && a.status === 'Approved').length;
        // Tổng số = 1 (Chủ nhiệm) + Số lượng thành viên đã duyệt
        return <strong style={{ color: '#1890ff' }}>{approvedMembers + 1}</strong>;
      }
    },
    { 
      title: 'Hoạt động', 
      dataIndex: 'isActive', 
      render: (active: boolean) => active ? <span style={{color: 'green'}}>Có</span> : <span style={{color: 'red'}}>Không</span> 
    },
    {
      title: 'Thao tác',
      render: (r: Club) => (
        <Space>
          <Button type="link" size="small" onClick={() => goToMembers(r.id)}>Xem TV</Button>
          <Button type="link" size="small" onClick={() => handleOpenEdit(r)}>Sửa</Button>
          <Popconfirm title="Xóa CLB này?" onConfirm={() => setClubs(clubs.filter(c => c.id !== r.id))}>
            <Button danger type="link" size="small">Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Button type="primary" onClick={handleOpenCreate}>+ Thêm CLB</Button>
        <Input.Search placeholder="Tìm theo tên CLB..." allowClear onChange={e => setSearchText(e.target.value)} style={{ width: 300 }} />
      </Space>

      <Table dataSource={filteredClubs} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />

      <Modal 
        title={editingClubId ? "Chỉnh sửa Câu Lạc Bộ" : "Thêm CLB Mới"} 
        visible={isModalVisible} 
        onCancel={() => { setIsModalVisible(false); setEditingClubId(null); form.resetFields(); }} 
        onOk={() => form.submit()} 
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="name" label="Tên CLB" rules={[{ required: true, message: 'Nhập tên CLB!' }]}><Input /></Form.Item>
          <Form.Item name="avatar" label="Link ảnh đại diện"><Input placeholder="https://..." /></Form.Item>
          <Form.Item name="foundedDate" label="Ngày thành lập" rules={[{ required: true, message: 'Chọn ngày!' }]}><DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" /></Form.Item>
          <Form.Item name="president" label="Chủ nhiệm" rules={[{ required: true, message: 'Nhập tên chủ nhiệm!' }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={3} /></Form.Item>
          <Form.Item name="isActive" label="Đang hoạt động" valuePropName="checked" initialValue={true}><Switch /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ClubListTab;