import React, { useState, useEffect } from 'react';
import { Tabs, Typography } from 'antd';
import { Club, Application, ActionHistory } from './types';
import ClubListTab from './ClubListTab';
import ApplicationTab from './ApplicationTab';
import MemberTab from './MemberTab';
import DashboardTab from './DashboardTab';

const { Title } = Typography;
const { TabPane } = Tabs;

// Dữ liệu mẫu ban đầu để dễ test
const MOCK_CLUBS: Club[] = [
  { id: 'c1', avatar: 'https://cdn-icons-png.flaticon.com/512/3069/3069279.png', name: 'CLB Âm nhạc', foundedDate: '2023-01-01', description: 'Giao lưu âm nhạc', president: 'Nguyễn Văn A', isActive: true },
  { id: 'c2', avatar: 'https://cdn-icons-png.flaticon.com/512/889/889100.png', name: 'CLB Cầu lông', foundedDate: '2023-05-15', description: 'Rèn luyện sức khỏe', president: 'Trần Thị B', isActive: true }
];
const MOCK_APPS: Application[] = [
  { id: 'a1', fullName: 'Lê C', email: 'c@gmail.com', phone: '0901234567', gender: 'Nam', address: 'HN', skills: 'Hát', clubId: 'c1', reason: 'Thích âm nhạc', status: 'Pending' },
  { id: 'a2', fullName: 'Phạm D', email: 'd@gmail.com', phone: '0987654321', gender: 'Nữ', address: 'HCM', skills: 'Đánh cầu', clubId: 'c2', reason: 'Muốn tập thể thao', status: 'Approved' },
  { id: 'a3', fullName: 'Hoàng E', email: 'e@gmail.com', phone: '0912345678', gender: 'Nam', address: 'DN', skills: 'Chưa có', clubId: 'c1', reason: 'Vui là chính', status: 'Pending' }
];

const ClubManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState('1');
  const [memberTabFilter, setMemberTabFilter] = useState<string | undefined>(undefined);

  // States với LocalStorage
  const [clubs, setClubs] = useState<Club[]>(() => JSON.parse(localStorage.getItem('cm_clubs') || 'null') || MOCK_CLUBS);
  const [apps, setApps] = useState<Application[]>(() => JSON.parse(localStorage.getItem('cm_apps') || 'null') || MOCK_APPS);
  const [history, setHistory] = useState<ActionHistory[]>(() => JSON.parse(localStorage.getItem('cm_history') || 'null') || []);

  useEffect(() => { localStorage.setItem('cm_clubs', JSON.stringify(clubs)); }, [clubs]);
  useEffect(() => { localStorage.setItem('cm_apps', JSON.stringify(apps)); }, [apps]);
  useEffect(() => { localStorage.setItem('cm_history', JSON.stringify(history)); }, [history]);

  const handleGoToMembers = (clubId: string) => {
    setMemberTabFilter(clubId);
    setActiveTab('3');
  };

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 20 }}>Hệ Thống Quản Lý Câu Lạc Bộ</Title>
      
      <Tabs activeKey={activeTab} onChange={setActiveTab} type="card" size="large">
        <TabPane tab="1. Danh sách CLB" key="1">
          <ClubListTab 
             clubs={clubs} 
             setClubs={setClubs} 
             goToMembers={handleGoToMembers} 
             apps={apps} /* <--- THÊM DÒNG NÀY ĐỂ TRUYỀN DANH SÁCH ĐƠN ĐĂNG KÝ VÀO */
          />
        </TabPane>        
        <TabPane tab="2. Đơn đăng ký" key="2">
          <ApplicationTab apps={apps} setApps={setApps} clubs={clubs} history={history} setHistory={setHistory} />
        </TabPane>

        <TabPane tab="3. Quản lý Thành viên" key="3">
          <MemberTab apps={apps} setApps={setApps} clubs={clubs} initialClubId={memberTabFilter} />
        </TabPane>

        <TabPane tab="4. Báo cáo & Thống kê" key="4">
          <DashboardTab clubs={clubs} apps={apps} />
        </TabPane>
      </Tabs>
    </div>
  );
};

export default ClubManager;