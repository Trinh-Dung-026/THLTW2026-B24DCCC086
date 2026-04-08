import React, { useEffect } from 'react';
import { Modal, Form, Select, DatePicker, TimePicker, message, Row, Col } from 'antd';
import moment from 'moment';
import { Destination, Itinerary } from '../../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
  destinations: Destination[];
  itinerary: Itinerary; 
}

const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371; 
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))); 
};

const AddModal: React.FC<Props> = ({ visible, onClose, onSave, destinations }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) form.resetFields();
  }, [visible, form]);

  const handleValuesChange = (changedValues: any, allValues: any) => {
    const { departurePointId, destinationId, departureTime } = allValues;

    if ((changedValues.departurePointId || changedValues.destinationId || changedValues.departureTime) 
        && departurePointId && destinationId && departureTime) {
      
      if (departurePointId !== 'hotel') {
        const depData = destinations.find(d => d.id === departurePointId);
        const destData = destinations.find(d => d.id === destinationId);

        if (depData && destData && depData.lat && destData.lat) {
          // Lúc này TypeScript đã chắc chắn 100% depData và destData có dữ liệu
          const dist = calculateDistance(depData.lat, depData.lng, destData.lat, destData.lng);
          const hours = dist / 60; // Vận tốc 60km/h
          
          const newArrivalTime = moment(departureTime).add(hours, 'hours');
          form.setFieldsValue({ arrivalTime: newArrivalTime });
          message.success(`Đã tự động ước tính: ${Math.round(dist)}km (~${hours.toFixed(1)}h di chuyển)`);
        }
      } else {
        const newArrivalTime = moment(departureTime).add(30, 'minutes');
        form.setFieldsValue({ arrivalTime: newArrivalTime });
        message.info('Xuất phát từ Khách sạn: Ước tính mặc định 30 phút di chuyển.');
      }
    }
  };

  return (
    <Modal title="Thêm Lộ trình Di chuyển" visible={visible} onCancel={onClose} onOk={() => form.submit()} destroyOnClose width={600}>
      <Form form={form} layout="vertical" onFinish={onSave} onValuesChange={handleValuesChange}>
        
        <Form.Item name="date" label="Ngày tham quan" rules={[{ required: true, message: 'Chọn ngày!' }]}>
          <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} placeholder="Chọn ngày..." />
        </Form.Item>

        <Row gutter={16}>
          <Col span={14}>
            <Form.Item name="departurePointId" label="Điểm xuất phát" rules={[{ required: true, message: 'Chọn điểm xuất phát!' }]}>
              <Select showSearch optionFilterProp="children" placeholder="-- Chọn nơi bắt đầu --">
                <Select.Option value="hotel" style={{ fontWeight: 'bold', color: '#1890ff' }}>🏨 Khách sạn / Nơi lưu trú</Select.Option>
                {destinations.map(d => <Select.Option key={d.id} value={d.id}>{d.name}</Select.Option>)}
              </Select>
            </Form.Item>
          </Col>
          <Col span={10}>
            <Form.Item name="departureTime" label="Giờ xuất phát" rules={[{ required: true, message: 'Chọn giờ!' }]}>
              <TimePicker format="HH:mm" style={{ width: '100%' }} placeholder="VD: 08:00" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={14}>
            <Form.Item name="destinationId" label="Điểm đến (Tham quan)" rules={[{ required: true, message: 'Chọn điểm đến!' }]}>
              <Select showSearch optionFilterProp="children" placeholder="-- Chọn điểm đến --">
                {destinations.map(d => <Select.Option key={d.id} value={d.id}>{d.name}</Select.Option>)}
              </Select>
            </Form.Item>
          </Col>
          <Col span={10}>
            <Form.Item name="arrivalTime" label="Giờ đến nơi (Dự kiến)" rules={[{ required: true, message: 'Chọn giờ!' }]} tooltip="Hệ thống tự tính dựa vào khoảng cách. Bạn có thể tự sửa lại nếu muốn.">
              <TimePicker format="HH:mm" style={{ width: '100%' }} placeholder="VD: 08:30" />
            </Form.Item>
          </Col>
        </Row>

      </Form>
    </Modal>
  );
};

export default AddModal;