import React from 'react';
import { Form, Input, Button, Table, Select, Popconfirm, Card } from 'antd';
import { CustomField, FieldType } from './types';

interface Props {
  customFields: CustomField[];
  setCustomFields: (data: CustomField[]) => void;
}

const FIELD_TYPES: FieldType[] = ['String', 'Number', 'Date'];

const TemplateConfigTab: React.FC<Props> = ({ customFields, setCustomFields }) => {
  const [form] = Form.useForm();

  const handleAddField = (values: any) => {
    setCustomFields([...customFields, { id: `field_${Date.now()}`, ...values }]);
    form.resetFields();
  };

  return (
    <Card title="Cấu hình trường thông tin phụ lục (Dân tộc, Nơi sinh, GPA...)" style={{ maxWidth: 600, margin: '0 auto' }}>
      <Form form={form} layout="inline" onFinish={handleAddField} style={{ marginBottom: 20 }}>
        <Form.Item name="name" rules={[{ required: true, message: 'Nhập tên trường' }]}>
          <Input placeholder="Tên trường (VD: Nơi sinh)" />
        </Form.Item>
        <Form.Item name="type" rules={[{ required: true, message: 'Chọn kiểu' }]}>
          <Select placeholder="Kiểu dữ liệu" style={{ width: 150 }}>
            {FIELD_TYPES.map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}
          </Select>
        </Form.Item>
        <Button type="primary" htmlType="submit">Thêm trường</Button>
      </Form>

      <Table dataSource={customFields} rowKey="id" size="small" columns={[
        { title: 'Tên trường hiển thị', dataIndex: 'name' },
        { title: 'Kiểu dữ liệu', dataIndex: 'type' },
        { title: 'Thao tác', render: (r: CustomField) => (
          <Popconfirm title="Xóa trường này?" onConfirm={() => setCustomFields(customFields.filter(f => f.id !== r.id))}>
            <Button danger type="link">Xóa</Button>
          </Popconfirm>
        )}
      ]} />
    </Card>
  );
};

export default TemplateConfigTab;