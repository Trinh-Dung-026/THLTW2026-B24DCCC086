import React, { useState, useEffect } from 'react';
import { Tabs, Typography, Layout } from 'antd';
import { Post, Tag } from './data.d';
import HomeTab from './components/HomeTab';
import AboutTab from './components/AboutTab';
import AdminPostTab from './components/AdminPostTab';
import AdminTagTab from './components/AdminTagTab';

const { Title } = Typography;
const { Header, Content } = Layout;

// Dữ liệu mẫu (Đã bao gồm 9 bài viết cho grid 3x3)
const MOCK_TAGS: Tag[] = [
  { id: 't1', name: 'ReactJS', color: 'blue' },
  { id: 't2', name: 'JavaScript', color: 'gold' },
  { id: 't3', name: 'Kinh nghiệm', color: 'green' },
  { id: 't4', name: 'TypeScript', color: 'cyan' },
  { id: 't5', name: 'CSS', color: 'magenta' },
  { id: 't6', name: 'Node.js', color: 'lime' },
];

const MOCK_POSTS: Post[] = [
  { id: 'p1', title: '1. Hướng dẫn React Hooks cho người mới', slug: 'huong-dan-react-hooks', summary: 'Tìm hiểu cơ bản về useState, useEffect...', content: '<h3>React Hooks là gì?</h3><p>Hooks là tính năng tuyệt vời của React...</p>', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800', tags: ['ReactJS', 'JavaScript'], status: 'Đã đăng', views: 152, author: 'Admin', createdAt: '20/04/2026' },
  { id: 'p2', title: '2. Lộ trình trở thành Frontend Developer', slug: 'lo-trinh-frontend', summary: 'Những kỹ năng nền tảng và Framework cần thiết.', content: '<h3>Bắt đầu từ đâu?</h3><p>Đừng vội học Framework ngay...</p>', thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800', tags: ['Kinh nghiệm'], status: 'Đã đăng', views: 89, author: 'Admin', createdAt: '18/04/2026' },
  { id: 'p3', title: '3. Phân biệt CSS Grid và Flexbox', slug: 'phan-biet-grid-flexbox', summary: 'Khi nào nên dùng Grid? Khi nào nên dùng Flexbox?', content: '<h3>Quy tắc ngón tay cái</h3><p>Flexbox thiết kế cho layout 1 chiều...</p>', thumbnail: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800', tags: ['CSS'], status: 'Đã đăng', views: 240, author: 'Admin', createdAt: '15/04/2026' },
  { id: 'p4', title: '4. Tại sao nên học TypeScript?', slug: 'tai-sao-hoc-typescript', summary: 'TypeScript đang dần thay thế JS trong dự án lớn.', content: '<h3>Bắt lỗi lúc gõ</h3><p>Lợi ích lớn nhất của TS là Type-checking.</p>', thumbnail: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800', tags: ['TypeScript'], status: 'Đã đăng', views: 315, author: 'Admin', createdAt: '10/04/2026' },
  { id: 'p5', title: '5. Xây dựng API với Node.js', slug: 'api-nodejs', summary: 'Bước đệm để Frontend Dev làm Fullstack.', content: '<h3>Khởi tạo server</h3><p>Tạo RESTful API trả về JSON...</p>', thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800', tags: ['Node.js'], status: 'Đã đăng', views: 120, author: 'Admin', createdAt: '05/04/2026' },
  { id: 'p6', title: '6. Cấu trúc thư mục UmiJS', slug: 'cau-truc-umijs', summary: 'Tìm hiểu File-based Routing và chia Component.', content: '<h3>File-based Routing</h3><p>Không cần file cấu hình Route...</p>', thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', tags: ['ReactJS'], status: 'Đã đăng', views: 405, author: 'Admin', createdAt: '01/04/2026' },
  { id: 'p7', title: '7. Tối ưu hiệu suất (Web Performance)', slug: 'toi-uu-hieu-suat', summary: 'Lazy Loading, nén ảnh và Code Splitting.', content: '<h3>Lazy Loading</h3><p>Chỉ tải những Component đang nhìn thấy.</p>', thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', tags: ['Kinh nghiệm'], status: 'Đã đăng', views: 67, author: 'Admin', createdAt: '28/03/2026' },
  { id: 'p8', title: '8. Quản lý trạng thái Redux Toolkit', slug: 'redux-toolkit', summary: 'Cách mạng hóa việc quản lý State.', content: '<h3>Tạm biệt Redux cũ</h3><p>RTK giúp setup dễ dàng hơn...</p>', thumbnail: 'https://images.unsplash.com/photo-1550439062-609e1531270e?w=800', tags: ['ReactJS'], status: 'Đã đăng', views: 210, author: 'Admin', createdAt: '25/03/2026' },
  { id: 'p9', title: '9. Câu hỏi phỏng vấn Frontend', slug: 'phong-van-frontend', summary: 'Chuẩn bị kỹ cho buổi phỏng vấn.', content: '<h3>Câu hỏi:</h3><ul><li>Event Loop là gì?</li></ul>', thumbnail: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800', tags: ['Kinh nghiệm'], status: 'Đã đăng', views: 580, author: 'Admin', createdAt: '20/03/2026' }
];

const BlogApp: React.FC = () => {
  const [tags, setTags] = useState<Tag[]>(() => {
    const saved = localStorage.getItem('blog_tags');
    return saved ? JSON.parse(saved) : MOCK_TAGS;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('blog_posts');
    return saved ? JSON.parse(saved) : MOCK_POSTS;
  });

  useEffect(() => { localStorage.setItem('blog_tags', JSON.stringify(tags)); }, [tags]);
  useEffect(() => { localStorage.setItem('blog_posts', JSON.stringify(posts)); }, [posts]);

  const handleIncreaseView = (id: string) => {
    setPosts(prevPosts => prevPosts.map(p => p.id === id ? { ...p, views: p.views + 1 } : p));
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', borderBottom: '1px solid #f0f0f0', textAlign: 'center', padding: 0 }}>
        <Title level={2} style={{ margin: '12px 0', color: '#1890ff' }}>DevBlogger 🚀</Title>
      </Header>
      <Content style={{ padding: '24px 50px', background: '#f5f5f5' }}>
        <Tabs defaultActiveKey="1" size="large" centered style={{ background: '#fff', padding: '24px', borderRadius: 8, minHeight: 600 }}>
          <Tabs.TabPane tab="Trang chủ" key="1">
            <HomeTab posts={posts} tags={tags} onIncreaseView={handleIncreaseView} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Giới thiệu" key="2">
            <AboutTab />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Quản lý Bài viết" key="3">
            <AdminPostTab posts={posts} tags={tags} setPosts={setPosts} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="Quản lý Thẻ" key="4">
            <AdminTagTab tags={tags} posts={posts} setTags={setTags} />
          </Tabs.TabPane>
        </Tabs>
      </Content>
    </Layout>
  );
};

export default BlogApp;