import React from 'react';
import { Form, Input, Button, Table, Popconfirm, message } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { Subject } from './types';

interface SubjectTabProps {
  subjects: Subject[];
  onSubjectAdded: (subject: Subject) => void;
  onDeleteSubject: (id: string) => void;
}

const SubjectTab: React.FC<SubjectTabProps> = ({ subjects, onSubjectAdded, onDeleteSubject }) => {
  const [form] = Form.useForm();

  const handleAdd = (values: { name: string }) => {
    if (subjects.some(s => s.name.toLowerCase() === values.name.toLowerCase())) {
      message.error('Môn học này đã tồn tại!');
      return;
    }
    const newSubject: Subject = { id: Date.now().toString(), name: values.name };
    onSubjectAdded(newSubject);
    form.resetFields();
  };

  const columns = [
    { title: 'Tên môn học', dataIndex: 'name' },
    {
      title: 'Thao tác',
      width: 100,
      render: (_: any, record: Subject) => (
        <Popconfirm title="Xoá môn học này?" onConfirm={() => onDeleteSubject(record.id)}>
          <Button icon={<DeleteOutlined />} danger type="link" />
        </Popconfirm>
      ),
    },
  ];

  return (
    <>
      <Form form={form} layout="inline" onFinish={handleAdd} style={{ marginBottom: 20 }}>
        <Form.Item name="name" rules={[{ required: true, message: 'Vui lòng nhập tên môn!' }]}>
          <Input placeholder="Tên môn học mới" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>Thêm môn học</Button>
        </Form.Item>
      </Form>
      <Table dataSource={subjects} columns={columns} rowKey="id" pagination={false} style={{ maxWidth: 500 }} />
    </>
  );
};

export default SubjectTab;