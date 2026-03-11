import React, { useState } from 'react';
import { Form, Button, Select, InputNumber, Card, Space, message, Typography, Divider} from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { Subject, KnowledgeBlock, Question, Difficulty, Exam, ExamStructureRule } from './types';

const { Title, Text } = Typography;
const DIFFICULTIES: Difficulty[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

interface Props {
  questions: Question[];
  subjects: Subject[];
  blocks: KnowledgeBlock[];
  exams: Exam[];
  setExams: (data: Exam[]) => void;
}

const ExamManagerTab: React.FC<Props> = ({ questions, subjects, blocks, exams, setExams }) => {
  const [form] = Form.useForm();
  const [currentExam, setCurrentExam] = useState<Exam | null>(null);

  const generateExam = (values: any) => {
    const subjectId = values.subjectId;
    const rules: ExamStructureRule[] = values.rules || [];
    
    let selectedQuestions: Question[] = [];

    // Lặp qua từng quy tắc cấu trúc để bốc câu hỏi
    for (const rule of rules) {
      // Lọc câu hỏi thoả mãn: Đúng Môn + Đúng Khối KT + Đúng Độ Khó
      const matchingQs = questions.filter(q => 
        q.subjectId === subjectId && 
        q.knowledgeBlockId === rule.knowledgeBlockId && 
        q.difficulty === rule.difficulty
      );

      // Kiểm tra xem ngân hàng có đủ câu hỏi không
      if (matchingQs.length < rule.count) {
        const blockName = blocks.find(b => b.id === rule.knowledgeBlockId)?.name;
        message.error(`Không đủ câu hỏi! Khối "${blockName}" - Mức "${rule.difficulty}" yêu cầu ${rule.count} câu, nhưng ngân hàng chỉ có ${matchingQs.length} câu.`);
        return; // Dừng việc tạo đề
      }

      // Xáo trộn mảng ngẫu nhiên và bốc đủ số lượng yêu cầu
      const shuffled = [...matchingQs].sort(() => 0.5 - Math.random());
      selectedQuestions = [...selectedQuestions, ...shuffled.slice(0, rule.count)];
    }

    // Tạo đề thi thành công
    const newExam: Exam = {
      id: Date.now().toString(),
      name: `Đề thi môn ${subjects.find(s=>s.id === subjectId)?.name} - ${new Date().toLocaleDateString()}`,
      subjectId,
      questions: selectedQuestions,
      createdAt: new Date().toLocaleString()
    };

    setExams([newExam, ...exams]);
    setCurrentExam(newExam);
    message.success('Tạo đề thi thành công!');
  };

  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      <Card title="Cấu trúc Đề thi" style={{ flex: 1 }}>
        <Form form={form} layout="vertical" onFinish={generateExam}>
          <Form.Item name="subjectId" label="Chọn môn học" rules={[{ required: true }]}>
            <Select>{subjects.map(s => <Select.Option key={s.id} value={s.id}>{s.name}</Select.Option>)}</Select>
          </Form.Item>

          <Divider>Thiết lập số lượng câu hỏi</Divider>

          {/* Form.List cho phép tạo nhiều dòng quy tắc động */}
          <Form.List name="rules">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                    <Form.Item {...restField} name={[name, 'knowledgeBlockId']} rules={[{ required: true, message: 'Chọn khối' }]}>
                      <Select placeholder="Khối kiến thức" style={{ width: 150 }}>
                        {blocks.map(b => <Select.Option key={b.id} value={b.id}>{b.name}</Select.Option>)}
                      </Select>
                    </Form.Item>
                    <Form.Item {...restField} name={[name, 'difficulty']} rules={[{ required: true, message: 'Chọn độ khó' }]}>
                      <Select placeholder="Độ khó" style={{ width: 120 }}>
                        {DIFFICULTIES.map(d => <Select.Option key={d} value={d}>{d}</Select.Option>)}
                      </Select>
                    </Form.Item>
                    <Form.Item {...restField} name={[name, 'count']} rules={[{ required: true, message: 'Nhập số' }]}>
                      <InputNumber placeholder="Số lượng" min={1} />
                    </Form.Item>
                    <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red' }} />
                  </Space>
                ))}
                <Form.Item>
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    Thêm quy tắc cấu trúc
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>

          <Button type="primary" htmlType="submit" block size="large">Phát Sinh Đề Thi</Button>
        </Form>
      </Card>

      <Card title="Nội dung đề thi vừa tạo" style={{ flex: 1 }}>
        {currentExam ? (
          <div>
            <Title level={4}>{currentExam.name}</Title>
            <Text type="secondary">Tạo lúc: {currentExam.createdAt}</Text>
            <Divider />
            {currentExam.questions.map((q, idx) => (
              <div key={q.id} style={{ marginBottom: 16 }}>
                <strong>Câu {idx + 1} ({q.difficulty}):</strong> {q.content}
              </div>
            ))}
          </div>
        ) : (
          <Text type="secondary">Chưa có đề thi nào được tạo.</Text>
        )}
      </Card>
    </div>
  );
};

export default ExamManagerTab;