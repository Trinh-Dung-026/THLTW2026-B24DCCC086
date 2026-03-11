import React from 'react';
import { Alert, Card, Typography } from 'antd';
import { MatchRecord } from './types';

const { Text } = Typography;

interface GameResultProps {
  lastMatch: MatchRecord | null;
}

const GameResult: React.FC<GameResultProps> = ({ lastMatch }) => {
  if (!lastMatch) return null;

  // Xác định màu sắc/loại thông báo dựa trên kết quả
  let alertType: 'success' | 'error' | 'info' = 'info';
  let resultMessage = '';

  if (lastMatch.result === 'Thắng') {
    alertType = 'success';
    resultMessage = 'Chúc mừng! Bạn đã thắng ván này!';
  } else if (lastMatch.result === 'Thua') {
    alertType = 'error';
    resultMessage = 'Rất tiếc! Bạn đã thua.';
  } else {
    alertType = 'info';
    resultMessage = 'Ván này hòa!';
  }

  return (
    <Card size="small" style={{ marginBottom: '24px', textAlign: 'center', backgroundColor: '#fafafa' }}>
      <div style={{ marginBottom: '12px', fontSize: '16px' }}>
        <Text>Bạn chọn: <strong>{lastMatch.playerChoice}</strong></Text>
        <span style={{ margin: '0 16px' }}>VS</span>
        <Text>Máy chọn: <strong>{lastMatch.computerChoice}</strong></Text>
      </div>
      <Alert message={resultMessage} type={alertType} showIcon style={{ justifyContent: 'center' }} />
    </Card>
  );
};

export default GameResult;