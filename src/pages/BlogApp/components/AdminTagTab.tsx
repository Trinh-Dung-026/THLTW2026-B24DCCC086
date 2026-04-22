import React, { useState } from 'react';
import { Table, Button, Space, Popconfirm, Input, Modal, Form, Tag as AntTag, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Tag, Post } from '../data.d';

interface Props {
  tags: Tag[];
  posts: Post[];
  setTags: (tags: Tag[]) => void;
}

const COLORS = ['magenta', 'red', 'volcano', 'orange', 'gold', 'lime', 'green', 'cyan', 'blue', 'geekblue', 'purple'];

const AdminTagTab: React.FC<Props> = ({ tags, posts, setTags }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [form] = Form.useForm();

  const handleOpenModal = (tag?: Tag) => {
    setEditingTag(tag || null);
    if (tag) form.setFieldsValue(tag);
    else form.resetFields();
    setIsModalVisible(true);
  };

  const handleSave = (values: any) => {
    if (editingTag) {
      setTags(tags.map(t => t.id === editingTag.id ? { ...t, ...values } : t));
      message.success('Cập nhật thẻ thành công!');
    } else {
      const newTag = { id: Date.now().toString(), color: COLORS[Math.floor(Math.random() * COLORS.length)], ...values };
      setTags([...tags, newTag]);
      message.success('Thêm thẻ mới thành công!');
    }
    setIsModalVisible(false);
  };

  const handleDelete = (id: string) => {
    setTags(tags.filter(t => t.id !== id));
    message.success('Đã xóa thẻ!');
  };

  const columns = [
    { title: 'Tên thẻ', dataIndex: 'name', render: (text: string, record: Tag) => <AntTag color={record.color}>{text}</AntTag> },
    { 
      title: 'Số bài viết sử dụng', 
      render: (_: any, record: Tag) => {
        const count = posts.filter(p => p.tags.includes(record.name)).length;
        return <strong>{count} bài</strong>;
      }
    },
    {
      title: 'Thao tác',
      render: (_: any, record: Tag) => (
        <Space>
          <Button type="text" icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          <Popconfirm title="Chắc chắn xóa thẻ này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()} style={{ marginBottom: 16 }}>Thêm Thẻ</Button>
      <Table dataSource={tags} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />

      <Modal title={editingTag ? "Sửa Thẻ" : "Thêm Thẻ"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="name" label="Tên thẻ" rules={[{ required: true, message: 'Nhập tên thẻ!' }]}>
            <Input placeholder="VD: ReactJS, Lập trình..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminTagTab;