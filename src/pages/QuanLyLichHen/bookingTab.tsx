import React from 'react';
import { Form, Input, Button, Table, Select, DatePicker, TimePicker, Card, message, Tag} from 'antd';
import moment from 'moment';
import { Employee, Service, Appointment, AppointmentStatus } from './types';

interface Props {
  appointments: Appointment[];
  setAppointments: (data: Appointment[]) => void;
  employees: Employee[];
  services: Service[];
}

const STATUS_COLORS: Record<AppointmentStatus, string> = {
  'Chờ duyệt': 'orange', 'Xác nhận': 'blue', 'Hoàn thành': 'green', 'Hủy': 'red'
};

const BookingTab: React.FC<Props> = ({ appointments, setAppointments, employees, services }) => {
  const [form] = Form.useForm();

  const handleBooking = (values: any) => {
    const dateStr = values.date.format('YYYY-MM-DD');
    const timeStr = values.time.format('HH:mm');

    // Thuật toán kiểm tra trùng lịch (Cùng ngày, cùng giờ, cùng nhân viên, và chưa bị hủy)
    const isConflict = appointments.some(app => 
      app.employeeId === values.employeeId && 
      app.date === dateStr && 
      app.time === timeStr &&
      app.status !== 'Hủy'
    );

    if (isConflict) {
      message.error('Nhân viên này đã có lịch hẹn vào thời gian này. Vui lòng chọn giờ khác!');
      return;
    }

    // Kiểm tra giới hạn khách/ngày của nhân viên
    const emp = employees.find(e => e.id === values.employeeId);
    const countToday = appointments.filter(app => app.employeeId === values.employeeId && app.date === dateStr && app.status !== 'Hủy').length;
    
    if (emp && countToday >= emp.maxCustomers) {
      message.error(`Nhân viên ${emp.name} đã phục vụ tối đa ${emp.maxCustomers} khách trong ngày ${dateStr}!`);
      return;
    }

    const newApp: Appointment = {
      id: Date.now().toString(),
      customerName: values.customerName,
      phone: values.phone,
      employeeId: values.employeeId,
      serviceId: values.serviceId,
      date: dateStr,
      time: timeStr,
      status: 'Chờ duyệt'
    };

    setAppointments([newApp, ...appointments]);
    form.resetFields();
    message.success('Đặt lịch thành công!');
  };

  const updateStatus = (id: string, newStatus: AppointmentStatus) => {
    setAppointments(appointments.map(app => app.id === id ? { ...app, status: newStatus } : app));
    message.success(`Đã cập nhật trạng thái thành: ${newStatus}`);
  };

  return (
    <Card title="Quản lý Lịch hẹn">
      <Form form={form} layout="inline" onFinish={handleBooking} style={{ marginBottom: 20 }}>
        <Form.Item name="customerName" rules={[{ required: true }]}><Input placeholder="Tên khách" /></Form.Item>
        {/* Thay thế Form.Item nhập số điện thoại cũ bằng đoạn này */}
        <Form.Item 
          name="phone" 
          rules={[
            { required: true, message: 'Vui lòng nhập số điện thoại!' },
            { 
              pattern: /^0[35789]\d{8}$/, 
              message: 'Số điện thoại không hợp lệ! (VD: 0912345678)' 
            }
          ]}
        >
          <Input placeholder="Số điện thoại" maxLength={10} />
        </Form.Item>
        <Form.Item name="serviceId" rules={[{ required: true }]}><Select placeholder="Chọn dịch vụ" style={{ width: 150 }}>{services.map(s => <Select.Option key={s.id} value={s.id}>{s.name}</Select.Option>)}</Select></Form.Item>
        <Form.Item name="employeeId" rules={[{ required: true }]}><Select placeholder="Chọn nhân viên" style={{ width: 150 }}>{employees.map(e => <Select.Option key={e.id} value={e.id}>{e.name}</Select.Option>)}</Select></Form.Item>
        <Form.Item name="date" rules={[{ required: true }]}><DatePicker placeholder="Ngày" format="DD/MM/YYYY" /></Form.Item>
        <Form.Item name="time" rules={[{ required: true }]}><TimePicker placeholder="Giờ" format="HH:mm" /></Form.Item>
        <Form.Item><Button type="primary" htmlType="submit">Đặt lịch</Button></Form.Item>
      </Form>

      <Table dataSource={appointments} rowKey="id" columns={[
        { title: 'Khách hàng', render: (r: Appointment) => <>{r.customerName} <br/><small>{r.phone}</small></> },
        { title: 'Dịch vụ', render: (r: Appointment) => services.find(s => s.id === r.serviceId)?.name },
        { title: 'Nhân viên', render: (r: Appointment) => employees.find(e => e.id === r.employeeId)?.name },
        { title: 'Thời gian', render: (r: Appointment) => <strong>{r.time} - {moment(r.date).format('DD/MM/YYYY')}</strong> },
        { title: 'Trạng thái', render: (r: Appointment) => <Tag color={STATUS_COLORS[r.status]}>{r.status}</Tag> },
        { title: 'Thao tác', render: (r: Appointment) => (
          <Select value={r.status} size="small" onChange={(val) => updateStatus(r.id, val as AppointmentStatus)} style={{ width: 120 }}>
            <Select.Option value="Chờ duyệt">Chờ duyệt</Select.Option>
            <Select.Option value="Xác nhận">Xác nhận</Select.Option>
            <Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
            <Select.Option value="Hủy">Hủy</Select.Option>
          </Select>
        )}
      ]} />
    </Card>
  );
};

export default BookingTab;