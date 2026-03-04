import React from 'react';
import { Button, Card, Progress, Typography } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import moment from 'moment';
import { MonthlyGoal, StudyLog, Subject } from './types';

interface GoalTabProps {
  goals: MonthlyGoal[];
  logs: StudyLog[];
  subjects: Subject[];
  onAdd: () => void;
}

const GoalTab: React.FC<GoalTabProps> = ({ goals, logs, subjects, onAdd }) => {
  const calculateProgress = (goal: MonthlyGoal) => {
    const totalMinutes = logs
      .filter(log => {
        const logMonth = moment(log.date).format('YYYY-MM');
        const isSameMonth = logMonth === goal.month;
        const isSameSubject = goal.subjectId === 'ALL' || log.subjectId === goal.subjectId;
        return isSameMonth && isSameSubject;
      })
      .reduce((sum, log) => sum + log.duration, 0);
    
    const percent = Math.min(Math.round((totalMinutes / goal.targetDuration) * 100), 100);
    return { totalMinutes, percent };
  };

  return (
    <>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd} style={{ marginBottom: 16 }}>
        Thiết lập mục tiêu mới
      </Button>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {goals.map(goal => {
          const { totalMinutes, percent } = calculateProgress(goal);
          const subjectName = goal.subjectId === 'ALL' ? 'Tất cả môn học' : subjects.find(s => s.id === goal.subjectId)?.name;
          return (
            <Card key={goal.id} size="small" title={`Mục tiêu: ${subjectName} (Tháng ${goal.month})`}>
              <div style={{ marginBottom: 8 }}>
                Đã học: <strong>{totalMinutes}</strong> / {goal.targetDuration} phút
              </div>
              <Progress percent={percent} status={percent >= 100 ? 'success' : 'active'} />
              {percent >= 100 && <Typography.Text type="success">🎉 Bạn đã hoàn thành mục tiêu!</Typography.Text>}
            </Card>
          );
        })}
      </div>
    </>
  );
};

export default GoalTab;