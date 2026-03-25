import React, { useState } from 'react';
import { Form, Input, Button, Table, Select, DatePicker, InputNumber, Card, Modal, message, Divider } from 'antd';
import { Diploma, GraduationDecision, CustomField, DiplomaBook } from './types';

interface Props {
  diplomas: Diploma[];
  setDiplomas: (data: Diploma[]) => void;
  decisions: GraduationDecision[];
  customFields: CustomField[];
  books: DiplomaBook[];
  setBooks: (data: DiplomaBook[]) => void;
}

const DiplomaManagerTab: React.FC<Props> = ({ diplomas, setDiplomas, decisions, customFields, books, setBooks }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleAddDiploma = (values: any) => {
    // 1. Tìm Quyết định và Sổ tương ứng
    const decision = decisions.find(d => d.id === values.decisionId);
    if (!decision) return message.error('Lỗi: Không tìm thấy Quyết định');
    
    const bookIndex = books.findIndex(b => b.id === decision.bookId);
    if (bookIndex === -1) return message.error('Lỗi: Quyết định chưa được gán vào Sổ nào');

    // 2. Tự động tăng số vào sổ
    const currentBook = books[bookIndex];
    const newEntryNumber = currentBook.lastEntryNumber + 1;

    // 3. Tạo Văn bằng mới
    const newDiploma: Diploma = {
      id: Date.now().toString(),
      decisionId: values.decisionId,
      entryNumber: newEntryNumber,
      diplomaNumber: values.diplomaNumber,
      studentId: values.studentId,
      fullName: values.fullName,
      dob: values.dob.toISOString(),
      customData: values.customData || {} // Dữ liệu từ biểu mẫu động
    };

    // 4. Cập nhật State
    setDiplomas([newDiploma, ...diplomas]);
    
    // Cập nhật lại số vào sổ cuối cùng của Sổ
    const updatedBooks = [...books];
    updatedBooks[bookIndex] = { ...currentBook, lastEntryNumber: newEntryNumber };
    setBooks(updatedBooks);

    message.success(`Thêm thành công! Số vào sổ tự động: ${newEntryNumber}`);
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <Card title="Quản lý cấp phát Văn Bằng">
      <Button type="primary" onClick={() => setIsModalVisible(true)} style={{ marginBottom: 16 }}>+ Cấp Văn Bằng Mới</Button>
      
      <Table dataSource={diplomas} rowKey="id" size="small" columns={[
        { title: 'Số hiệu VB', dataIndex: 'diplomaNumber' },
        { title: 'Số vào sổ', dataIndex: 'entryNumber', render: (val) => <strong>{val}</strong> },
        { title: 'Mã SV', dataIndex: 'studentId' },
        { title: 'Họ tên', dataIndex: 'fullName' },
        { title: 'Quyết định', render: (r: Diploma) => decisions.find(d => d.id === r.decisionId)?.decisionNumber }
      ]} />

      <Modal title="Thêm thông tin Văn bằng" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} destroyOnClose width={600}>
        <Form form={form} layout="vertical" onFinish={handleAddDiploma}>
          <Form.Item name="decisionId" label="Thuộc Quyết định tốt nghiệp" rules={[{ required: true }]}>
            <Select>{decisions.map(d => <Select.Option key={d.id} value={d.id}>QĐ số: {d.decisionNumber}</Select.Option>)}</Select>
          </Form.Item>

          <Divider orientation="left">Thông tin mặc định</Divider>
          <div style={{ color: 'gray', marginBottom: 16 }}>* Số vào sổ sẽ được hệ thống tự động sinh và tăng dần.</div>
          <Form.Item name="diplomaNumber" label="Số hiệu văn bằng" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="studentId" label="Mã Sinh Viên (MSV)" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="fullName" label="Họ và Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="dob" label="Ngày sinh" rules={[{ required: true }]}><DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} /></Form.Item>

          {/* RENDER DYNAMIC FIELDS */}
          {customFields.length > 0 && <Divider orientation="left">Thông tin phụ lục (Biểu mẫu động)</Divider>}
          {customFields.map(field => {
            let inputComponent;
            if (field.type === 'String') inputComponent = <Input />;
            else if (field.type === 'Number') inputComponent = <InputNumber style={{ width: '100%' }} />;
            else if (field.type === 'Date') inputComponent = <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />;

            return (
              <Form.Item key={field.id} name={['customData', field.id]} label={field.name} rules={[{ required: true }]}>
                {inputComponent}
              </Form.Item>
            );
          })}
        </Form>
      </Modal>
    </Card>
  );
};

export default DiplomaManagerTab;