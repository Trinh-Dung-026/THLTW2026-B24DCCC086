import React, { useEffect } from 'react';
import { Modal, Form, Select, DatePicker, InputNumber } from 'antd';
import { Subject } from './types';

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
  subjects: Subject[];
}

const GoalModal: React.FC<GoalModalProps> = ({ isOpen, onClose, onSave, subjects }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (isOpen) form.resetFields();
  }, [isOpen, form]);

  return (
    <Modal title="Thiết Lập Mục Tiêu" visible={isOpen} onCancel={onClose} onOk={() => form.submit()} destroyOnClose>
      <Form form={form} layout="vertical" onFinish={onSave}>
        <Form.Item name="month" label="Tháng" rules={[{ required: true }]}>
          <DatePicker picker="month" format="MM/YYYY" style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="subjectId" label="Áp dụng cho" rules={[{ required: true }]}>
          <Select>
            <Select.Option value="ALL">Tổng thời lượng (Tất cả môn)</Select.Option>
            {subjects.map(s => <Select.Option key={s.id} value={s.id}>{s.name}</Select.Option>)}
          </Select>
        </Form.Item>
        <Form.Item name="targetDuration" label="Mục tiêu thời lượng (Phút)" rules={[{ required: true }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GoalModal;