import React from 'react';

interface Bill {
  id: number;
  name: string;
  amount: number;
}

interface BillListProps {
  bills: Bill[];
  onDelete: (id: number) => void;
  onEditClick: (bill: Bill) => void;
}

const BillList: React.FC<BillListProps> = ({ bills, onDelete, onEditClick }) => (
  <ul>
    {bills.map(bill => (
      <li key={bill.id}>
        {bill.name} - <span>{bill.amount.toLocaleString()} VND</span>
        <button onClick={() => onEditClick(bill)}>Sửa</button>
        <button onClick={() => onDelete(bill.id)}>Xóa</button>
      </li>
    ))}
  </ul>
);

export default BillList;

// Remove or move this test code to your test file (e.g., BillList.test.tsx) and ensure you import 'screen' from '@testing-library/react' there.
// Example for a test file:
// import { render, screen } from '@testing-library/react';
// render(<BillList bills={...} onDelete={...} onEditClick={...} />);
// expect(
//   screen.getByText((content) => content.replace(/,/g, '').includes('5000'))
// ).toBeInTheDocument();

// Example for a test file with regex:
// import { render, screen } from '@testing-library/react';
// render(<BillList bills={...} onDelete={...} onEditClick={...} />);
// expect(screen.getByText(/5000/i)).toBeInTheDocument();