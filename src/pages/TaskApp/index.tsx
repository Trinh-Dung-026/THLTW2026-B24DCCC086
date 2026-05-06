import React, { useState, useEffect } from 'react';
import { Tabs, Button, Modal, Form, Input, Select, DatePicker } from 'antd';
import dayjs from 'dayjs';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';

import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import TaskList from './components/TaskList';
import { Task } from './type';

const { TabPane } = Tabs;
const { Option } = Select;
const { TextArea } = Input;

export default function TaskApp() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('my_kanban_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    localStorage.setItem('my_kanban_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddEdit = (values: any) => {
    const newTask: Task = {
      ...values,
      id: editingTask ? editingTask.id : uuidv4(),
      status: editingTask ? editingTask.status : 'todo',
      deadline: values.deadline.toISOString(),
    };

    if (editingTask) {
      setTasks(tasks.map(t => t.id === newTask.id ? newTask : t));
    } else {
      setTasks([...tasks, newTask]);
    }

    setIsModalVisible(false);
    form.resetFields();
    setEditingTask(null);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    form.setFieldsValue({
      ...task,
      deadline: moment(task.deadline)
    });
    setIsModalVisible(true);
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Quản lý công việc cá nhân</h2>
        <Button type="primary" onClick={() => { form.resetFields(); setEditingTask(null); setIsModalVisible(true); }}>
          + Thêm Task
        </Button>
      </div>
      
      <Tabs defaultActiveKey="1">
        <TabPane tab="Dashboard" key="1">
          <Dashboard tasks={tasks} />
        </TabPane>
        <TabPane tab="Kanban Board" key="2">
          <KanbanBoard tasks={tasks} setTasks={setTasks} />
        </TabPane>
        <TabPane tab="Danh sách Task" key="3">
          <TaskList tasks={tasks} openEditModal={openEditModal} />
        </TabPane>
      </Tabs>

      <Modal 
        title={editingTask ? "Chỉnh sửa Task" : "Thêm Task Mới"} 
        visible={isModalVisible} 
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleAddEdit}>
          <Form.Item name="name" label="Tên task" rules={[{ required: true, message: 'Vui lòng nhập tên task!' }]}>
            <Input placeholder="Nhập tên công việc" />
          </Form.Item>
          <Form.Item name="description" label="Mô tả">
            <TextArea rows={3} placeholder="Nhập mô tả chi tiết" />
          </Form.Item>
          <Form.Item name="deadline" label="Deadline" rules={[{ required: true, message: 'Vui lòng chọn deadline!' }]}>
            <DatePicker showTime format="DD/MM/YYYY HH:mm" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="priority" label="Mức độ ưu tiên" rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên!' }]}>
            <Select placeholder="Chọn mức độ">
              <Option value="Cao">Cao</Option>
              <Option value="Trung bình">Trung bình</Option>
              <Option value="Thấp">Thấp</Option>
            </Select>
          </Form.Item>
          <Form.Item name="tags" label="Tags">
            <Select mode="tags" placeholder="Nhập tags và ấn Enter" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}