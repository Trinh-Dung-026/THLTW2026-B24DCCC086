import React, { useState } from 'react';
import { Card, Table, Button, Modal, Form, Input, Rate, message, Typography } from 'antd';
import { Appointment, Review, Employee } from './types';

const { Text } = Typography;

interface Props {
  appointments: Appointment[];
  reviews: Review[];
  setReviews: (data: Review[]) => void;
  employees: Employee[];
}

const ReviewTab: React.FC<Props> = ({ appointments, reviews, setReviews, employees }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedApp, setSelectedApp] = useState<Appointment | null>(null);

  // Lọc các cuộc hẹn đã "Hoàn thành"
  const completedAppointments = appointments.filter(a => a.status === 'Hoàn thành');

  const handleReview = (values: any) => {
    if (selectedApp) {
      const isReply = reviews.some(r => r.appointmentId === selectedApp.id);
      if (isReply) {
        // Cập nhật phản hồi của nhân viên
        setReviews(reviews.map(r => r.appointmentId === selectedApp.id ? { ...r, reply: values.reply } : r));
        message.success('Đã gửi phản hồi!');
      } else {
        // Khách hàng gửi đánh giá
        setReviews([...reviews, { id: Date.now().toString(), appointmentId: selectedApp.id, employeeId: selectedApp.employeeId, rating: values.rating, comment: values.comment }]);
        message.success('Cảm ơn bạn đã đánh giá!');
      }
      setIsModalVisible(false);
    }
  };

  return (
    <Card title="Đánh giá & Phản hồi">
      <Table dataSource={completedAppointments} rowKey="id" columns={[
        { title: 'Khách hàng', dataIndex: 'customerName' },
        { title: 'Nhân viên phục vụ', render: (r: Appointment) => employees.find(e => e.id === r.employeeId)?.name },
        { title: 'Đánh giá', render: (r: Appointment) => {
            const rev = reviews.find(rv => rv.appointmentId === r.id);
            return rev ? <Rate disabled defaultValue={rev.rating} /> : <Text type="secondary">Chưa có đánh giá</Text>;
          }
        },
        { title: 'Thao tác', render: (r: Appointment) => {
            const rev = reviews.find(rv => rv.appointmentId === r.id);
            return (
              <Button type="link" onClick={() => { setSelectedApp(r); setIsModalVisible(true); form.resetFields(); }}>
                {!rev ? 'Viết đánh giá' : 'Xem / Phản hồi'}
              </Button>
            );
          }
        }
      ]} />

      <Modal title="Chi tiết đánh giá" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} destroyOnClose>
        {selectedApp && (() => {
          const rev = reviews.find(rv => rv.appointmentId === selectedApp.id);
          return (
            <Form form={form} layout="vertical" onFinish={handleReview}>
              {!rev ? (
                <>
                  <Form.Item name="rating" label="Đánh giá sao" rules={[{ required: true }]}><Rate /></Form.Item>
                  <Form.Item name="comment" label="Nhận xét của khách hàng" rules={[{ required: true }]}><Input.TextArea rows={3} /></Form.Item>
                </>
              ) : (
                <>
                  <p><strong>Khách hàng chấm:</strong> <Rate disabled defaultValue={rev.rating} /></p>
                  <p><strong>Nhận xét:</strong> {rev.comment}</p>
                  <Form.Item name="reply" label="Nhân viên phản hồi" initialValue={rev.reply}>
                    <Input.TextArea rows={3} placeholder="Nhập phản hồi của bạn..." />
                  </Form.Item>
                </>
              )}
            </Form>
          );
        })()}
      </Modal>
    </Card>
  );
};

export default ReviewTab;