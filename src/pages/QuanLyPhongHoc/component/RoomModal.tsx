import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select } from 'antd';
import { Room, RoomType } from '../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
  initialData: Room | null;
  existingRooms: Room[]; 
}

const ROOM_TYPES: RoomType[] = ['Lý thuyết', 'Thực hành', 'Hội trường'];
const MANAGERS = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'];

const RoomModal: React.FC<Props> = ({ visible, onClose, onSave, initialData, existingRooms }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (initialData) form.setFieldsValue(initialData);
      else form.resetFields();
    }
  }, [visible, initialData, form]);

  const validateRoomCode = (_: any, value: string) => {
    if (!value) return Promise.resolve();
    const isDuplicate = existingRooms.some(
      room => room.code.toLowerCase() === value.trim().toLowerCase() && room.id !== initialData?.id
    );
    return isDuplicate ? Promise.reject(new Error('Mã phòng này đã tồn tại!')) : Promise.resolve();
  };

  // Hàm kiểm tra trùng Tên phòng
  const validateRoomName = (_: any, value: string) => {
    if (!value) return Promise.resolve();
    const isDuplicate = existingRooms.some(
      room => room.name.toLowerCase() === value.trim().toLowerCase() && room.id !== initialData?.id
    );
    return isDuplicate ? Promise.reject(new Error('Tên phòng này đã tồn tại!')) : Promise.resolve();
  };

  return (
    <Modal 
      title={initialData ? "Chỉnh sửa Phòng học" : "Thêm Phòng học Mới"} 
      visible={visible} 
      onCancel={onClose} 
      onOk={() => form.submit()} 
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={onSave}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0 16px' }}>
          <Form.Item 
            name="code" 
            label="Mã phòng" 
            rules={[
              { required: true, message: 'Nhập mã phòng!' },
              { max: 10, message: 'Tối đa 10 ký tự!' },
              { validator: validateRoomCode }
            ]}
          >
            <Input placeholder="VD: P101" />
          </Form.Item>

          <Form.Item 
            name="name" 
            label="Tên phòng" 
            rules={[
              { required: true, message: 'Nhập tên phòng!' },
              { max: 50, message: 'Tối đa 50 ký tự!' },
              { validator: validateRoomName }
            ]}
          >
            <Input placeholder="Nhập tên phòng học..." />
          </Form.Item>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <Form.Item 
            name="type" 
            label="Loại phòng" 
            rules={[{ required: true, message: 'Chọn loại phòng!' }]}
          >
            <Select placeholder="-- Chọn loại --">
              {ROOM_TYPES.map(type => <Select.Option key={type} value={type}>{type}</Select.Option>)}
            </Select>
          </Form.Item>

          <Form.Item 
            name="capacity" 
            label="Số chỗ ngồi" 
            rules={[{ required: true, message: 'Nhập số chỗ ngồi!' }]}
          >
            <InputNumber min={10} max={200} style={{ width: '100%' }} placeholder="10 - 200" />
          </Form.Item>
        </div>

        <Form.Item 
          name="manager" 
          label="Người phụ trách" 
          rules={[{ required: true, message: 'Chọn người phụ trách!' }]}
        >
          <Select placeholder="-- Chọn người phụ trách --">
            {MANAGERS.map(manager => <Select.Option key={manager} value={manager}>{manager}</Select.Option>)}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default RoomModal;