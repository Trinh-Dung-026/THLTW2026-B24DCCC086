import React, { useState, useEffect } from 'react';
import { Card, Typography } from 'antd';
import { StatusMessage } from './types';
import GameHeader from './gameHeader';
import GameControls from './gameControls';
import GameStatus from './gameStatus';

const { Title } = Typography;

const NumberGuessingGame: React.FC = () => {
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [attemptsLeft, setAttemptsLeft] = useState<number>(10);
  const [currentGuess, setCurrentGuess] = useState<number | null>(null);
  const [status, setStatus] = useState<StatusMessage | null>(null);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  const initGame = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(randomNum);
    setAttemptsLeft(10);
    setCurrentGuess(null);
    setStatus({ type: 'info', text: 'Tôi xong rồi! Đến lượt bạn đó!' });
    setIsGameOver(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleGuess = () => {
    if (currentGuess === null || isGameOver) return;

    const newAttempts = attemptsLeft - 1;
    setAttemptsLeft(newAttempts);

    if (currentGuess === targetNumber) {
      setStatus({ type: 'success', text: 'Chúc mừng! Bạn đã đoán đúng!' });
      setIsGameOver(true);
    } else if (newAttempts === 0) {
      setStatus({ type: 'error', text: `Bạn đã hết lượt! Số đúng là ${targetNumber}.` });
      setIsGameOver(true);
    } else if (currentGuess < targetNumber) {
      setStatus({ type: 'warning', text: 'Bạn đoán quá thấp!' });
    } else {
      setStatus({ type: 'warning', text: 'Bạn đoán quá cao!' });
    }
    
    setCurrentGuess(null);
  };

  return (
    <Card
      title={<Title level={3} style={{ margin: 0 }}>Trò Chơi Đoán Số</Title>}
      style={{ maxWidth: 450, margin: '50px auto', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
    >
      <GameHeader attemptsLeft={attemptsLeft} />
      
      <GameControls
        currentGuess={currentGuess}
        setCurrentGuess={setCurrentGuess}
        isGameOver={isGameOver}
        handleGuess={handleGuess}
      />
      
      <GameStatus
        status={status}
        isGameOver={isGameOver}
        initGame={initGame}
      />
    </Card>
  );
};

export default NumberGuessingGame;