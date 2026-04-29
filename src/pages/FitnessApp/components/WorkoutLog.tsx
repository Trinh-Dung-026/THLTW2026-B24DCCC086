import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, InputNumber, Select, DatePicker, Popconfirm, Tag } from 'antd';
import moment from 'moment';
import { Workout } from '../type';

interface Props {
  workouts: Workout[];
  setWorkouts: (w: Workout[]) => void;
}

const { RangePicker } = DatePicker;

const WorkoutLog: React.FC<Props> = ({ workouts, setWorkouts }) => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment] | null>(null);

  const handleOpenModal = (record?: Workout) => {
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
      setWorkouts(workouts.map(w => w.id === editingId ? { ...payload, id: editingId } : w));
    } else {
      setWorkouts([{ ...payload, id: Date.now().toString() }, ...workouts]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setWorkouts(workouts.filter(w => w.id !== id));
  };

  let displayedData = workouts.filter(w => w.name.toLowerCase().includes(searchText.toLowerCase()));
  if (filterType) displayedData = displayedData.filter(w => w.type === filterType);
  if (dateRange) {
    displayedData = displayedData.filter(w => moment(w.date).isBetween(dateRange[0], dateRange[1], 'day', '[]'));
  }

  const columns = [
    { title: 'Ngày', dataIndex: 'date', render: (d: string) => moment(d).format('DD/MM/YYYY') },
    { title: 'Bài tập', dataIndex: 'name' },
    { title: 'Loại', dataIndex: 'type' },
    { title: 'Thời lượng (p)', dataIndex: 'duration' },
    { title: 'Calo đốt', dataIndex: 'calories' },
    { title: 'Ghi chú', dataIndex: 'notes' },
    { title: 'Trạng thái', dataIndex: 'status', render: (s: string) => <Tag color={s === 'Hoàn thành' ? 'green' : 'red'}>{s}</Tag> },
    {
      title: 'Thao tác',
      render: (_: any, record: Workout) => (
        <Space>
          <Button type="link" onClick={() => handleOpenModal(record)}>Sửa</Button>
          <Popconfirm title="Xóa buổi tập này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => handleOpenModal()}>Thêm buổi tập</Button>
        <Input.Search placeholder="Tìm tên bài tập..." onSearch={setSearchText} allowClear />
        <Select placeholder="Lọc loại bài tập" onChange={setFilterType} allowClear style={{ width: 150 }}>
          {['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other'].map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}
        </Select>
        <RangePicker onChange={(dates) => setDateRange(dates as [moment.Moment, moment.Moment])} />
      </Space>
      
      <Table columns={columns} dataSource={displayedData} rowKey="id" />

      <Modal title={editingId ? 'Sửa buổi tập' : 'Thêm buổi tập'} visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="date" label="Ngày tập" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="name" label="Tên bài tập" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Loại bài tập" rules={[{ required: true }]}>
            <Select>
              {['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other'].map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="calories" label="Calo đốt" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
              <Select.Option value="Bỏ lỡ">Bỏ lỡ</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="notes" label="Ghi chú"><Input.TextArea /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default WorkoutLog;