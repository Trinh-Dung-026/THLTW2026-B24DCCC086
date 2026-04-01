import React from 'react';
import { Row, Col, Card, Statistic, Tooltip, Typography } from 'antd';
import { Club, Application } from './types';

const { Text } = Typography;

interface Props {
  clubs: Club[];
  apps: Application[];
}

const DashboardTab: React.FC<Props> = ({ clubs, apps }) => {
  const pendingCount = apps.filter(a => a.status === 'Pending').length;
  const approvedCount = apps.filter(a => a.status === 'Approved').length;
  const rejectedCount = apps.filter(a => a.status === 'Rejected').length;

  const chartData = clubs.map(club => {
    const clubApps = apps.filter(a => a.clubId === club.id);
    return {
      clubName: club.name,
      pending: clubApps.filter(a => a.status === 'Pending').length,
      approved: clubApps.filter(a => a.status === 'Approved').length,
      rejected: clubApps.filter(a => a.status === 'Rejected').length,
    };
  });

  const maxCount = Math.max(
    ...chartData.map(d => Math.max(d.pending, d.approved, d.rejected)),
    1 
  );

  // Khai báo chiều cao cứng bằng Pixel thay vì phần trăm
  const MAX_CHART_HEIGHT = 250; 
  const BAR_MAX_HEIGHT = 200; 

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}><Card><Statistic title="Tổng số CLB" value={clubs.length} /></Card></Col>
        <Col span={6}><Card><Statistic title="Đơn Chờ duyệt" value={pendingCount} valueStyle={{ color: '#faad14' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Thành viên (Đã duyệt)" value={approvedCount} valueStyle={{ color: '#52c41a' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Đơn Từ chối" value={rejectedCount} valueStyle={{ color: '#ff4d4f' }} /></Card></Col>
      </Row>

      <Card title="Biểu đồ Thống kê Đơn đăng ký theo Câu lạc bộ">
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: MAX_CHART_HEIGHT, paddingBottom: 10, borderBottom: '1px solid #f0f0f0', overflowX: 'auto' }}>
          {chartData.map((data, index) => (
            <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 100, flexShrink: 0 }}>
              
              {/* Vùng chứa 3 cột của CLB, được fix cứng chiều cao bằng Pixel */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: BAR_MAX_HEIGHT, width: '100%', justifyContent: 'center' }}>
                
                <Tooltip title={`Chờ duyệt: ${data.pending}`}>
                  <div style={{ 
                    width: 20, 
                    height: (data.pending / maxCount) * BAR_MAX_HEIGHT, // Tính trực tiếp ra Pixel
                    backgroundColor: '#faad14', 
                    borderRadius: '4px 4px 0 0', 
                    transition: 'all 0.3s' 
                  }} />
                </Tooltip>

                <Tooltip title={`Đã duyệt: ${data.approved}`}>
                  <div style={{ 
                    width: 20, 
                    height: (data.approved / maxCount) * BAR_MAX_HEIGHT, // Tính trực tiếp ra Pixel
                    backgroundColor: '#52c41a', 
                    borderRadius: '4px 4px 0 0', 
                    transition: 'all 0.3s' 
                  }} />
                </Tooltip>

                <Tooltip title={`Từ chối: ${data.rejected}`}>
                  <div style={{ 
                    width: 20, 
                    height: (data.rejected / maxCount) * BAR_MAX_HEIGHT, // Tính trực tiếp ra Pixel
                    backgroundColor: '#ff4d4f', 
                    borderRadius: '4px 4px 0 0', 
                    transition: 'all 0.3s' 
                  }} />
                </Tooltip>

              </div>

              <div style={{ marginTop: 12, fontSize: 13, textAlign: 'center', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 500 }} title={data.clubName}>
                {data.clubName}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 14, height: 14, backgroundColor: '#faad14', borderRadius: 2 }} /><Text>Chờ duyệt</Text></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 14, height: 14, backgroundColor: '#52c41a', borderRadius: 2 }} /><Text>Đã duyệt</Text></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 14, height: 14, backgroundColor: '#ff4d4f', borderRadius: 2 }} /><Text>Từ chối</Text></div>
        </div>
      </Card>
    </div>
  );
};

export default DashboardTab;