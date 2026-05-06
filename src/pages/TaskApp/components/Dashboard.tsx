import React from 'react';
import { Card, Statistic, Row, Col } from 'antd';
import dayjs from 'dayjs';
import { Task } from '../type';

interface DashboardProps {
  tasks: Task[];
}

export default function Dashboard({ tasks }: DashboardProps) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'done').length;
  const overdue = tasks.filter(t => t.status !== 'done' && dayjs(t.deadline).isBefore(dayjs(), 'day')).length;

  return (
    <Row gutter={16}>
      <Col span={8}>
        <Card><Statistic title="Tổng số Task" value={total} /></Card>
      </Col>
      <Col span={8}>
        <Card><Statistic title="Đã hoàn thành" value={completed} valueStyle={{ color: '#3f8600' }} /></Card>
      </Col>
      <Col span={8}>
        <Card><Statistic title="Quá hạn" value={overdue} valueStyle={{ color: '#cf1322' }} /></Card>
      </Col>
    </Row>
  );
}