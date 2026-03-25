import React from 'react';
import { Form, Input, InputNumber, Button, Table, Card, Row, Col, Select, DatePicker } from 'antd';
import moment from 'moment';
import { DiplomaBook, GraduationDecision } from './types';

interface Props {
  books: DiplomaBook[];
  setBooks: (data: DiplomaBook[]) => void;
  decisions: GraduationDecision[];
  setDecisions: (data: GraduationDecision[]) => void;
}

const DiplomaBookTab: React.FC<Props> = ({ books, setBooks, decisions, setDecisions }) => {
  const [bookForm] = Form.useForm();
  const [decisionForm] = Form.useForm();

  const handleAddBook = (values: any) => {
    setBooks([...books, { id: Date.now().toString(), year: values.year, lastEntryNumber: 0 }]);
    bookForm.resetFields();
  };

  const handleAddDecision = (values: any) => {
    setDecisions([...decisions, {
      id: Date.now().toString(),
      decisionNumber: values.decisionNumber,
      date: values.date.toISOString(),
      summary: values.summary,
      bookId: values.bookId,
      searchCount: 0
    }]);
    decisionForm.resetFields();
  };

  return (
    <Row gutter={16}>
      <Col span={10}>
        <Card title="Quản lý Sổ Văn Bằng" size="small">
          <Form form={bookForm} layout="inline" onFinish={handleAddBook} style={{ marginBottom: 16 }}>
            <Form.Item name="year" rules={[{ required: true, message: 'Nhập năm' }]}>
              <InputNumber placeholder="Năm (VD: 2024)" style={{ width: 150 }} />
            </Form.Item>
            <Button type="primary" htmlType="submit">Mở sổ mới</Button>
          </Form>
          <Table dataSource={books} rowKey="id" size="small" columns={[
            { title: 'Năm', dataIndex: 'year' },
            { title: 'Số vào sổ hiện tại', dataIndex: 'lastEntryNumber' }
          ]} />
        </Card>
      </Col>

      <Col span={14}>
        <Card title="Quyết Định Tốt Nghiệp" size="small">
          <Form form={decisionForm} layout="vertical" onFinish={handleAddDecision}>
            <Row gutter={8}>
              <Col span={12}>
                <Form.Item name="decisionNumber" label="Số QĐ" rules={[{ required: true }]}><Input /></Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="date" label="Ngày ban hành" rules={[{ required: true }]}><DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} /></Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="bookId" label="Thuộc Sổ" rules={[{ required: true }]}>
                  <Select>{books.map(b => <Select.Option key={b.id} value={b.id}>Sổ năm {b.year}</Select.Option>)}</Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="summary" label="Trích yếu" rules={[{ required: true }]}><Input /></Form.Item>
              </Col>
            </Row>
            <Button type="primary" htmlType="submit">Thêm Quyết Định</Button>
          </Form>
          <Table dataSource={decisions} rowKey="id" size="small" style={{ marginTop: 16 }} columns={[
            { title: 'Số QĐ', dataIndex: 'decisionNumber' },
            { title: 'Ngày ban hành', render: (r) => moment(r.date).format('DD/MM/YYYY') },
            { title: 'Sổ', render: (r) => books.find(b => b.id === r.bookId)?.year },
            { title: 'Lượt tra cứu', dataIndex: 'searchCount' }
          ]} />
        </Card>
      </Col>
    </Row>
  );
};

export default DiplomaBookTab;