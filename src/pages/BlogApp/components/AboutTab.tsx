import React from 'react';
import { Card, Avatar, Typography, Divider, Space, Tag } from 'antd';
import { UserOutlined, GithubOutlined, LinkedinOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const AboutTab: React.FC = () => {
  return (
    <Card style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', borderRadius: 12 }}>
      <Avatar size={120} icon={<UserOutlined />} src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" style={{ border: '4px solid #f0f2f5' }} />
      <Title level={2} style={{ marginTop: 16 }}>Nguyễn Văn Code</Title>
      <Text type="secondary">Fullstack Web Developer | Tech Blogger</Text>
      
      <Divider />
      
      <Paragraph style={{ fontSize: 16, textAlign: 'justify' }}>
        Xin chào! Mình là một lập trình viên đam mê khám phá các công nghệ mới, đặc biệt là trong hệ sinh thái React và Node.js. 
        Blog này là nơi mình chia sẻ những kiến thức, thủ thuật và kinh nghiệm thực tế trong quá trình làm việc.
      </Paragraph>

      <Title level={4} style={{ marginTop: 24 }}>Kỹ năng chuyên môn</Title>
      <Space wrap style={{ justifyContent: 'center' }}>
        <Tag color="blue">ReactJS</Tag>
        <Tag color="cyan">TypeScript</Tag>
        <Tag color="geekblue">UmiJS</Tag>
        <Tag color="green">Node.js</Tag>
        <Tag color="purple">UI/UX Design</Tag>
      </Space>

      <Divider />

      <Space size="large" style={{ fontSize: 24 }}>
        <a href="#"><GithubOutlined style={{ color: '#333' }} /></a>
        <a href="#"><LinkedinOutlined style={{ color: '#0077b5' }} /></a>
        <a href="#"><MailOutlined style={{ color: '#ea4335' }} /></a>
      </Space>
    </Card>
  );
};

export default AboutTab;