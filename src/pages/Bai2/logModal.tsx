import React, { useEffect } from 'react';
import { Modal, Form, Select, DatePicker, InputNumber, Input } from 'antd';
import moment from 'moment';
import { Subject, StudyLog } from './types';

interface LogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
  subjects: Subject[];
  initialData?: StudyLog | null;
  prefillSubjectId?: string | null; 
}

const LogModal: React.FC<LogModalProps> = ({ isOpen, onClose, onSave, subjects, initialData, prefillSubjectId }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        form.setFieldsValue({ ...initialData, date: moment(initialData.date) });
      } else {
        form.resetFields();
        form.setFieldsValue({
          subjectId: prefillSubjectId || undefined, 
          date: moment(), 
        });
      }
    }
  }, [isOpen, initialData, prefillSubjectId, form]);

  return (
    <Modal 
      title={initialData ? "Sửa Tiến Độ" : "Thêm Tiến Độ Mới"} 
      visible={isOpen} 
      onCancel={onClose} 
      onOk={() => form.submit()} 
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={onSave}>
        <Form.Item name="subjectId" label="Môn học" rules={[{ required: true, message: 'Vui lòng chọn môn học' }]}>
          <Select options={subjects.map(s => ({ label: s.name, value: s.id }))} placeholder="Chọn môn học..." />
        </Form.Item>
        <Form.Item name="date" label="Thời gian học" rules={[{ required: true, message: 'Vui lòng chọn thời gian' }]}>
          <DatePicker showTime format="DD/MM/YYYY HH:mm" style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="duration" label="Thời lượng (Phút)" rules={[{ required: true, message: 'Vui lòng nhập thời lượng' }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="content" label="Nội dung đã học" rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
          <Input.TextArea rows={2} />
        </Form.Item>
        <Form.Item name="notes" label="Ghi chú">
          <Input.TextArea rows={2} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default LogModal;