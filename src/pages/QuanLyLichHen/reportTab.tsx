import React from 'react';
import { Card, Row, Col, Statistic, Table } from 'antd';
import { Appointment, Service, Employee } from './types';

interface Props {
  appointments: Appointment[];
  services: Service[];
  employees: Employee[];
}

const ReportTab: React.FC<Props> = ({ appointments, services, employees }) => {
  // Chỉ tính thống kê cho các lịch đã hoàn thành
  const completedApps = appointments.filter(a => a.status === 'Hoàn thành');

  const totalRevenue = completedApps.reduce((sum, app) => {
    const srv = services.find(s => s.id === app.serviceId);
    return sum + (srv?.price || 0);
  }, 0);

  // Thống kê doanh thu theo nhân viên
  const employeeStats = employees.map(emp => {
    const empApps = completedApps.filter(a => a.employeeId === emp.id);
    const rev = empApps.reduce((sum, app) => {
      const srv = services.find(s => s.id === app.serviceId);
      return sum + (srv?.price || 0);
    }, 0);
    return { id: emp.id, name: emp.name, totalApps: empApps.length, revenue: rev };
  });

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={8}>
          <Card><Statistic title="Tổng số lịch đã hoàn thành" value={completedApps.length} suffix="Lịch" /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="Tổng doanh thu" value={totalRevenue} suffix="VNĐ" /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="Tỉ lệ hủy lịch" value={appointments.length > 0 ? Math.round((appointments.filter(a => a.status === 'Hủy').length / appointments.length) * 100) : 0} suffix="%" /></Card>
        </Col>
      </Row>

      <Card title="Thống kê theo nhân viên">
        <Table dataSource={employeeStats} rowKey="id" pagination={false} columns={[
          { title: 'Tên nhân viên', dataIndex: 'name' },
          { title: 'Số khách phục vụ thành công', dataIndex: 'totalApps' },
          { title: 'Doanh thu mang lại', dataIndex: 'revenue', render: (val) => `${val.toLocaleString()} VNĐ` }
        ]} />
      </Card>
    </div>
  );
};

export default ReportTab;