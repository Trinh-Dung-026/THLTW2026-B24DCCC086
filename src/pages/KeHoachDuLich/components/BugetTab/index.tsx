import React from 'react';
import { Card, Typography, Progress, Alert, List, InputNumber, Row, Col } from 'antd';
import { Destination, Itinerary } from '../../types';

const { Title, Text } = Typography;

interface Props {
  destinations: Destination[];
  itinerary: Itinerary;
  setItinerary: (data: Itinerary) => void;
}

const CHART_COLORS = ['#1890ff', '#52c41a', '#faad14', '#eb2f96', '#722ed1', '#13c2c2'];

const BudgetTab: React.FC<Props> = ({ destinations, itinerary, setItinerary }) => {
  let totalCost = 0;
  const categoryTotals: Record<string, number> = {};

  itinerary.days.forEach(day => {
    day.destinations.forEach(dest => {
      const destInfo = destinations.find(d => d.id === dest.destinationId);
      destInfo?.expenses.forEach(exp => {
        totalCost += exp.amount;
        categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
      });
    });
  });

  const isOverBudget = totalCost > itinerary.maxBudget;
  const percentUsed = itinerary.maxBudget > 0 ? parseFloat(((totalCost / itinerary.maxBudget) * 100).toFixed(1)) : 0;

  return (
    <Row justify="center">
      <Col xs={24} md={18} lg={14}>
        <Card title="Quản Lý Ngân Sách Chuyến Đi">
          <div style={{ marginBottom: 24, padding: 16, background: '#fafafa', borderRadius: 8 }}>
            <Text strong>Thiết lập ngân sách tối đa:</Text>
            <InputNumber 
              value={itinerary.maxBudget} 
              onChange={val => setItinerary({ ...itinerary, maxBudget: val || 0 })} 
              style={{ width: '100%', marginTop: 8 }} 
              formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              addonAfter="VNĐ"
              size="large"
            />
          </div>

          {isOverBudget && (
            <Alert message="Cảnh báo: Lịch trình đang vượt quá ngân sách dự kiến!" type="error" showIcon style={{ marginBottom: 24 }} />
          )}

          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <Title level={3} style={{ color: isOverBudget ? '#ff4d4f' : '#333', margin: 0 }}>
              {totalCost.toLocaleString()}đ / {itinerary.maxBudget.toLocaleString()}đ
            </Title>
            <Text type="secondary">Tổng chi phí dự kiến</Text>
            
            <Progress 
              percent={percentUsed} 
              status={isOverBudget ? "exception" : "active"} 
              strokeColor={isOverBudget ? '#ff4d4f' : '#52c41a'}
              strokeWidth={14}
              style={{ marginTop: 16 }}
            />
          </div>

          <Title level={5} style={{ marginBottom: 16 }}>Biểu đồ Phân bổ chi phí</Title>
          
          {Object.keys(categoryTotals).length === 0 ? (
            <div style={{ textAlign: 'center', padding: 20 }}>
              <Text type="secondary">Chưa có dữ liệu chi tiêu. Hãy thêm điểm đến vào lịch trình.</Text>
            </div>
          ) : (
            <List
              size="large"
              split={false} 
              dataSource={Object.entries(categoryTotals)}
              renderItem={([category, amount], index) => {
                const percentOfTotal = totalCost > 0 ? (amount as number) / totalCost * 100 : 0;
                const color = CHART_COLORS[index % CHART_COLORS.length];
                
                return (
                  <List.Item style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '12px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: 8 }}>
                      <Text strong>{category}</Text>
                      <Text strong style={{ fontSize: 16 }}>{(amount as number).toLocaleString()}đ <Text type="secondary" style={{ fontWeight: 'normal', fontSize: 14 }}>({percentOfTotal.toFixed(1)}%)</Text></Text>
                    </div>
                    <Progress percent={parseFloat(percentOfTotal.toFixed(1))} strokeColor={color} showInfo={false} size="small" />
                  </List.Item>
                );
              }}
            />
          )}
        </Card>
      </Col>
    </Row>
  );
};

export default BudgetTab;