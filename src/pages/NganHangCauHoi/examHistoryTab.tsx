import React, { useState } from 'react';
import { Table, Button, Modal, Typography, Popconfirm, Divider, Tag } from 'antd';
import { Exam, Subject } from './types';

const { Title, Text } = Typography;

interface Props {
  exams: Exam[];
  setExams: (data: Exam[]) => void;
  subjects: Subject[];
}

const ExamHistoryTab: React.FC<Props> = ({ exams, setExams, subjects }) => {
  const [viewingExam, setViewingExam] = useState<Exam | null>(null);

  // Cột cho bảng danh sách đề thi
  const columns = [
    { 
      title: 'Tên đề thi', 
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <strong>{text}</strong>
    },
    { 
      title: 'Môn học', 
      dataIndex: 'subjectId',
      key: 'subjectId',
      render: (id: string) => subjects.find(s => s.id === id)?.name || 'Không rõ'
    },
    { 
      title: 'Số câu hỏi', 
      key: 'questionCount',
      render: (_: any, record: Exam) => <Tag color="blue">{record.questions.length} câu</Tag>
    },
    { 
      title: 'Ngày tạo', 
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: Exam) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button type="primary" size="small" onClick={() => setViewingExam(record)}>
            Xem chi tiết
          </Button>
          <Popconfirm 
            title="Bạn có chắc chắn muốn xóa đề thi này không?" 
            onConfirm={() => setExams(exams.filter(e => e.id !== record.id))}
          >
            <Button danger size="small">Xóa</Button>
          </Popconfirm>
        </div>
      )
    }
  ];

  return (
    <div style={{ background: '#fff', padding: '24px', borderRadius: '8px' }}>
      <Title level={4}>Danh sách đề thi đã lưu</Title>
      <Table 
        dataSource={exams} 
        columns={columns} 
        rowKey="id" 
        pagination={{ pageSize: 10 }}
      />

      {/* Modal hiển thị chi tiết nội dung đề thi */}
      <Modal
        title={viewingExam?.name}
        visible={!!viewingExam} // Dùng visible cho Ant Design v4
        onCancel={() => setViewingExam(null)}
        footer={[
          <Button key="close" onClick={() => setViewingExam(null)}>
            Đóng
          </Button>
        ]}
        width={800} // Cho Modal rộng ra để dễ đọc câu hỏi
        bodyStyle={{ maxHeight: '60vh', overflowY: 'auto' }} // Thêm thanh cuộn nếu đề quá dài
      >
        {viewingExam && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <Text><strong>Môn học:</strong> {subjects.find(s => s.id === viewingExam.subjectId)?.name}</Text>
              <br />
              <Text><strong>Ngày tạo:</strong> {viewingExam.createdAt}</Text>
              <br />
              <Text><strong>Tổng số câu hỏi:</strong> {viewingExam.questions.length}</Text>
            </div>
            <Divider />
            
            {/* Duyệt và in ra toàn bộ câu hỏi trong đề */}
            {viewingExam.questions.map((q, index) => (
              <div key={q.id} style={{ marginBottom: 20, padding: 12, background: '#f9f9f9', borderRadius: 8 }}>
                <Text strong>Câu {index + 1} <Tag color="orange" style={{ marginLeft: 8 }}>{q.difficulty}</Tag>:</Text>
                <div style={{ marginTop: 8, whiteSpace: 'pre-wrap' }}>
                  {q.content}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ExamHistoryTab;