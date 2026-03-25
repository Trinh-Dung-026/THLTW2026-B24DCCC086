import React, { useState } from 'react';
import { Form, Input, Button, Table, Card, message, DatePicker, Modal, Descriptions } from 'antd';
import moment from 'moment';
import { Diploma, GraduationDecision, CustomField } from './types';

interface Props {
  diplomas: Diploma[];
  decisions: GraduationDecision[];
  setDecisions: (data: GraduationDecision[]) => void;
  customFields: CustomField[];
}

const SearchTab: React.FC<Props> = ({ diplomas, decisions, setDecisions, customFields }) => {
  const [form] = Form.useForm();
  const [searchResults, setSearchResults] = useState<Diploma[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [viewingDetail, setViewingDetail] = useState<Diploma | null>(null);

  const handleSearch = (values: any) => {
    // 1. Kiểm tra điều kiện: Phải nhập ít nhất 2 tham số
    const filledParams = Object.values(values).filter(v => v !== undefined && v !== null && v !== '');
    if (filledParams.length < 2) {
      return message.warning('Yêu cầu nhập ít nhất 2 tham số để tra cứu!');
    }

    // 2. Thực hiện lọc dữ liệu
    const results = diplomas.filter(d => {
      let match = true;
      if (values.diplomaNumber && !d.diplomaNumber.includes(values.diplomaNumber)) match = false;
      if (values.entryNumber && d.entryNumber !== Number(values.entryNumber)) match = false;
      if (values.studentId && !d.studentId.includes(values.studentId)) match = false;
      if (values.fullName && !d.fullName.toLowerCase().includes(values.fullName.toLowerCase())) match = false;
      if (values.dob && moment(d.dob).format('YYYY-MM-DD') !== values.dob.format('YYYY-MM-DD')) match = false;
      return match;
    });

    setSearchResults(results);
    setHasSearched(true);
  };

  const handleViewDetail = (record: Diploma) => {
    // Ghi nhận lượt tra cứu cho Quyết định này
    const updatedDecisions = decisions.map(dec => 
      dec.id === record.decisionId ? { ...dec, searchCount: dec.searchCount + 1 } : dec
    );
    setDecisions(updatedDecisions);
    
    // Mở Modal xem chi tiết
    setViewingDetail(record);
  };

  return (
    <Card title="Cổng tra cứu Văn bằng">
      <Form form={form} layout="inline" onFinish={handleSearch} style={{ marginBottom: 24 }}>
        <Form.Item name="diplomaNumber"><Input placeholder="Số hiệu văn bằng" /></Form.Item>
        <Form.Item name="entryNumber"><Input type="number" placeholder="Số vào sổ" /></Form.Item>
        <Form.Item name="studentId"><Input placeholder="Mã sinh viên" /></Form.Item>
        <Form.Item name="fullName"><Input placeholder="Họ và tên" /></Form.Item>
        <Form.Item name="dob"><DatePicker placeholder="Ngày sinh" format="DD/MM/YYYY" /></Form.Item>
        <Form.Item><Button type="primary" htmlType="submit">Tra cứu</Button></Form.Item>
        <Form.Item><Button onClick={() => { form.resetFields(); setSearchResults([]); setHasSearched(false); }}>Làm lại</Button></Form.Item>
      </Form>

      {hasSearched && (
        <Table dataSource={searchResults} rowKey="id" columns={[
          { title: 'Số hiệu', dataIndex: 'diplomaNumber' },
          { title: 'Họ tên', dataIndex: 'fullName' },
          { title: 'MSV', dataIndex: 'studentId' },
          { title: 'Ngày sinh', render: (r) => moment(r.dob).format('DD/MM/YYYY') },
          { title: 'Thao tác', render: (r) => <Button type="link" onClick={() => handleViewDetail(r)}>Xem chi tiết</Button> }
        ]} />
      )}

      {/* Modal hiển thị chi tiết văn bằng */}
      <Modal title="Chi tiết Văn Bằng & Quyết Định" visible={!!viewingDetail} onCancel={() => setViewingDetail(null)} footer={null} width={700}>
        {viewingDetail && (() => {
          const decision = decisions.find(d => d.id === viewingDetail.decisionId);
          return (
            <Descriptions bordered column={2} size="small">
              <Descriptions.Item label="Họ và tên" span={2}><b>{viewingDetail.fullName}</b></Descriptions.Item>
              <Descriptions.Item label="Mã sinh viên">{viewingDetail.studentId}</Descriptions.Item>
              <Descriptions.Item label="Ngày sinh">{moment(viewingDetail.dob).format('DD/MM/YYYY')}</Descriptions.Item>
              <Descriptions.Item label="Số hiệu văn bằng">{viewingDetail.diplomaNumber}</Descriptions.Item>
              <Descriptions.Item label="Số vào sổ">{viewingDetail.entryNumber}</Descriptions.Item>
              
              <Descriptions.Item label="Quyết định TN" span={2}>
                Số: {decision?.decisionNumber} - Cấp ngày {moment(decision?.date).format('DD/MM/YYYY')} <br/>
                Trích yếu: {decision?.summary}
              </Descriptions.Item>

              {/* Hiển thị các trường động */}
              {customFields.map(field => {
                const val = viewingDetail.customData[field.id];
                const displayVal = field.type === 'Date' && val ? moment(val).format('DD/MM/YYYY') : val;
                return <Descriptions.Item key={field.id} label={field.name}>{displayVal}</Descriptions.Item>;
              })}
            </Descriptions>
          );
        })()}
      </Modal>
    </Card>
  );
};

export default SearchTab;