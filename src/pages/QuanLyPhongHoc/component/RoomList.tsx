import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, Popconfirm, Tooltip, Card, Tag } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Room } from '../types';

interface Props {
  rooms: Room[];
  onEdit: (room: Room) => void;
  onDelete: (id: string) => void;
  onAddNew: () => void;
}

const MANAGERS = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'];

const RoomList: React.FC<Props> = ({ rooms, onEdit, onDelete, onAddNew }) => {
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState<string | undefined>(undefined);
  const [filterManager, setFilterManager] = useState<string | undefined>(undefined);

  let displayRooms = rooms.filter(r => 
    r.code.toLowerCase().includes(searchText.toLowerCase()) || 
    r.name.toLowerCase().includes(searchText.toLowerCase())
  );
  if (filterType) displayRooms = displayRooms.filter(r => r.type === filterType);
  if (filterManager) displayRooms = displayRooms.filter(r => r.manager === filterManager);

  const columns = [
    { title: 'Mã phòng', dataIndex: 'code', width: 120, render: (text: string) => <strong>{text}</strong> },
    { title: 'Tên phòng', dataIndex: 'name' },
    { 
      title: 'Loại phòng', 
      dataIndex: 'type',
      render: (type: string) => {
        let color = type === 'Lý thuyết' ? 'blue' : type === 'Thực hành' ? 'orange' : 'purple';
        return <Tag color={color}>{type}</Tag>;
      }
    },
    { 
      title: 'Số chỗ', 
      dataIndex: 'capacity', 
      sorter: (a: Room, b: Room) => a.capacity - b.capacity, 
      width: 100 
    },
    { title: 'Người phụ trách', dataIndex: 'manager' },
    {
      title: 'Thao tác',
      width: 120,
      render: (record: Room) => {
        const canDelete = record.capacity < 30;

        return (
          <Space>
            <Button type="text" icon={<EditOutlined />} style={{ color: '#1890ff' }} onClick={() => onEdit(record)} />
            
            {canDelete ? (
              <Popconfirm title="Cảnh báo: Bạn có chắc muốn xóa phòng này?" onConfirm={() => onDelete(record.id)}>
                <Button type="text" danger icon={<DeleteOutlined />} />
              </Popconfirm>
            ) : (
              <Tooltip title="Chỉ được phép xóa phòng có dưới 30 chỗ ngồi">
                <Button type="text" disabled danger icon={<DeleteOutlined />} />
              </Tooltip>
            )}
          </Space>
        );
      }
    }
  ];

  return (
    <Card title="Danh sách Phòng học" extra={<Button type="primary" onClick={onAddNew}>+ Thêm phòng mới</Button>}>
      <Space style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap' }}>
        <Input.Search 
          placeholder="Tìm mã, tên phòng..." 
          allowClear 
          onChange={e => setSearchText(e.target.value)} 
          style={{ width: 250 }} 
        />
        <Select allowClear placeholder="Lọc theo Loại phòng" style={{ width: 180 }} onChange={setFilterType}>
          <Select.Option value="Lý thuyết">Lý thuyết</Select.Option>
          <Select.Option value="Thực hành">Thực hành</Select.Option>
          <Select.Option value="Hội trường">Hội trường</Select.Option>
        </Select>
        <Select allowClear placeholder="Lọc Người phụ trách" style={{ width: 200 }} onChange={setFilterManager}>
          {MANAGERS.map(m => <Select.Option key={m} value={m}>{m}</Select.Option>)}
        </Select>
      </Space>

      <Table dataSource={displayRooms} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />
    </Card>
  );
};

export default RoomList;