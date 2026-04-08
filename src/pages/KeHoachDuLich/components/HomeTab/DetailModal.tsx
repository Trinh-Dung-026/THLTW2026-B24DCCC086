import React from 'react';
import { Modal, Descriptions, Tag, List, Typography, Rate } from 'antd';
import { Destination } from '../../types';

const { Text } = Typography;

interface Props {
  visible: boolean;
  onClose: () => void;
  data: Destination | null;
}

const DetailModal: React.FC<Props> = ({ visible, onClose, data }) => {
  if (!data) return null;

  const totalCost = data.expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <Modal title="Chi tiết Điểm đến" visible={visible} onCancel={onClose} footer={null} width={600}>
      <img src={data.image} alt="img" style={{ width: '100%', height: 250, objectFit: 'cover', borderRadius: 8, marginBottom: 16 }} />
      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label="Tên địa điểm"><strong>{data.name}</strong></Descriptions.Item>
        <Descriptions.Item label="Loại hình"><Tag color="blue">{data.type}</Tag></Descriptions.Item>
        <Descriptions.Item label="Đánh giá"><Rate disabled defaultValue={data.rating} /></Descriptions.Item>
        <Descriptions.Item label="Thời gian tham quan">{data.visitTime} giờ</Descriptions.Item>
        <Descriptions.Item label="Mô tả">{data.description}</Descriptions.Item>
        <Descriptions.Item label="Tổng chi phí dự kiến"><Text type="danger" strong>{totalCost.toLocaleString()} VNĐ</Text></Descriptions.Item>
      </Descriptions>

      <div style={{ marginTop: 16 }}>
        <Text strong>Chi tiết các khoản chi:</Text>
        <List
          size="small"
          dataSource={data.expenses}
          renderItem={item => (
            <List.Item style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text>{item.category}</Text>
              <Text strong>{item.amount.toLocaleString()}đ</Text>
            </List.Item>
          )}
        />
      </div>
    </Modal>
  );
};

export default DetailModal;