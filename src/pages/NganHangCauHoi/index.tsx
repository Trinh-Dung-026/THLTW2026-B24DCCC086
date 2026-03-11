import React, { useState, useEffect } from 'react';
import { Tabs, Typography } from 'antd';
import { Subject, KnowledgeBlock, Question, Exam } from './types';
import DataManagerTab from './dataManagerTab';
import QuestionManagerTab from './questionManagerTab';
import ExamManagerTab from './examManagerTab';
import ExamHistoryTab from './examHistoryTab';

const { Title } = Typography;
const { TabPane } = Tabs;

// Dữ liệu giả lập ban đầu để bạn dễ test
const MOCK_SUBJECTS: Subject[] = [{ id: 's1', code: 'IT001', name: 'Lập trình Web', credits: 3 }];
const MOCK_BLOCKS: KnowledgeBlock[] = [{ id: 'b1', name: 'Tổng quan' }, { id: 'b2', name: 'Chuyên sâu' }];

const ExamBankSystem: React.FC = () => {
  // --- Khởi tạo State từ LocalStorage ---
  const [subjects, setSubjects] = useState<Subject[]>(() => JSON.parse(localStorage.getItem('ex_subjects') || 'null') || MOCK_SUBJECTS);
  const [blocks, setBlocks] = useState<KnowledgeBlock[]>(() => JSON.parse(localStorage.getItem('ex_blocks') || 'null') || MOCK_BLOCKS);
  const [questions, setQuestions] = useState<Question[]>(() => JSON.parse(localStorage.getItem('ex_questions') || 'null') || []);
  const [exams, setExams] = useState<Exam[]>(() => JSON.parse(localStorage.getItem('ex_exams') || 'null') || []);

  // --- Cập nhật LocalStorage khi State thay đổi ---
  useEffect(() => { localStorage.setItem('ex_subjects', JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem('ex_blocks', JSON.stringify(blocks)); }, [blocks]);
  useEffect(() => { localStorage.setItem('ex_questions', JSON.stringify(questions)); }, [questions]);
  useEffect(() => { localStorage.setItem('ex_exams', JSON.stringify(exams)); }, [exams]);

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>Hệ Thống Ngân Hàng Câu Hỏi</Title>
      
      <Tabs defaultActiveKey="2" type="card">
        <TabPane tab="1. Quản lý Danh mục" key="1">
          <DataManagerTab subjects={subjects} setSubjects={setSubjects} blocks={blocks} setBlocks={setBlocks} />
        </TabPane>
        
        <TabPane tab="2. Quản lý Câu hỏi" key="2">
          <QuestionManagerTab questions={questions} setQuestions={setQuestions} subjects={subjects} blocks={blocks} />
        </TabPane>

        <TabPane tab="3. Tạo Đề Thi" key="3">
          <ExamManagerTab questions={questions} subjects={subjects} blocks={blocks} exams={exams} setExams={setExams} />
        </TabPane>
        <TabPane tab="4. Lịch sử Đề Thi" key="4">
          <ExamHistoryTab exams={exams} setExams={setExams} subjects={subjects} />
        </TabPane>
      </Tabs>
    </div>
  );
};

export default ExamBankSystem;