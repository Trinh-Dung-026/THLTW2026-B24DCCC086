import React, { useState } from 'react';
import { Table, Button, Space, Popconfirm, Input, Select, Modal, Form, Tag, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';
import { Post, Tag as TypeTag } from '../data.d';

interface Props {
  posts: Post[];
  tags: TypeTag[];
  setPosts: (posts: Post[]) => void;
}

const AdminPostTab: React.FC<Props> = ({ posts, tags, setPosts }) => {
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | undefined>(undefined);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [form] = Form.useForm();

  let displayPosts = posts.filter(p => p.title.toLowerCase().includes(searchText.toLowerCase()));
  if (filterStatus) displayPosts = displayPosts.filter(p => p.status === filterStatus);

  const handleOpenModal = (post?: Post) => {
    setEditingPost(post || null);
    if (post) form.setFieldsValue(post);
    else form.resetFields();
    setIsModalVisible(true);
  };

  const handleSave = (values: any) => {
    if (editingPost) {
      setPosts(posts.map(p => p.id === editingPost.id ? { ...p, ...values } : p));
      message.success('Cập nhật bài viết thành công!');
    } else {
      const newPost: Post = {
        id: Date.now().toString(),
        views: 0,
        author: 'Nguyễn Văn Code',
        createdAt: moment().format('DD/MM/YYYY'),
        ...values
      };
      setPosts([newPost, ...posts]);
      message.success('Thêm bài viết thành công!');
    }
    setIsModalVisible(false);
  };

  const handleDelete = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
    message.success('Đã xóa bài viết!');
  };

  const columns = [
    { title: 'Tiêu đề', dataIndex: 'title', width: 300, render: (text: string) => <strong>{text}</strong> },
    { title: 'Trạng thái', dataIndex: 'status', render: (s: string) => <Tag color={s === 'Đã đăng' ? 'green' : 'orange'}>{s}</Tag> },
    { title: 'Thẻ (Tags)', dataIndex: 'tags', render: (t: string[]) => <>{t.map(tag => <Tag key={tag}>{tag}</Tag>)}</> },
    { title: 'Lượt xem', dataIndex: 'views' },
    { title: 'Ngày tạo', dataIndex: 'createdAt' },
    {
      title: 'Thao tác',
      render: (_: any, record: Post) => (
        <Space>
          <Button type="text" icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          <Popconfirm title="Chắc chắn xóa bài viết này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          <Input.Search placeholder="Tìm theo tiêu đề..." onChange={e => setSearchText(e.target.value)} style={{ width: 300 }} />
          <Select allowClear placeholder="Lọc trạng thái" onChange={setFilterStatus} style={{ width: 150 }}>
            <Select.Option value="Đã đăng">Đã đăng</Select.Option>
            <Select.Option value="Nháp">Nháp</Select.Option>
          </Select>
        </Space>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>Viết bài mới</Button>
      </Space>

      <Table dataSource={displayPosts} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />

      <Modal title={editingPost ? "Sửa bài viết" : "Viết bài mới"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} destroyOnClose width={800}>
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="title" label="Tiêu đề bài viết" rules={[{ required: true }]}>
            <Input placeholder="Nhập tiêu đề..." />
          </Form.Item>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Form.Item name="slug" label="Đường dẫn (Slug)" rules={[{ required: true }]}>
              <Input placeholder="VD: bai-viet-so-1" />
            </Form.Item>
            <Form.Item name="thumbnail" label="Ảnh đại diện (URL)" rules={[{ required: true }]}>
              <Input placeholder="https://..." />
            </Form.Item>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
            <Form.Item name="tags" label="Thẻ (Tags)" rules={[{ required: true }]}>
              <Select mode="multiple" placeholder="Chọn thẻ...">
                {tags.map(t => <Select.Option key={t.name} value={t.name}>{t.name}</Select.Option>)}
              </Select>
            </Form.Item>
            <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
              <Select>
                <Select.Option value="Đã đăng">Đã đăng</Select.Option>
                <Select.Option value="Nháp">Nháp</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <Form.Item name="summary" label="Tóm tắt" rules={[{ required: true }]}>
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="content" label="Nội dung bài viết (Hỗ trợ Markdown/HTML)" rules={[{ required: true }]}>
            <Input.TextArea rows={8} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminPostTab;