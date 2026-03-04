import React, { useState, useEffect } from 'react';
import { Tabs, Card, Typography, message } from 'antd';
import moment from 'moment';
import { Subject, StudyLog, MonthlyGoal } from './types';
import SubjectTab from './subjectTab';
import LogTab from './logTab';
import GoalTab from './goalTab';
import LogModal from './logModal';
import GoalModal from './goalModal';

const { Title } = Typography;
const { TabPane } = Tabs;

const DEFAULT_SUBJECTS: Subject[] = [
  { id: '1', name: 'Toán' }, { id: '2', name: 'Văn' }, 
  { id: '3', name: 'Anh' }, { id: '4', name: 'Khoa học' }, { id: '5', name: 'Công nghệ' }
];

const DEFAULT_LOGS: StudyLog[] = [
  { id: 'log1', subjectId: '1', date: moment().toISOString(), duration: 45, content: 'Làm bài tập Đại số', notes: 'Chương 1' },
  { id: 'log2', subjectId: '3', date: moment().subtract(1, 'day').toISOString(), duration: 30, content: 'Học từ vựng Unit 1', notes: '' },
];

const StudyTracker: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>(() => JSON.parse(localStorage.getItem('subjects') || 'null') || DEFAULT_SUBJECTS);
  const [logs, setLogs] = useState<StudyLog[]>(() => JSON.parse(localStorage.getItem('studyLogs') || 'null') || DEFAULT_LOGS);
  const [goals, setGoals] = useState<MonthlyGoal[]>(() => JSON.parse(localStorage.getItem('monthlyGoals') || 'null') || []);

  useEffect(() => { localStorage.setItem('subjects', JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem('studyLogs', JSON.stringify(logs)); }, [logs]);
  useEffect(() => { localStorage.setItem('monthlyGoals', JSON.stringify(goals)); }, [goals]);

  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingLog, setEditingLog] = useState<StudyLog | null>(null);
  const [prefillSubjectId, setPrefillSubjectId] = useState<string | null>(null); 

  const handleSaveLog = (values: any) => {
    const logData: StudyLog = {
      id: editingLog?.id || Date.now().toString(),
      subjectId: values.subjectId,
      date: values.date.toISOString(),
      duration: values.duration,
      content: values.content,
      notes: values.notes || '',
    };

    if (editingLog) {
      setLogs(logs.map(log => log.id === editingLog.id ? logData : log));
      message.success('Đã cập nhật tiến độ!');
    } else {
      setLogs([logData, ...logs]);
      message.success('Đã ghi nhận tiến độ mới!');
    }
    setIsLogModalOpen(false);
    setPrefillSubjectId(null);
  };

  const handleSubjectAdded = (newSubject: Subject) => {
    setSubjects([...subjects, newSubject]);
    setPrefillSubjectId(newSubject.id);
    setEditingLog(null);
    setIsLogModalOpen(true);
    message.success(`Đã thêm môn ${newSubject.name}. Vui lòng nhập tiến độ học tập!`);
  };

  const handleSubjectDeleted = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
    message.success('Đã xoá môn học!');
  };

  const handleSaveGoal = (values: any) => {
    const monthStr = values.month.format('YYYY-MM');
    const existingIdx = goals.findIndex(g => g.subjectId === values.subjectId && g.month === monthStr);
    const goalData: MonthlyGoal = { id: Date.now().toString(), subjectId: values.subjectId, month: monthStr, targetDuration: values.targetDuration };
    if (existingIdx >= 0) {
      const newGoals = [...goals];
      newGoals[existingIdx] = goalData;
      setGoals(newGoals);
      message.success('Đã cập nhật mục tiêu!');
    } else {
      setGoals([...goals, goalData]);
      message.success('Đã thiết lập mục tiêu!');
    }
    setIsGoalModalOpen(false);
  };

  return (
    <Card style={{ margin: '20px', minHeight: '80vh' }}>
      <Title level={2}>Hệ Thống Quản Lý Học Tập</Title>
      
      <Tabs defaultActiveKey="2">
        <TabPane tab="Danh mục Môn học" key="1">
          <SubjectTab 
            subjects={subjects} 
            onSubjectAdded={handleSubjectAdded} 
            onDeleteSubject={handleSubjectDeleted} 
          />
        </TabPane>
        
        <TabPane tab="Tiến độ học tập" key="2">
          <LogTab 
            logs={logs} subjects={subjects} 
            onAdd={() => { setEditingLog(null); setIsLogModalOpen(true); }}
            onEdit={(log) => { setEditingLog(log); setIsLogModalOpen(true); }}
            onDelete={(id) => { setLogs(logs.filter(l => l.id !== id)); message.success('Đã xoá bản ghi!'); }}
          />
        </TabPane>

        <TabPane tab="Mục tiêu hàng tháng" key="3">
          <GoalTab goals={goals} logs={logs} subjects={subjects} onAdd={() => setIsGoalModalOpen(true)} />
        </TabPane>
      </Tabs>

      <LogModal 
        isOpen={isLogModalOpen} 
        onClose={() => { setIsLogModalOpen(false); setPrefillSubjectId(null); }} 
        onSave={handleSaveLog} 
        subjects={subjects} 
        initialData={editingLog} 
        prefillSubjectId={prefillSubjectId}
      />
      <GoalModal 
        isOpen={isGoalModalOpen} onClose={() => setIsGoalModalOpen(false)} 
        onSave={handleSaveGoal} subjects={subjects} 
      />
    </Card>
  );
};

export default StudyTracker;