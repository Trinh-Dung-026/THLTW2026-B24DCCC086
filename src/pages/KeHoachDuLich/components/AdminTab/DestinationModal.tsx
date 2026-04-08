import React, { useEffect } from 'react';
import { Form, Input, InputNumber, Select, Space, Modal, Card, Button, Upload, message } from 'antd';
import { UploadOutlined, MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { Destination, DestinationType } from '../../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
  initialData: Destination | null; 
}

const DEST_TYPES: DestinationType[] = ['Biển', 'Núi', 'Thành phố'];
const COMMON_CATEGORIES = ['Ăn uống', 'Di chuyển', 'Lưu trú', 'Vé tham quan'];

const DestinationModal: React.FC<Props> = ({ visible, onClose, onSave, initialData }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (initialData) {
        form.setFieldsValue(initialData);
      } else {
        form.resetFields();
      }
    }
  }, [visible, initialData, form]);

  return (
    <Modal 
      title={initialData ? "Sửa Điểm đến" : "Thêm Điểm đến Mới"} 
      visible={visible} 
      onCancel={onClose} 
      onOk={() => form.submit()} 
      width={700} 
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={onSave}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <Form.Item name="name" label="Tên điểm đến" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Loại hình" rules={[{ required: true }]}>
            <Select>{DEST_TYPES.map(t => <Select.Option key={t} value={t}>{t}</Select.Option>)}</Select>
          </Form.Item>
          <Form.Item name="rating" label="Đánh giá (1-5)" rules={[{ required: true }]}><InputNumber min={1} max={5} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="visitTime" label="Thời gian tham quan (Giờ)" rules={[{ required: true }]}><InputNumber min={0.5} step={0.5} style={{ width: '100%' }} /></Form.Item>
        </div>
        
        <Form.Item label="Ảnh đại diện (Upload Base64)">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Form.Item name="image" noStyle><Input placeholder="Hoặc dán link ảnh vào đây..." /></Form.Item>
            <Upload
                  accept="image/*" 
                  showUploadList={false}
                  beforeUpload={(file) => {
                    if (file.size / 1024 / 1024 > 2) {
                      message.error('Ảnh phải < 2MB!');
                      return Upload.LIST_IGNORE; 
                    }

                    const reader = new FileReader();
                    reader.readAsDataURL(file as any); 
                    reader.onload = () => form.setFieldsValue({ image: reader.result });

                    return false; // Trả về false để ngăn Ant Design tự gọi API upload
                  }}
                >
                  <Button icon={<UploadOutlined />}>Tải ảnh lên</Button>
                </Upload>
          </Space>
        </Form.Item>
        
        <Form.Item name="description" label="Mô tả"><Input.TextArea rows={2} /></Form.Item>

        {/* Form List cho Dynamic Expenses */}
        <Card size="small" title="Mức chi phí dự kiến" style={{ background: '#f9f9f9' }}>
          <Form.List name="expenses">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                    <Form.Item {...restField} name={[name, 'category']} rules={[{ required: true, message: 'Thiếu HM' }]}>
                      <Select mode="tags" style={{ width: 150 }} placeholder="Hạng mục" maxTagCount={1}>
                        {COMMON_CATEGORIES.map(c => <Select.Option key={c} value={c}>{c}</Select.Option>)}
                      </Select>
                    </Form.Item>
                    <Form.Item {...restField} name={[name, 'amount']} rules={[{ required: true, message: 'Thiếu tiền' }]}>
                      <InputNumber placeholder="Số tiền (VNĐ)" style={{ width: 150 }} min={0} step={10000} />
                    </Form.Item>
                    <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red' }} />
                  </Space>
                ))}
                <Form.Item><Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>Thêm khoản chi</Button></Form.Item>
              </>
            )}
          </Form.List>
        </Card>
      </Form>
    </Modal>
  );
};

export default DestinationModal;