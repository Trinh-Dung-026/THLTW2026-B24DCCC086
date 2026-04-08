import React, { useState } from 'react';
import { Table, Button, Space, Popconfirm, Card, message } from 'antd';
import { Destination } from '../../types';
import DestinationModal from './DestinationModal'; 

interface Props {
  destinations: Destination[];
  setDestinations: (data: Destination[]) => void;
}

const AdminTab: React.FC<Props> = ({ destinations, setDestinations }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingData, setEditingData] = useState<Destination | null>(null);

  // Xử lý mở Modal
  const handleOpenAdd = () => {
    setEditingData(null);
    setIsModalVisible(true);
  };

  const handleOpenEdit = (record: Destination) => {
    setEditingData(record);
    setIsModalVisible(true);
  };

  const handleSaveData = (values: any) => {
    const formattedExpenses = (values.expenses || []).map((exp: any) => ({
      id: exp.id || Date.now().toString() + Math.random(),
      ...exp
    }));

    if (editingData) {
      setDestinations(destinations.map(d => d.id === editingData.id ? { ...d, ...values, expenses: formattedExpenses } : d));
      message.success('Cập nhật thành công!');
    } else {
      setDestinations([{ id: Date.now().toString(), ...values, expenses: formattedExpenses }, ...destinations]);
      message.success('Thêm mới thành công!');
    }
    setIsModalVisible(false);
  };

  const columns = [
    { title: 'Ảnh', render: (r: Destination) => <img src={r.image} alt="img" style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} /> },
    { title: 'Tên địa điểm', dataIndex: 'name' },
    { title: 'Loại hình', dataIndex: 'type' },
    { title: 'Đánh giá', dataIndex: 'rating', render: (val: number) => `${val} ⭐` },
    {
      title: 'Tổng chi phí',
      render: (r: Destination) => {
        const total = r.expenses.reduce((sum, exp) => sum + exp.amount, 0);
        return <strong>{total.toLocaleString()}đ</strong>;
      }
    },
    {
      title: 'Thao tác',
      render: (r: Destination) => (
        <Space>
          <Button type="link" onClick={() => handleOpenEdit(r)}>Sửa</Button>
          <Popconfirm title="Xóa điểm đến này?" onConfirm={() => setDestinations(destinations.filter(d => d.id !== r.id))}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <Card title="Quản lý Điểm đến (Admin)">
      <Button type="primary" onClick={handleOpenAdd} style={{ marginBottom: 16 }}>+ Thêm Điểm đến</Button>
      
      <Table dataSource={destinations} columns={columns} rowKey="id" />

      <DestinationModal 
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSave={handleSaveData}
        initialData={editingData}
      />
    </Card>
  );
};

export default AdminTab;