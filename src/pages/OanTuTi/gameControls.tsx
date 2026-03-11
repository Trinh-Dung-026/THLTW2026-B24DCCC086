import React from 'react';
import { Button, Space, Typography } from 'antd';
import { Choice } from './types';

const { Title } = Typography;

interface GameControlsProps {
  onPlay: (choice: Choice) => void;
}

const GameControls: React.FC<GameControlsProps> = ({ onPlay }) => {
  return (
    <div style={{ textAlign: 'center', marginBottom: '24px' }}>
      <Title level={4}>Lựa chọn của bạn</Title>
      <Space size="large">
        <Button size="large" onClick={() => onPlay('Kéo')} style={{ fontSize: '18px', height: 'auto', padding: '10px 20px' }}>
           Kéo
        </Button>
        <Button size="large" onClick={() => onPlay('Búa')} style={{ fontSize: '18px', height: 'auto', padding: '10px 20px' }}>
           Búa
        </Button>
        <Button size="large" onClick={() => onPlay('Bao')} style={{ fontSize: '18px', height: 'auto', padding: '10px 20px' }}>
           Bao
        </Button>
      </Space>
    </div>
  );
};

export default GameControls;