import React, { useState } from 'react';
import { Card, Button, Drawer, Form, Input, InputNumber, Select, DatePicker, Popconfirm, Progress, Segmented, Row, Col, Space } from 'antd';
import moment from 'moment';
import { Goal } from '../type';

interface Props {
  goals: Goal[];
  setGoals: (g: Goal[]) => void;
}

const GoalManagement: React.FC<Props> = ({ goals, setGoals }) => {
  const [form] = Form.useForm();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('Tất cả');

  const handleSave = (values: any) => {
    const payload = { ...values, id: Date.now().toString(), deadline: values.deadline.toISOString() };
    setGoals([payload, ...goals]);
    setIsDrawerOpen(false);
  };

  const updateCurrentValue = (id: string, val: number | null) => {
    if (val !== null) {
      setGoals(goals.map(g => g.id === id ? { ...g, currentValue: val } : g));
    }
  };

  let displayedGoals = goals;
  if (filterStatus !== 'Tất cả') {
    displayedGoals = goals.filter(g => g.status === filterStatus);
  }

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
        <Segmented options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']} value={filterStatus} onChange={setFilterStatus as any} />
        <Button type="primary" onClick={() => { form.resetFields(); setIsDrawerOpen(true); }}>Thêm mục tiêu</Button>
      </Space>

      <Row gutter={[16, 16]}>
        {displayedGoals.map(g => {
          const percent = Math.min(100, Math.round((g.currentValue / g.targetValue) * 100));
          return (
            <Col span={8} key={g.id}>
              <Card title={g.name} extra={<Popconfirm title="Xóa?" onConfirm={() => setGoals(goals.filter(x => x.id !== g.id))}><Button type="link" danger>Xóa</Button></Popconfirm>}>
                <p>Loại: <strong>{g.type}</strong></p>
                <p>Trạng thái: <strong>{g.status}</strong></p>
                <p>Deadline: {moment(g.deadline).format('DD/MM/YYYY')}</p>
                <div style={{ marginBottom: 16 }}>
                  Tiến độ: <InputNumber size="small" value={g.currentValue} onChange={(v) => updateCurrentValue(g.id, v)} /> / {g.targetValue}
                </div>
                <Progress percent={percent} status={percent === 100 ? 'success' : 'active'} />
              </Card>
            </Col>
          );
        })}
      </Row>

      <Drawer title="Thêm mục tiêu mới" width={400} onClose={() => setIsDrawerOpen(false)} visible={isDrawerOpen}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="name" label="Tên mục tiêu" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Phân loại" rules={[{ required: true }]}>
            <Select>
              {['Giảm cân', 'Tăng cơ', 'Cải thiện sức bền', 'Khác'].map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="targetValue" label="Giá trị mục tiêu" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="currentValue" label="Giá trị hiện tại" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="deadline" label="Deadline" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
            <Select>
              {['Đang thực hiện', 'Đã đạt', 'Đã hủy'].map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}
            </Select>
          </Form.Item>
          <Button type="primary" htmlType="submit" block>Lưu mục tiêu</Button>
        </Form>
      </Drawer>
    </div>
  );
};

export default GoalManagement;