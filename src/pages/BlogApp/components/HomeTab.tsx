import React, { useState, useRef, useEffect } from 'react';
import { List, Card, Typography, Space, Input, Tag, Row, Col, Avatar, Button, Divider } from 'antd';
import { EyeOutlined, ClockCircleOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { Post, Tag as TypeTag } from '../data.d';

const { Title, Paragraph, Text } = Typography;

interface Props {
  posts: Post[];
  tags: TypeTag[];
  onIncreaseView: (id: string) => void;
}

const HomeTab: React.FC<Props> = ({ posts, tags, onIncreaseView }) => {
  const [searchText, setSearchText] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewingPost, setViewingPost] = useState<Post | null>(null);
  
  // YÊU CẦU: Debounce 300ms thủ công để không cần cài thêm thư viện lodash
  const typingTimeoutRef = useRef<any>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      setSearchText(value);
    }, 300);
  };

  // YÊU CẦU: Tự động tăng View khi mở bài viết
  useEffect(() => {
    if (viewingPost) onIncreaseView(viewingPost.id);
  }, [viewingPost]);

  // Render TRANG CHI TIẾT
  if (viewingPost) {
    // Tìm bài viết liên quan (Có cùng ít nhất 1 tag, trừ bài hiện tại)
    const relatedPosts = posts.filter(p => 
      p.status === 'Đã đăng' && 
      p.id !== viewingPost.id && 
      p.tags.some(t => viewingPost.tags.includes(t))
    ).slice(0, 3);

    return (
      <div style={{ maxWidth: 800, margin: '0 auto', background: '#fff', padding: 32, borderRadius: 8 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => setViewingPost(null)} style={{ marginBottom: 24 }}>Quay lại</Button>
        <Title>{viewingPost.title}</Title>
        <Space split={<Divider type="vertical" />} style={{ marginBottom: 24, color: '#8c8c8c' }}>
          <Space><Avatar size="small" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" /> {viewingPost.author}</Space>
          <Space><ClockCircleOutlined /> {viewingPost.createdAt}</Space>
          <Space><EyeOutlined /> {viewingPost.views + 1} lượt xem</Space>
        </Space>
        
        {/* Render nội dung: (Thực tế nên dùng thư viện react-markdown) */}
        <div style={{ fontSize: 16, lineHeight: '1.8', whiteSpace: 'pre-wrap', marginBottom: 32 }} dangerouslySetInnerHTML={{ __html: viewingPost.content }} />

        <div style={{ marginBottom: 40 }}>
          <Text strong>Thẻ: </Text>
          {viewingPost.tags.map(t => <Tag key={t}>{t}</Tag>)}
        </div>

        <Divider />
        <Title level={4}>Bài viết liên quan</Title>
        <List
          grid={{ gutter: 16, column: 3 }}
          dataSource={relatedPosts}
          renderItem={item => (
            <List.Item>
              <Card hoverable cover={<img alt={item.title} src={item.thumbnail} style={{ height: 120, objectFit: 'cover' }} />} onClick={() => setViewingPost(item)}>
                <Card.Meta title={item.title} />
              </Card>
            </List.Item>
          )}
        />
      </div>
    );
  }

  // Render TRANG CHỦ (DANH SÁCH)
  let displayPosts = posts.filter(p => p.status === 'Đã đăng');
  if (searchText) displayPosts = displayPosts.filter(p => p.title.toLowerCase().includes(searchText.toLowerCase()));
  if (selectedTag) displayPosts = displayPosts.filter(p => p.tags.includes(selectedTag));

  return (
    <Row gutter={24}>
      <Col xs={24} md={18}>
        <List
          grid={{ gutter: 24, xs: 1, sm: 2, md: 3 }}
          pagination={{ pageSize: 9}} // YÊU CẦU: Phân trang 9 bài
          dataSource={displayPosts}
          renderItem={item => (
            <List.Item>
              <Card 
                hoverable 
                cover={<img alt={item.title} src={item.thumbnail} style={{ height: 180, objectFit: 'cover' }} />}
                onClick={() => setViewingPost(item)}
                style={{ borderRadius: 12, overflow: 'hidden' }}
              >
                <div style={{ marginBottom: 8 }}>
                  {item.tags.map(t => {
                    const tagInfo = tags.find(tag => tag.name === t);
                    return <Tag color={tagInfo?.color || 'blue'} key={t}>{t}</Tag>;
                  })}
                </div>
                <Title level={5} style={{ height: 48, overflow: 'hidden' }}>{item.title}</Title>
                <Paragraph type="secondary" ellipsis={{ rows: 2 }}>{item.summary}</Paragraph>
                <Space style={{ display: 'flex', justifyContent: 'space-between', color: '#bfbfbf', fontSize: 12 }}>
                  <span>{item.createdAt}</span>
                  <span><EyeOutlined /> {item.views}</span>
                </Space>
              </Card>
            </List.Item>
          )}
        />
      </Col>
      <Col xs={24} md={6}>
        <Card title="Tìm kiếm" size="small" style={{ marginBottom: 24 }}>
          <Input.Search placeholder="Nhập từ khóa..." onChange={handleSearchChange} />
        </Card>
        <Card title="Khám phá Thẻ" size="small">
          {selectedTag && (
            <Button size="small" type="dashed" onClick={() => setSelectedTag(null)} style={{ marginBottom: 12, width: '100%' }}>
              Xóa bộ lọc: {selectedTag}
            </Button>
          )}
          <Space wrap>
            {tags.map(tag => (
              <Tag.CheckableTag 
                key={tag.id} 
                checked={selectedTag === tag.name} 
                onChange={() => setSelectedTag(tag.name)}
                style={{ border: '1px solid #d9d9d9' }}
              >
                {tag.name}
              </Tag.CheckableTag>
            ))}
          </Space>
        </Card>
      </Col>
    </Row>
  );
};

export default HomeTab;