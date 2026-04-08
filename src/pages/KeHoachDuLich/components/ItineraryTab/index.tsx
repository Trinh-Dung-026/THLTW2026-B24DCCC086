import React, { useState } from 'react';
import { Card, Button, Typography, Tag, Space, Row, Col, Empty, Tooltip } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';
import { Destination, Itinerary } from '../../types';
import AddModal from './AddModal';

const { Text } = Typography;

interface Props {
  destinations: Destination[];
  itinerary: Itinerary;
  setItinerary: (data: Itinerary) => void;
}

const ItineraryTab: React.FC<Props> = ({ destinations, itinerary, setItinerary }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleSaveDest = (values: any) => {
    const { date, departurePointId, departureTime, destinationId, arrivalTime } = values;
    
    const dateStr = date.format('DD/MM/YYYY');
    const depTimeStr = departureTime.format('HH:mm');
    const arrTimeStr = arrivalTime.format('HH:mm');

    let durationHours = moment(arrivalTime).diff(moment(departureTime), 'minutes') / 60;
    if (durationHours < 0) durationHours += 24; // Xử lý đi xuyên đêm
    const travelTime = Math.round(durationHours * 10) / 10;

    let targetDay = itinerary.days.find(d => d.date === dateStr);
    let newDays = [...itinerary.days];

    const newDest = {
      id: Date.now().toString(),
      destinationId,
      travelTime,
      startTime: arrTimeStr,
      departurePointId,
      departureTime: depTimeStr
    };

    if (targetDay) {
      const updatedDay = { ...targetDay, destinations: [...targetDay.destinations, newDest] };
      updatedDay.destinations.sort((a, b) => moment(a.startTime, 'HH:mm').valueOf() - moment(b.startTime, 'HH:mm').valueOf());
      newDays = newDays.map(d => d.id === targetDay!.id ? updatedDay : d);
    } else {
      newDays.push({ id: Date.now().toString(), date: dateStr, destinations: [newDest] });
    }

    newDays.sort((a, b) => moment(a.date, 'DD/MM/YYYY').valueOf() - moment(b.date, 'DD/MM/YYYY').valueOf());
    setItinerary({ ...itinerary, days: newDays });
    setIsModalVisible(false);
  };

  const handleReorder = (dayId: string, destIndex: number, direction: 'UP' | 'DOWN') => {
    const newDays = [...itinerary.days];
    const dayIndex = newDays.findIndex(d => d.id === dayId);
    if (dayIndex === -1) return;

    const currentDests = [...newDays[dayIndex].destinations];
    
    if (direction === 'UP' && destIndex > 0) {
      [currentDests[destIndex - 1], currentDests[destIndex]] = [currentDests[destIndex], currentDests[destIndex - 1]];
    } else if (direction === 'DOWN' && destIndex < currentDests.length - 1) {
      [currentDests[destIndex], currentDests[destIndex + 1]] = [currentDests[destIndex + 1], currentDests[destIndex]];
    }

    newDays[dayIndex].destinations = currentDests;
    setItinerary({ ...itinerary, days: newDays });
  };

  return (
    <Row justify="center">
      <Col xs={24} md={22} lg={18}>
        <Card title="Chi tiết Lịch trình Du lịch" extra={<Button type="primary" size="large" onClick={() => setIsModalVisible(true)}>+ Thêm Lộ Trình</Button>}>
          {itinerary.days.length === 0 ? (
            <Empty description="Chưa có lịch trình nào. Hãy bắt đầu lên kế hoạch!" />
          ) : (
            itinerary.days.map(day => {
              const totalTravelTime = day.destinations.reduce((sum, d) => sum + d.travelTime, 0);
              const totalVisitTime = day.destinations.reduce((sum, d) => sum + (destinations.find(x => x.id === d.destinationId)?.visitTime || 0), 0);

              return (
                <Card 
                  key={day.id} type="inner" title={`Ngày: ${day.date}`} 
                  extra={<Space split={<Text type="secondary">|</Text>}><Text type="warning" strong>Tổng di chuyển: {totalTravelTime.toFixed(1)}h</Text><Text type="success" strong>Tổng tham quan: {totalVisitTime}h</Text></Space>}
                  style={{ marginBottom: 24, borderRadius: 8 }}
                >
                  <div style={{ padding: '0 10px' }}>
                    {day.destinations.map((item, index) => {
                      const destInfo = destinations.find(d => d.id === item.destinationId);
                      
                      const depPointName = item.departurePointId === 'hotel' 
                        ? 'Khách sạn / Nơi lưu trú' 
                        : destinations.find(d => d.id === item.departurePointId)?.name || 'Điểm trước';

                      return (
                        <div key={item.id}>
                          <div style={{ borderLeft: '3px dashed #1890ff', marginLeft: 18, padding: '16px 0 16px 30px', position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: -14, transform: 'translateY(-50%)', background: '#e6f7ff', borderRadius: '50%', padding: '4px', border: '2px solid #1890ff', fontSize: 12 }}>🚗</div>
                            
                            <Text type="secondary">
                              Xuất phát từ <strong style={{ color: '#333' }}>{depPointName}</strong> lúc {item.departureTime}
                            </Text>
                            <br/>
                            <Text strong style={{ color: '#1890ff', fontSize: 14 }}>
                              (Mất ~{item.travelTime} giờ di chuyển)
                            </Text>
                          </div>

                          {/* THẺ CHI TIẾT ĐIỂM ĐẾN */}
                          <div style={{ display: 'flex', alignItems: 'stretch' }}>
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#ff4d4f', color: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: 16, zIndex: 2, flexShrink: 0, marginTop: 12 }}>{index + 1}</div>
                            
                            <Card size="small" style={{ flex: 1, marginLeft: 16, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }} bodyStyle={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                              <div>
                                <div style={{ fontSize: 16, marginBottom: 4 }}>
                                  <Text type="danger" strong>[Đến lúc {item.startTime}]</Text> 
                                  <span style={{ marginLeft: 8, fontWeight: 600 }}>{destInfo?.name}</span>
                                  <Tag color="blue" style={{ marginLeft: 8 }}>{destInfo?.type}</Tag>
                                </div>
                                <Text type="secondary">Thời gian tham quan dự kiến: <strong>{destInfo?.visitTime} giờ</strong></Text>
                              </div>

                              <Space>
                                <Tooltip title="Chuyển lên"><Button size="small" icon={<ArrowUpOutlined />} disabled={index === 0} onClick={() => handleReorder(day.id, index, 'UP')} /></Tooltip>
                                <Tooltip title="Chuyển xuống"><Button size="small" icon={<ArrowDownOutlined />} disabled={index === day.destinations.length - 1} onClick={() => handleReorder(day.id, index, 'DOWN')} /></Tooltip>
                                <Button size="small" danger icon={<DeleteOutlined />} onClick={() => {
                                  const updatedDays = itinerary.days.map(d => d.id === day.id ? { ...d, destinations: d.destinations.filter(x => x.id !== item.id) } : d);
                                  setItinerary({ ...itinerary, days: updatedDays.filter(d => d.destinations.length > 0) }); 
                                }}>Xóa</Button>
                              </Space>
                            </Card>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              );
            })
          )}
        </Card>
      </Col>

      <AddModal visible={isModalVisible} onClose={() => setIsModalVisible(false)} onSave={handleSaveDest} destinations={destinations} itinerary={itinerary} />
    </Row>
  );
};

export default ItineraryTab;