import React, { useState } from 'react';
import { message, Typography } from 'antd';
import { Room } from './types';
import RoomList from './component/RoomList';
import RoomModal from './component/RoomModal';

const { Title } = Typography;


const MOCK_ROOMS: Room[] = [
  { id: '1', code: 'P101', name: 'Phòng Toán', capacity: 40, type: 'Lý thuyết', manager: 'Nguyễn Văn A' },
  { id: '2', code: 'Lab01', name: 'Phòng Máy tính 1', capacity: 25, type: 'Thực hành', manager: 'Trần Thị B' },
  { id: '3', code: 'HTA', name: 'Hội trường A', capacity: 150, type: 'Hội trường', manager: 'Lê Văn C' },
];

const RoomManager: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(MOCK_ROOMS);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  const handleOpenAdd = () => {
    setEditingRoom(null);
    setIsModalVisible(true);
  };

  const handleOpenEdit = (room: Room) => {
    setEditingRoom(room);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setRooms(rooms.filter(r => r.id !== id));
    message.success('Đã xóa phòng học thành công!');
  };

  const handleSave = (values: any) => {
    if (editingRoom) {
      setRooms(rooms.map(r => r.id === editingRoom.id ? { ...r, ...values } : r));
      message.success('Cập nhật thông tin thành công!');
    } else {
      const newRoom: Room = {
        id: Date.now().toString(), 
        ...values
      };
      setRooms([newRoom, ...rooms]);
      message.success('Thêm phòng mới thành công!');
    }
    setIsModalVisible(false);
  };

  return (
    <div style={{ padding: 24, background: '#f5f5f5', minHeight: '100vh' }}>
      <Title level={3} style={{ marginBottom: 24 }}>Hệ Thống Quản Lý Phòng Học</Title>
      
      <RoomList 
        rooms={rooms} 
        onEdit={handleOpenEdit} 
        onDelete={handleDelete} 
        onAddNew={handleOpenAdd}
      />

      <RoomModal 
        visible={isModalVisible} 
        onClose={() => setIsModalVisible(false)} 
        onSave={handleSave} 
        initialData={editingRoom}
        existingRooms={rooms} 
      />
    </div>
  );
};

export default RoomManager;