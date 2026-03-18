import React from 'react';
import { Form, Input, InputNumber, Button, Table, Popconfirm, Row, Col, Card, Select, TimePicker } from 'antd';
import { Employee, Service } from './types';

interface Props {
  employees: Employee[];
  setEmployees: (data: Employee[]) => void;
  services: Service[];
  setServices: (data: Service[]) => void;
}

// Danh sách các ngày trong tuần
const DAYS_OF_WEEK = [
  { label: 'Thứ 2', value: 'T2' },
  { label: 'Thứ 3', value: 'T3' },
  { label: 'Thứ 4', value: 'T4' },
  { label: 'Thứ 5', value: 'T5' },
  { label: 'Thứ 6', value: 'T6' },
  { label: 'Thứ 7', value: 'T7' },
  { label: 'Chủ Nhật', value: 'CN' },
];

const ManageStaffServiceTab: React.FC<Props> = ({ employees, setEmployees, services, setServices }) => {
  const [empForm] = Form.useForm();
  const [srvForm] = Form.useForm();

  const handleAddEmployee = (values: any) => {
    // 1. Lấy dữ liệu từ bộ chọn giờ và ngày
    const startTime = values.workingHours[0].format('HH:mm');
    const endTime = values.workingHours[1].format('HH:mm');
    const days = values.workingDays.join(', '); // Nối mảng ['T2', 'T3'] thành chuỗi "T2, T3"

    // 2. Gộp lại thành chuỗi lịch làm việc chuẩn xác
    const scheduleString = `${startTime} - ${endTime} (${days})`;

    // 3. Lưu vào danh sách
    const newEmployee: Employee = {
      id: Date.now().toString(),
      name: values.name,
      maxCustomers: values.maxCustomers,
      schedule: scheduleString, // Chuỗi lịch đã được định dạng đẹp
    };

    setEmployees([...employees, newEmployee]);
    empForm.resetFields();
  };

  const handleAddService = (values: any) => {
    setServices([...services, { id: Date.now().toString(), ...values }]);
    srvForm.resetFields();
  };

  return (
    <Row gutter={16}>
      <Col span={12}>
        <Card title="Quản lý Nhân viên" size="small">
          <Form form={empForm} layout="vertical" onFinish={handleAddEmployee}>
            <Form.Item name="name" label="Tên nhân viên" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
              <Input placeholder="VD: Nguyễn Văn A" />
            </Form.Item>
            
            <Form.Item name="maxCustomers" label="Khách tối đa/ngày" rules={[{ required: true, message: 'Vui lòng nhập số!' }]}>
              <InputNumber min={1} style={{ width: '100%' }} placeholder="VD: 5" />
            </Form.Item>

            {/* --- BỘ CHỌN LỊCH MỚI CỦA BẠN NẰM Ở ĐÂY --- */}
            <Row gutter={8}>
              <Col span={12}>
                <Form.Item name="workingDays" label="Ngày làm việc" rules={[{ required: true, message: 'Chọn ngày!' }]}>
                  <Select 
                    mode="multiple" 
                    allowClear 
                    placeholder="Chọn ngày (VD: T2, T3)" 
                    options={DAYS_OF_WEEK} 
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="workingHours" label="Khung giờ" rules={[{ required: true, message: 'Chọn giờ!' }]}>
                  <TimePicker.RangePicker 
                    format="HH:mm" 
                    placeholder={['Bắt đầu', 'Kết thúc']} 
                    style={{ width: '100%' }} 
                  />
                </Form.Item>
              </Col>
            </Row>
            {/* ------------------------------------------ */}

            <Button type="primary" htmlType="submit">Thêm nhân viên</Button>
          </Form>

          <Table 
            dataSource={employees} 
            rowKey="id" 
            size="small" 
            style={{ marginTop: 16 }} 
            columns={[
              { title: 'Tên NV', dataIndex: 'name' },
              { title: 'Tối đa', dataIndex: 'maxCustomers' },
              { 
                title: 'Lịch làm việc', 
                dataIndex: 'schedule',
                render: (text) => <strong>{text}</strong> // In đậm lên cho dễ nhìn
              },
              { 
                title: 'Xóa', 
                render: (r: Employee) => (
                  <Popconfirm title="Xóa nhân viên này?" onConfirm={() => setEmployees(employees.filter(e => e.id !== r.id))}>
                    <Button danger type="link">Xóa</Button>
                  </Popconfirm>
                ) 
              }
            ]} 
          />
        </Card>
      </Col>

      <Col span={12}>
        <Card title="Quản lý Dịch vụ" size="small">
          <Form form={srvForm} layout="vertical" onFinish={handleAddService}>
            <Form.Item name="name" label="Tên dịch vụ" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
              <Input placeholder="VD: Cắt tóc nam" />
            </Form.Item>
            <Form.Item name="price" label="Giá (VNĐ)" rules={[{ required: true, message: 'Vui lòng nhập giá!' }]}>
              <InputNumber min={0} style={{ width: '100%' }} step={10000} placeholder="VD: 100000" />
            </Form.Item>
            <Form.Item name="duration" label="Thời gian (Phút)" rules={[{ required: true, message: 'Vui lòng nhập thời gian!' }]}>
              <InputNumber min={1} style={{ width: '100%' }} step={5} placeholder="VD: 30" />
            </Form.Item>
            <Button type="primary" htmlType="submit">Thêm dịch vụ</Button>
          </Form>
          
          <Table 
            dataSource={services} 
            rowKey="id" 
            size="small" 
            style={{ marginTop: 16 }} 
            columns={[
              { title: 'Tên DV', dataIndex: 'name' },
              { title: 'Giá', dataIndex: 'price', render: (val) => `${val.toLocaleString()}đ` },
              { title: 'Thời gian', dataIndex: 'duration', render: (val) => `${val}p` },
              { 
                title: 'Xóa', 
                render: (r: Service) => (
                  <Popconfirm title="Xóa dịch vụ này?" onConfirm={() => setServices(services.filter(s => s.id !== r.id))}>
                    <Button danger type="link">Xóa</Button>
                  </Popconfirm>
                ) 
              }
            ]} 
          />
        </Card>
      </Col>
    </Row>
  );
};

export default ManageStaffServiceTab;