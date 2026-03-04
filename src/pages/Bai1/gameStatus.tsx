import React from 'react';
import { Alert, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { StatusMessage } from './types';

interface GameStatusProps {
  status: StatusMessage | null;
  isGameOver: boolean;
  initGame: () => void;
}

const GameStatus: React.FC<GameStatusProps> = ({ status, isGameOver, initGame }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {status && (
        <Alert
          message={status.text}
          type={status.type}
          showIcon
          style={{ fontWeight: 500 }}
        />
      )}

      {isGameOver && (
        <Button
          type="dashed"
          block
          size="large"
          icon={<ReloadOutlined />}
          onClick={initGame}
        >
          Chơi Lại
        </Button>
      )}
    </div>
  );
};

export default GameStatus;