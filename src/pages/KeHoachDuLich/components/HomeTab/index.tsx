import React, { useState } from 'react';
import { Row, Col, Card, Select, Space, Typography, Rate, Tag, Button } from 'antd';
import { Destination, DestinationType } from '../../types';
import DetailModal from './DetailModal';

const { Paragraph} = Typography;

interface Props {
  destinations: Destination[];
}

const HomeTab: React.FC<Props> = ({ destinations }) => {
  const [filterType, setFilterType] = useState<DestinationType | undefined>(undefined);
  const [sortOrder, setSortOrder] = useState<'rating_desc' | 'rating_asc'>('rating_desc');
  const [viewingDest, setViewingDest] = useState<Destination | null>(null);

  let displayList = [...destinations];
  if (filterType) displayList = displayList.filter(d => d.type === filterType);
  displayList.sort((a, b) => sortOrder === 'rating_desc' ? b.rating - a.rating : a.rating - b.rating);

  return (
    <div>
      <Space style={{ marginBottom: 24 }}>
        <Select allowClear placeholder="Lọc loại hình" style={{ width: 150 }} onChange={setFilterType}>
          <Select.Option value="Biển">Biển</Select.Option>
          <Select.Option value="Núi">Núi</Select.Option>
          <Select.Option value="Thành phố">Thành phố</Select.Option>
        </Select>
        <Select value={sortOrder} style={{ width: 180 }} onChange={setSortOrder}>
          <Select.Option value="rating_desc">Đánh giá cao nhất</Select.Option>
          <Select.Option value="rating_asc">Đánh giá thấp nhất</Select.Option>
        </Select>
      </Space>

      <Row gutter={[16, 16]}>
        {displayList.map(dest => (
          <Col xs={24} sm={12} md={8} lg={6} key={dest.id}>
            <Card 
              hoverable 
              cover={<img alt={dest.name} src={dest.image} style={{ height: 200, objectFit: 'cover' }} />}
              actions={[<Button type="link" onClick={() => setViewingDest(dest)}>Xem chi tiết</Button>]}
            >
              <Card.Meta title={dest.name} description={<Tag color="blue">{dest.type}</Tag>} style={{ marginBottom: 12 }}/>
              <Rate disabled defaultValue={dest.rating} style={{ fontSize: 14, marginBottom: 8 }} />
              <Paragraph ellipsis={{ rows: 2 }} type="secondary" style={{ fontSize: 13 }}>{dest.description}</Paragraph>
            </Card>
          </Col>
        ))}
      </Row>

      <DetailModal visible={!!viewingDest} data={viewingDest} onClose={() => setViewingDest(null)} />
    </div>
  );
};

export default HomeTab;