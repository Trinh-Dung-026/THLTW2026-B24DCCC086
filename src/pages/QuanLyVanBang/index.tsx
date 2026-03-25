import React, { useState, useEffect } from 'react';
import { Tabs, Typography } from 'antd';
import { DiplomaBook, GraduationDecision, CustomField, Diploma } from './types';
import DiplomaBookTab from './DiplomaBookTab';
import TemplateConfigTab from './TemplateConfigTab';
import DiplomaManagerTab from './DiplomaManagerTab';
import SearchTab from './SearchTab';

const { Title } = Typography;
const { TabPane } = Tabs;

const DiplomaSystem: React.FC = () => {
  // --- Khởi tạo State từ LocalStorage ---
  const [books, setBooks] = useState<DiplomaBook[]>(() => JSON.parse(localStorage.getItem('dip_books') || 'null') || []);
  const [decisions, setDecisions] = useState<GraduationDecision[]>(() => JSON.parse(localStorage.getItem('dip_decisions') || 'null') || []);
  const [customFields, setCustomFields] = useState<CustomField[]>(() => JSON.parse(localStorage.getItem('dip_fields') || 'null') || []);
  const [diplomas, setDiplomas] = useState<Diploma[]>(() => JSON.parse(localStorage.getItem('dip_diplomas') || 'null') || []);

  // --- Lưu State khi có thay đổi ---
  useEffect(() => { localStorage.setItem('dip_books', JSON.stringify(books)); }, [books]);
  useEffect(() => { localStorage.setItem('dip_decisions', JSON.stringify(decisions)); }, [decisions]);
  useEffect(() => { localStorage.setItem('dip_fields', JSON.stringify(customFields)); }, [customFields]);
  useEffect(() => { localStorage.setItem('dip_diplomas', JSON.stringify(diplomas)); }, [diplomas]);

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 20 }}>Hệ Thống Quản Lý & Tra Cứu Văn Bằng</Title>
      
      <Tabs defaultActiveKey="1" type="card">
        <TabPane tab="1. Quản lý Sổ & Quyết định" key="1">
          <DiplomaBookTab books={books} setBooks={setBooks} decisions={decisions} setDecisions={setDecisions} />
        </TabPane>
        
        <TabPane tab="2. Biểu mẫu Phụ lục" key="2">
          <TemplateConfigTab customFields={customFields} setCustomFields={setCustomFields} />
        </TabPane>

        <TabPane tab="3. Cấp phát Văn bằng" key="3">
          <DiplomaManagerTab diplomas={diplomas} setDiplomas={setDiplomas} decisions={decisions} customFields={customFields} books={books} setBooks={setBooks} />
        </TabPane>

        <TabPane tab="4. Tra cứu Văn bằng" key="4">
          <SearchTab diplomas={diplomas} decisions={decisions} setDecisions={setDecisions} customFields={customFields} />
        </TabPane>
      </Tabs>
    </div>
  );
};

export default DiplomaSystem;