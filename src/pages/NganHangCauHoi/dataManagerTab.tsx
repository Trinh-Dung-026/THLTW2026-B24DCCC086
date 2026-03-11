import React from 'react';
import { Form, Input, InputNumber, Button, Table, Popconfirm, Row, Col, Card } from 'antd';
import { Subject, KnowledgeBlock } from './types';

interface Props {
  subjects: Subject[];
  setSubjects: (data: Subject[]) => void;
  blocks: KnowledgeBlock[];
  setBlocks: (data: KnowledgeBlock[]) => void;
}

const DataManagerTab: React.FC<Props> = ({ subjects, setSubjects, blocks, setBlocks }) => {
  const [subjectForm] = Form.useForm();
  const [blockForm] = Form.useForm();

  const handleAddSubject = (values: any) => {
    const newSubject: Subject = { id: Date.now().toString(), ...values };
    setSubjects([...subjects, newSubject]);
    subjectForm.resetFields();
  };

  const handleAddBlock = (values: any) => {
    const newBlock: KnowledgeBlock = { id: Date.now().toString(), ...values };
    setBlocks([...blocks, newBlock]);
    blockForm.resetFields();
  };

  return (
    <Row gutter={16}>
      <Col span={12}>
        <Card title="Danh mục Môn học" size="small">
          <Form form={subjectForm} layout="vertical" onFinish={handleAddSubject}>
            <Form.Item name="code" label="Mã môn" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="name" label="Tên môn" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="credits" label="Số tín chỉ" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
            <Button type="primary" htmlType="submit">Thêm môn học</Button>
          </Form>
          <Table 
            dataSource={subjects} rowKey="id" size="small" style={{ marginTop: 16 }}
            columns={[
              { title: 'Mã', dataIndex: 'code' },
              { title: 'Tên môn', dataIndex: 'name' },
              { title: 'TC', dataIndex: 'credits' },
              { title: 'Xóa', render: (_, r) => <Popconfirm title="Xóa?" onConfirm={() => setSubjects(subjects.filter(s => s.id !== r.id))}><Button danger type="link">Xóa</Button></Popconfirm> }
            ]} 
          />
        </Card>
      </Col>

      <Col span={12}>
        <Card title="Khối kiến thức" size="small">
          <Form form={blockForm} layout="vertical" onFinish={handleAddBlock}>
            <Form.Item name="name" label="Tên khối kiến thức (VD: Tổng quan, Chuyên sâu)" rules={[{ required: true }]}><Input /></Form.Item>
            <Button type="primary" htmlType="submit">Thêm khối KT</Button>
          </Form>
          <Table 
            dataSource={blocks} rowKey="id" size="small" style={{ marginTop: 16 }}
            columns={[
              { title: 'Tên khối', dataIndex: 'name' },
              { title: 'Xóa', render: (_, r) => <Popconfirm title="Xóa?" onConfirm={() => setBlocks(blocks.filter(b => b.id !== r.id))}><Button danger type="link">Xóa</Button></Popconfirm> }
            ]} 
          />
        </Card>
      </Col>
    </Row>
  );
};

export default DataManagerTab;