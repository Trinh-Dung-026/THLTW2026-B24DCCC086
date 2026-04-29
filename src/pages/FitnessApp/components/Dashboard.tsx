import React from 'react';
import { Row, Col, Card, Statistic, Timeline, Typography } from 'antd';
import { FireFilled, CalendarFilled, TrophyFilled, CheckCircleFilled } from '@ant-design/icons';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import moment from 'moment';
import { Workout, HealthMetric, Goal } from '../type';

const { Text } = Typography;

interface Props {
  workouts: Workout[];
  metrics: HealthMetric[];
  goals: Goal[];
}

const Dashboard: React.FC<Props> = ({ workouts, metrics, goals }) => {
  const currentMonthWorkouts = workouts.filter(w => moment(w.date).isSame(moment(), 'month') && w.status === 'Hoàn thành');
  const totalWorkouts = currentMonthWorkouts.length;
  const totalCalories = currentMonthWorkouts.reduce((sum, w) => sum + w.calories, 0);
  
  const completedGoals = goals.filter(g => g.status === 'Đã đạt').length;
  const goalCompletionRate = goals.length ? Math.round((completedGoals / goals.length) * 100) : 0;

const weeklyData = [
    { name: 'Tuần 1', count: 0 }, 
    { name: 'Tuần 2', count: 0 }, 
    { name: 'Tuần 3', count: 0 }, 
    { name: 'Tuần 4', count: 0 }, 
  ];

  currentMonthWorkouts.forEach(w => {
    const dayOfMonth = moment(w.date).date(); 
    if (dayOfMonth <= 7) {
      weeklyData[0].count += 1;
    } else if (dayOfMonth <= 14) {
      weeklyData[1].count += 1;
    } else if (dayOfMonth <= 21) {
      weeklyData[2].count += 1;
    } else {
      weeklyData[3].count += 1; 
    }
  });
  const weightData = [...metrics].sort((a, b) => moment(a.date).valueOf() - moment(b.date).valueOf()).map(m => ({
    date: moment(m.date).format('DD/MM'),
    weight: m.weight
  }));

  const recentWorkouts = [...workouts].sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf()).slice(0, 5);

  const cardStyle = { borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' };

  return (
    <div style={{ padding: '8px 0' }}>
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={cardStyle} bodyStyle={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: '#e6f7ff', padding: '12px 14px', borderRadius: 12, marginRight: 16 }}>
                <CalendarFilled style={{ fontSize: 28, color: '#1890ff' }} />
              </div>
              <Statistic title="Buổi tập (Tháng)" value={totalWorkouts} valueStyle={{ fontWeight: 600 }} />
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={cardStyle} bodyStyle={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: '#fff1f0', padding: '12px 14px', borderRadius: 12, marginRight: 16 }}>
                <FireFilled style={{ fontSize: 28, color: '#ff4d4f' }} />
              </div>
              <Statistic title="Calo đã đốt" value={totalCalories} suffix="kcal" valueStyle={{ fontWeight: 600 }} />
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={cardStyle} bodyStyle={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: '#fffbe6', padding: '12px 14px', borderRadius: 12, marginRight: 16 }}>
                <TrophyFilled style={{ fontSize: 28, color: '#faad14' }} />
              </div>
              <Statistic title="Chuỗi ngày (Streak)" value={totalWorkouts > 0 ? 3 : 0} suffix="ngày" valueStyle={{ fontWeight: 600 }} />
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={cardStyle} bodyStyle={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: '#f6ffed', padding: '12px 14px', borderRadius: 12, marginRight: 16 }}>
                <CheckCircleFilled style={{ fontSize: 28, color: '#52c41a' }} />
              </div>
              <Statistic title="Hoàn thành mục tiêu" value={goalCompletionRate} suffix="%" valueStyle={{ fontWeight: 600 }} />
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} xl={10}>
          <Card title="Cường độ tập luyện theo tuần" style={cardStyle} headStyle={{ borderBottom: 'none', fontSize: 18, fontWeight: 600 }}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8c8c8c" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8c8c8c' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8c8c8c' }} />
                <Tooltip cursor={{ fill: 'rgba(24, 144, 255, 0.05)' }} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="count" fill="#1890ff" barSize={40} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} xl={10}> 
          <Card title="Tiến trình thay đổi cân nặng" style={{ ...cardStyle}} headStyle={{ borderBottom: 'none', fontSize: 18, fontWeight: 600 }}>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={weightData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#52c41a" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#52c41a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#8c8c8c' }} dy={10} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} axisLine={false} tickLine={false} tick={{ fill: '#8c8c8c' }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="weight" stroke="#52c41a" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        
        <Col xs={24} xl={4}>
          <Card title="Hoạt động gần đây" style={{ ...cardStyle, height: '100%' }} headStyle={{ borderBottom: 'none', fontSize: 18, fontWeight: 600 }}>
            <Timeline style={{ marginTop: 10 }}>
              {recentWorkouts.map(w => (
                <Timeline.Item key={w.id} color={w.status === 'Hoàn thành' ? '#52c41a' : '#ff4d4f'}>
                  <div style={{ marginBottom: 16 }}>
                    <Text type="secondary" style={{ fontSize: 13 }}>{moment(w.date).format('DD MMMM, YYYY')}</Text>
                    <div style={{ fontSize: 16, fontWeight: 500, marginTop: 4, color: '#262626' }}>{w.name}</div>
                    <div style={{ marginTop: 4, display: 'flex', gap: 12 }}>
                      <Text type="secondary" style={{ fontSize: 13 }}>{w.type}</Text>
                      <Text type="secondary" style={{ fontSize: 13 }}>•</Text>
                      <Text type="secondary" style={{ fontSize: 13 }}>{w.duration} phút</Text>
                      <Text type="secondary" style={{ fontSize: 13 }}>•</Text>
                      <Text style={{ fontSize: 13, color: '#ff4d4f', fontWeight: 500 }}>{w.calories} kcal</Text>
                    </div>
                  </div>
                </Timeline.Item>
              ))}
              {recentWorkouts.length === 0 && <Text type="secondary">Chưa có hoạt động nào.</Text>}
            </Timeline>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;