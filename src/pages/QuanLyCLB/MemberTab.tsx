import React, { useState, useEffect } from 'react';
import { Table, Button, Select, Space, Modal, message, Tag } from 'antd';
import { Application, Club } from './types';

interface Props {
  apps: Application[];
  setApps: (data: Application[]) => void;
  clubs: Club[];
  initialClubId?: string;
}

const MemberTab: React.FC<Props> = ({ apps, setApps, clubs, initialClubId }) => {
  const [selectedClubFilter, setSelectedClubFilter] = useState<string | undefined>(initialClubId);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [isTransferModalVisible, setIsTransferModalVisible] = useState(false);
  const [targetClubId, setTargetClubId] = useState<string>();

  useEffect(() => {
    setSelectedClubFilter(initialClubId);
  }, [initialClubId]);

  // --- LOGIC XỬ LÝ DANH SÁCH THÀNH VIÊN + CHỦ NHIỆM ---
  
  // 1. Lấy danh sách thành viên bình thường (đã duyệt)
  let filteredMembers = apps.filter(a => a.status === 'Approved');
  if (selectedClubFilter) {
    filteredMembers = filteredMembers.filter(m => m.clubId === selectedClubFilter);
  }

  // 2. Tạo "Dòng ảo" cho Chủ nhiệm
  let finalDataSource: any[] = [];

  if (selectedClubFilter) {
    // Nếu đang lọc theo 1 CLB cụ thể
    const currentClub = clubs.find(c => c.id === selectedClubFilter);
    if (currentClub) {
      const presidentRow = {
        id: `pres_${currentClub.id}`, // ID giả lập
        fullName: currentClub.president,
        email: '---', // Chủ nhiệm không lấy từ đơn đăng ký nên để trống hoặc mặc định
        phone: '---',
        clubId: currentClub.id,
        role: 'Chủ nhiệm', // Đánh dấu chức vụ
        isPresident: true  // Cờ để kiểm soát logic
      };
      // Đưa chủ nhiệm lên đầu danh sách
      finalDataSource = [presidentRow, ...filteredMembers];
    }
  } else {
    // Nếu đang xem tất cả CLB, ta sẽ gom tất cả chủ nhiệm của các CLB lên đầu
    const allPresidents = clubs.map(c => ({
      id: `pres_${c.id}`,
      fullName: c.president,
      email: '---',
      phone: '---',
      clubId: c.id,
      role: 'Chủ nhiệm',
      isPresident: true
    }));
    finalDataSource = [...allPresidents, ...filteredMembers];
  }

  const handleTransfer = () => {
    if (!targetClubId) return message.error('Vui lòng chọn CLB để chuyển đến!');
    
    // Chỉ chuyển những đơn đăng ký thực sự (không chuyển dòng chủ nhiệm ảo)
    const realSelectedKeys = selectedRowKeys.filter(key => !key.toString().startsWith('pres_'));
    
    const updatedApps = apps.map(app => 
      realSelectedKeys.includes(app.id) ? { ...app, clubId: targetClubId } : app
    );
    
    setApps(updatedApps);
    setSelectedRowKeys([]);
    setIsTransferModalVisible(false);
    message.success(`Đã chuyển thành viên thành công!`);
  };

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Select 
          allowClear 
          placeholder="Lọc theo Câu lạc bộ" 
          style={{ width: 250 }} 
          value={selectedClubFilter} 
          onChange={setSelectedClubFilter}
        >
          {clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
        </Select>
        
        <Button 
          type="primary" 
          disabled={selectedRowKeys.length === 0} 
          onClick={() => setIsTransferModalVisible(true)}
        >
          Chuyển CLB cho {selectedRowKeys.length} thành viên
        </Button>
      </Space>

      <Table 
        rowSelection={{ 
          selectedRowKeys, 
          onChange: setSelectedRowKeys,
          getCheckboxProps: (record: any) => ({
            // Không cho phép tích chọn dòng Chủ nhiệm để chuyển CLB 
            // (Chủ nhiệm phải được đổi ở Tab Danh sách CLB)
            disabled: record.isPresident, 
          }),
        }} 
        dataSource={finalDataSource} 
        rowKey="id" 
        columns={[
          { 
            title: 'Họ tên', 
            dataIndex: 'fullName',
            render: (text, record) => (
              <span>
                {record.isPresident ? <strong>{text}</strong> : text}
              </span>
            )
          },
          { 
            title: 'Chức vụ', 
            dataIndex: 'role',
            render: (role) => role === 'Chủ nhiệm' ? <Tag color="gold">Chủ nhiệm</Tag> : <Tag color="blue">Thành viên</Tag>
          },
          { title: 'Email', dataIndex: 'email' },
          { title: 'SĐT', dataIndex: 'phone' },
          { 
            title: 'Câu lạc bộ', 
            render: (r: any) => clubs.find(c => c.id === r.clubId)?.name 
          },
        ]} 
      />

      <Modal 
        title={`Đổi Câu lạc bộ`} 
        visible={isTransferModalVisible} 
        onCancel={() => setIsTransferModalVisible(false)} 
        onOk={handleTransfer}
      >
        <p>Chọn Câu lạc bộ mới cho {selectedRowKeys.filter(k => !k.toString().startsWith('pres_')).length} thành viên đã chọn:</p>
        <Select style={{ width: '100%' }} onChange={setTargetClubId} placeholder="Chọn CLB...">
          {clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
        </Select>
      </Modal>
    </div>
  );
};

export default MemberTab;