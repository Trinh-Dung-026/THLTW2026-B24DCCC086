import React, { useState } from 'react';
import { Card, Row, Col, Tag, Input, Select, Button, Modal, Form, Space, Popconfirm } from 'antd';
import { Exercise } from '../type';

interface Props {
  exercises: Exercise[];
  setExercises: (e: Exercise[]) => void;
}

const ExerciseLibrary: React.FC<Props> = ({ exercises, setExercises }) => {
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [filterGroup, setFilterGroup] = useState<string | null>(null);
  const [filterDifficulty, setFilterDifficulty] = useState<string | null>(null);
  
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewingExercise, setViewingExercise] = useState<Exercise | null>(null);

  const handleOpenForm = (record?: Exercise) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue(record);
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsFormModalOpen(true);
  };

  const handleSave = (values: any) => {
    if (editingId) {
      setExercises(exercises.map(e => e.id === editingId ? { ...values, id: editingId } : e));
    } else {
      setExercises([{ ...values, id: Date.now().toString() }, ...exercises]);
    }
    setIsFormModalOpen(false);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  let displayedExercises = exercises.filter(e => e.name.toLowerCase().includes(searchText.toLowerCase()));
  if (filterGroup) displayedExercises = displayedExercises.filter(e => e.muscleGroup === filterGroup);
  if (filterDifficulty) displayedExercises = displayedExercises.filter(e => e.difficulty === filterDifficulty);

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          <Input.Search placeholder="Tìm bài tập..." onSearch={setSearchText} allowClear style={{ width: 200 }} />
          <Select placeholder="Nhóm cơ" onChange={setFilterGroup} allowClear style={{ width: 150 }}>
            {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}
          </Select>
          <Select placeholder="Độ khó" onChange={setFilterDifficulty} allowClear style={{ width: 150 }}>
            {['Dễ', 'Trung bình', 'Khó'].map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}
          </Select>
        </Space>
        <Button type="primary" onClick={() => handleOpenForm()}>Thêm bài tập</Button>
      </Space>

      <Row gutter={[16, 16]}>
        {displayedExercises.map(ex => (
          <Col span={8} key={ex.id}>
            <Card hoverable onClick={() => setViewingExercise(ex)} title={ex.name} extra={
              <Space>
                <Button size="small" onClick={(e) => { e.stopPropagation(); handleOpenForm(ex); }}>Sửa</Button>
                <Popconfirm title="Xóa?" onConfirm={(e) => handleDelete(ex.id, e as any)} onCancel={(e) => e?.stopPropagation()}><Button size="small" danger onClick={(e) => e.stopPropagation()}>Xóa</Button></Popconfirm>
              </Space>
            }>
              <p>Nhóm cơ: <strong>{ex.muscleGroup}</strong></p>
              <p>
                Độ khó: <Tag color={ex.difficulty === 'Dễ' ? 'green' : ex.difficulty === 'Trung bình' ? 'orange' : 'red'}>{ex.difficulty}</Tag>
              </p>
              <p>{ex.shortDesc}</p>
              <p><em>~{ex.caloriesPerHour} kcal/giờ</em></p>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal title={editingId ? 'Sửa bài tập' : 'Thêm bài tập'} visible={isFormModalOpen} onCancel={() => setIsFormModalOpen(false)} onOk={() => form.submit()} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="name" label="Tên bài tập" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="muscleGroup" label="Nhóm cơ" rules={[{ required: true }]}><Select>{['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}</Select></Form.Item>
          <Form.Item name="difficulty" label="Độ khó" rules={[{ required: true }]}><Select>{['Dễ', 'Trung bình', 'Khó'].map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}</Select></Form.Item>
          <Form.Item name="caloriesPerHour" label="Calo/giờ" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="shortDesc" label="Mô tả ngắn" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="instructions" label="Hướng dẫn chi tiết" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item>
        </Form>
      </Modal>

      <Modal title={viewingExercise?.name} visible={!!viewingExercise} onCancel={() => setViewingExercise(null)} footer={null}>
        <div style={{ whiteSpace: 'pre-wrap' }}>{viewingExercise?.instructions}</div>
      </Modal>
    </div>
  );
};

export default ExerciseLibrary;