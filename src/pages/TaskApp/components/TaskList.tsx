import React, { useState } from 'react';
import { Table, Button, Tag, Input } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { Task } from '../type';

const { Search } = Input;

interface TaskListProps {
  tasks: Task[];
  openEditModal: (task: Task) => void;
}

export default function TaskList({ tasks, openEditModal }: TaskListProps) {
  const [searchText, setSearchText] = useState('');

  const filteredTasks = tasks.filter(t => t.name.toLowerCase().includes(searchText.toLowerCase()));

  const columns: ColumnsType<Task> = [
    { title: 'Tên Task', dataIndex: 'name', key: 'name' },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status', 
      key: 'status',
      filters: [
        { text: 'Cần làm', value: 'todo' },
        { text: 'Đang làm', value: 'inProgress' },
        { text: 'Hoàn thành', value: 'done' }
      ],
      onFilter: (value, record) => record.status === value,
      render: status => {
        const color = status === 'todo' ? 'default' : status === 'inProgress' ? 'processing' : 'success';
        const text = status === 'todo' ? 'Cần làm' : status === 'inProgress' ? 'Đang làm' : 'Hoàn thành';
        return <Tag color={color}>{text}</Tag>;
      }
    },
    { 
      title: 'Độ ưu tiên', 
      dataIndex: 'priority', 
      key: 'priority',
      render: p => <Tag color={p === 'Cao' ? 'red' : p === 'Trung bình' ? 'orange' : 'green'}>{p}</Tag>
    },
    { 
      title: 'Deadline', 
      dataIndex: 'deadline', 
      key: 'deadline',
      sorter: (a, b) => dayjs(a.deadline).unix() - dayjs(b.deadline).unix(),
      render: d => dayjs(d).format('DD/MM/YYYY HH:mm')
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      render: tags => tags?.map((t: string) => <Tag key={t}>{t}</Tag>)
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => <Button type="link" onClick={() => openEditModal(record)}>Sửa</Button>
    }
  ];

  return (
    <>
      <Search 
        placeholder="Tìm kiếm task theo tên..." 
        onChange={e => setSearchText(e.target.value)} 
        style={{ width: 300, marginBottom: 16 }} 
        allowClear
      />
      <Table dataSource={filteredTasks} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />
    </>
  );
}