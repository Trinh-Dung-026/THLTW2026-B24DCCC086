import React, { useState } from 'react';
import { Form, Input, Button, Table, Select, Space, Card, Modal, message, Tag } from 'antd';
import { Subject, KnowledgeBlock, Question, Difficulty } from './types';

const DIFFICULTIES: Difficulty[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

interface Props {
  questions: Question[];
  setQuestions: (data: Question[]) => void;
  subjects: Subject[];
  blocks: KnowledgeBlock[];
}

const QuestionManagerTab: React.FC<Props> = ({ questions, setQuestions, subjects, blocks }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [filterSubject, setFilterSubject] = useState<string>();
  const [filterDifficulty, setFilterDifficulty] = useState<string>();

  const handleAddQuestion = (values: any) => {
    const newQuestion: Question = { id: Date.now().toString(), ...values };
    setQuestions([...questions, newQuestion]);
    form.resetFields();
    setIsModalVisible(false);
    message.success('Thêm câu hỏi thành công!');
  };

  // Lọc câu hỏi dựa trên tiêu chí
  const filteredQuestions = questions.filter(q => {
    return (!filterSubject || q.subjectId === filterSubject) &&
           (!filterDifficulty || q.difficulty === filterDifficulty);
  });

  const columns = [
    { title: 'Mã CH', dataIndex: 'code' },
    { title: 'Môn học', dataIndex: 'subjectId', render: (id: string) => subjects.find(s => s.id === id)?.name },
    { title: 'Khối KT', dataIndex: 'knowledgeBlockId', render: (id: string) => blocks.find(b => b.id === id)?.name },
    { title: 'Độ khó', dataIndex: 'difficulty', render: (d: string) => <Tag color={d === 'Dễ' ? 'green' : d === 'Khó' ? 'red' : 'orange'}>{d}</Tag> },
    { title: 'Nội dung', dataIndex: 'content', ellipsis: true },
    { title: 'Xóa', render: (r: Question) => <Button danger type="link" onClick={() => setQuestions(questions.filter(q => q.id !== r.id))}>Xóa</Button> }
  ];

  return (
    <Card size="small">
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setIsModalVisible(true)}>+ Thêm Câu Hỏi</Button>
        <Select allowClear placeholder="Lọc theo môn" style={{ width: 200 }} onChange={setFilterSubject}>
          {subjects.map(s => <Select.Option key={s.id} value={s.id}>{s.name}</Select.Option>)}
        </Select>
        <Select allowClear placeholder="Lọc theo độ khó" style={{ width: 150 }} onChange={setFilterDifficulty}>
          {DIFFICULTIES.map(d => <Select.Option key={d} value={d}>{d}</Select.Option>)}
        </Select>
      </Space>

      <Table dataSource={filteredQuestions} columns={columns} rowKey="id" />

      <Modal title="Thêm câu hỏi mới" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleAddQuestion}>
          <Form.Item name="code" label="Mã câu hỏi" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="subjectId" label="Môn học" rules={[{ required: true }]}>
            <Select>{subjects.map(s => <Select.Option key={s.id} value={s.id}>{s.name}</Select.Option>)}</Select>
          </Form.Item>
          <Form.Item name="knowledgeBlockId" label="Khối kiến thức" rules={[{ required: true }]}>
            <Select>{blocks.map(b => <Select.Option key={b.id} value={b.id}>{b.name}</Select.Option>)}</Select>
          </Form.Item>
          <Form.Item name="difficulty" label="Mức độ khó" rules={[{ required: true }]}>
            <Select>{DIFFICULTIES.map(d => <Select.Option key={d} value={d}>{d}</Select.Option>)}</Select>
          </Form.Item>
          <Form.Item name="content" label="Nội dung câu hỏi" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default QuestionManagerTab;