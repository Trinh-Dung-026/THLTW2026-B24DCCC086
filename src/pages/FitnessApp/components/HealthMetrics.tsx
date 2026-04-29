import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, InputNumber, DatePicker, Popconfirm, Tag } from 'antd';
import moment from 'moment';
import { HealthMetric } from '../type';

interface Props {
  metrics: HealthMetric[];
  setMetrics: (m: HealthMetric[]) => void;
}

const HealthMetrics: React.FC<Props> = ({ metrics, setMetrics }) => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleOpenModal = (record?: HealthMetric) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue({ ...record, date: moment(record.date) });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleSave = (values: any) => {
    const payload = { ...values, date: values.date.toISOString() };
    if (editingId) {
      setMetrics(metrics.map(m => m.id === editingId ? { ...payload, id: editingId } : m));
    } else {
      setMetrics([{ ...payload, id: Date.now().toString() }, ...metrics]);
    }
    setIsModalOpen(false);
  };

  const columns = [
    { title: 'Ngày', dataIndex: 'date', render: (d: string) => moment(d).format('DD/MM/YYYY') },
    { title: 'Cân nặng (kg)', dataIndex: 'weight' },
    { title: 'Chiều cao (cm)', dataIndex: 'height' },
    { 
      title: 'BMI', 
      render: (_: any, record: HealthMetric) => {
        const heightM = record.height / 100;
        const bmi = +(record.weight / (heightM * heightM)).toFixed(1);
        let color = 'red';
        if (bmi < 18.5) color = 'blue';
        else if (bmi >= 18.5 && bmi <= 24.9) color = 'green';
        else if (bmi >= 25 && bmi <= 29.9) color = 'orange';
        return <Tag color={color}>{bmi}</Tag>;
      }
    },
    { title: 'Nhịp tim (bpm)', dataIndex: 'restingHeartRate' },
    { title: 'Giờ ngủ', dataIndex: 'sleepHours' },
    {
      title: 'Thao tác',
      render: (_: any, record: HealthMetric) => (
        <Space>
          <Button type="link" onClick={() => handleOpenModal(record)}>Sửa</Button>
          <Popconfirm title="Xóa chỉ số này?" onConfirm={() => setMetrics(metrics.filter(m => m.id !== record.id))}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      <Button type="primary" onClick={() => handleOpenModal()} style={{ marginBottom: 16 }}>Thêm chỉ số</Button>
      <Table columns={columns} dataSource={metrics} rowKey="id" />

      <Modal title={editingId ? 'Sửa chỉ số' : 'Thêm chỉ số'} visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="date" label="Ngày" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="weight" label="Cân nặng (kg)" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="height" label="Chiều cao (cm)" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="restingHeartRate" label="Nhịp tim nghỉ (bpm)" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="sleepHours" label="Giờ ngủ" rules={[{ required: true }]}><InputNumber min={0} max={24} style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default HealthMetrics;