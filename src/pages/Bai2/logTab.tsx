import React from 'react';
import { Button, Table, Space, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';
import { StudyLog, Subject } from './types';

interface LogTabProps {
  logs: StudyLog[];
  subjects: Subject[];
  onAdd: () => void;
  onEdit: (log: StudyLog) => void;
  onDelete: (id: string) => void;
}

const LogTab: React.FC<LogTabProps> = ({ logs, subjects, onAdd, onEdit, onDelete }) => {
  const columns = [
    { title: 'Ngày học', dataIndex: 'date', render: (date: string) => moment(date).format('DD/MM/YYYY HH:mm') },
    { title: 'Môn học', dataIndex: 'subjectId', render: (id: string) => subjects.find(s => s.id === id)?.name || 'Không rõ' },
    { title: 'Thời lượng (phút)', dataIndex: 'duration' },
    { title: 'Nội dung', dataIndex: 'content' },
    { title: 'Ghi chú', dataIndex: 'notes' },
    {
      title: 'Thao tác',
      render: (_: any, record: StudyLog) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => onEdit(record)} type="link" />
          <Popconfirm title="Xoá bản ghi này?" onConfirm={() => onDelete(record.id)}>
            <Button icon={<DeleteOutlined />} danger type="link" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd} style={{ marginBottom: 16 }}>
        Thêm Tiến Độ
      </Button>
      <Table dataSource={logs} columns={columns} rowKey="id" />
    </>
  );
};

export default LogTab;