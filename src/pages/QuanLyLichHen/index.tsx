import React, { useState, useEffect } from 'react';
import { Tabs, Typography } from 'antd';
import { Employee, Service, Appointment, Review } from './types';
import ManageStaffServiceTab from './manageStaffServiceTab';
import BookingTab from './bookingTab';
import ReviewTab from './reviewTab';
import ReportTab from './reportTab';

const { Title } = Typography;
const { TabPane } = Tabs;

// Dữ liệu mẫu khởi tạo
const MOCK_EMPS: Employee[] = [{ id: 'e1', name: 'Nguyễn Văn A', maxCustomers: 5, schedule: '9h-17h T2-T6' }];
const MOCK_SRVS: Service[] = [{ id: 's1', name: 'Cắt tóc nam', price: 100000, duration: 30 }];

const BookingApp: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(() => JSON.parse(localStorage.getItem('bk_emps') || 'null') || MOCK_EMPS);
  const [services, setServices] = useState<Service[]>(() => JSON.parse(localStorage.getItem('bk_srvs') || 'null') || MOCK_SRVS);
  const [appointments, setAppointments] = useState<Appointment[]>(() => JSON.parse(localStorage.getItem('bk_apps') || 'null') || []);
  const [reviews, setReviews] = useState<Review[]>(() => JSON.parse(localStorage.getItem('bk_revs') || 'null') || []);

  useEffect(() => { localStorage.setItem('bk_emps', JSON.stringify(employees)); }, [employees]);
  useEffect(() => { localStorage.setItem('bk_srvs', JSON.stringify(services)); }, [services]);
  useEffect(() => { localStorage.setItem('bk_apps', JSON.stringify(appointments)); }, [appointments]);
  useEffect(() => { localStorage.setItem('bk_revs', JSON.stringify(reviews)); }, [reviews]);

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>Hệ Thống Đặt Lịch Dịch Vụ</Title>
      
      <Tabs defaultActiveKey="2" type="card">
        <TabPane tab="1. Nhân viên & Dịch vụ" key="1">
          <ManageStaffServiceTab employees={employees} setEmployees={setEmployees} services={services} setServices={setServices} />
        </TabPane>
        
        <TabPane tab="2. Quản lý Lịch hẹn" key="2">
          <BookingTab appointments={appointments} setAppointments={setAppointments} employees={employees} services={services} />
        </TabPane>

        <TabPane tab="3. Đánh giá" key="3">
          <ReviewTab appointments={appointments} reviews={reviews} setReviews={setReviews} employees={employees} />
        </TabPane>

        <TabPane tab="4. Báo cáo" key="4">
          <ReportTab appointments={appointments} services={services} employees={employees} />
        </TabPane>
      </Tabs>
    </div>
  );
};

export default BookingApp;