import React from 'react';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({ value, onChange }) => (
  <div style={{ margin: '16px 0' }}>
    <input
      type="text"
      placeholder="Tìm kiếm hóa đơn theo tên..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  </div>
);

export default SearchBox;