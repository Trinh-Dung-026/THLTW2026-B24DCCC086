import React from 'react';
import { InputNumber, Button } from 'antd';
import { SendOutlined } from '@ant-design/icons';

interface GameControlsProps {
  currentGuess: number | null;
  setCurrentGuess: (value: number | null) => void;
  isGameOver: boolean;
  handleGuess: () => void;
}

const GameControls: React.FC<GameControlsProps> = ({
  currentGuess,
  setCurrentGuess,
  isGameOver,
  handleGuess,
}) => {
return (
    <div style={{ display: 'flex', width: '100%', paddingBottom: '16px' }}>
      <InputNumber
        style={{ flex: 1, marginRight: '8px' }} 
        min={1}
        max={100}
        value={currentGuess}
        onChange={(value) => setCurrentGuess(value)}
        disabled={isGameOver}
        onPressEnter={handleGuess}
        placeholder="Nhập số dự đoán..."
        size="large"
      />
      <Button
        type="primary"
        size="large"
        icon={<SendOutlined />}
        onClick={handleGuess}
        disabled={isGameOver || currentGuess === null}
        style={{ width: '100px' }}
      >
        Đoán
      </Button>
    </div>
  );
};

export default GameControls;