import React, { useState } from 'react';
import { Card, Typography } from 'antd';
import { Choice, Result, MatchRecord } from './types';
import GameControls from './gameControls';
import GameResult from './gameResult';
import MatchHistory from './matchHistory';

const { Title } = Typography;

// Mảng các lựa chọn để máy tính chọn ngẫu nhiên
const CHOICES: Choice[] = ['Kéo', 'Búa', 'Bao'];

const RockPaperScissorsGame: React.FC = () => {
  const [history, setHistory] = useState<MatchRecord[]>([]);
  const [lastMatch, setLastMatch] = useState<MatchRecord | null>(null);

  // Hàm thuật toán xác định kết quả
  const determineResult = (player: Choice, computer: Choice): Result => {
    if (player === computer) return 'Hòa';
    
    if (
      (player === 'Kéo' && computer === 'Bao') ||
      (player === 'Búa' && computer === 'Kéo') ||
      (player === 'Bao' && computer === 'Búa')
    ) {
      return 'Thắng';
    }
    
    return 'Thua';
  };

  // Hàm xử lý khi người chơi bấm nút
  const handlePlay = (playerChoice: Choice) => {
    // 1. Máy tính chọn ngẫu nhiên
    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = CHOICES[randomIndex];

    // 2. Phân định thắng thua
    const result = determineResult(playerChoice, computerChoice);

    // 3. Tạo bản ghi ván đấu mới
    const newRecord: MatchRecord = {
      id: Date.now(),
      playerChoice,
      computerChoice,
      result,
      timestamp: new Date().toLocaleTimeString('vi-VN'), // Dùng Date mặc định cho an toàn
    };

    // 4. Cập nhật State
    setLastMatch(newRecord);
    setHistory(prevHistory => [newRecord, ...prevHistory]); // Chèn ván mới nhất lên đầu bảng
  };

  return (
    <Card style={{ maxWidth: 600, margin: '40px auto', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: '24px' }}>
        Trò Chơi Oẳn Tù Tì
      </Title>

      {/* Khu vực điều khiển */}
      <GameControls onPlay={handlePlay} />

      {/* Hiển thị kết quả ván vừa chơi */}
      <GameResult lastMatch={lastMatch} />

      {/* Bảng lịch sử */}
      <MatchHistory history={history} />
    </Card>
  );
};

export default RockPaperScissorsGame;