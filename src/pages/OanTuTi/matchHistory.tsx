import React from 'react';
import { Table, Tag, Typography } from 'antd';
import { MatchRecord } from './types';

const { Title } = Typography;

interface MatchHistoryProps {
  history: MatchRecord[];
}

const MatchHistory: React.FC<MatchHistoryProps> = ({ history }) => {
  const columns = [
    {
      title: 'Thời gian',
      dataIndex: 'timestamp',
      key: 'timestamp',
    },
    {
      title: 'Bạn chọn',
      dataIndex: 'playerChoice',
      key: 'playerChoice',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Máy chọn',
      dataIndex: 'computerChoice',
      key: 'computerChoice',
    },
    {
      title: 'Kết quả',
      dataIndex: 'result',
      key: 'result',
      render: (result: string) => {
        let color = result === 'Thắng' ? 'green' : result === 'Thua' ? 'red' : 'blue';
        return <Tag color={color}>{result}</Tag>;
      },
    },
  ];

  return (
    <div>
      <Title level={5}>Lịch sử ván đấu</Title>
      <Table 
        dataSource={history} 
        columns={columns} 
        rowKey="id" 
        pagination={{ pageSize: 5 }} 
        size="small"
      />
    </div>
  );
};

export default MatchHistory;