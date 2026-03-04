import React from 'react';
import { Typography } from 'antd';

const { Text } = Typography;

interface GameHeaderProps {
  attemptsLeft: number;
}

const GameHeader: React.FC<GameHeaderProps> = ({ attemptsLeft }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px' }}>
      <Text>Khoảng số: <strong>1 - 100</strong></Text>
      <Text>
        Số lượt còn lại: {' '}
        <strong style={{ color: attemptsLeft <= 3 ? 'red' : 'inherit' }}>
          {attemptsLeft}
        </strong>
      </Text>
    </div>
  );
};

export default GameHeader;