import React, { useState, useEffect } from 'react';
import BillForm from './BillForm';
import BillList from './BillList';
import Message from './Message';
import SearchBox from './SearchBox';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

interface Bill {
  id: number;
  name: string;
  amount: number;
}

const LOCAL_KEY = 'bills';

const App: React.FC = () => {
  const [bills, setBills] = useState<Bill[]>([]);
  const [editingBill, setEditingBill] = useState<Bill | null>(null);
  const [search, setSearch] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    if (stored) setBills(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(bills));
  }, [bills]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const addBill = (name: string, amount: number) => {
    if (!name.trim() || amount <= 0 || name.length > 1000) {
      setMessage('Thêm hóa đơn thất bại! Kiểm tra lại dữ liệu.');
      return;
    }
    setBills([...bills, { id: Date.now(), name, amount }]);
    setMessage('Thêm hóa đơn thành công!');
  };

  const deleteBill = (id: number) => {
    setBills(bills.filter(bill => bill.id !== id));
    if (editingBill && editingBill.id === id) setEditingBill(null);
    setMessage('Xóa hóa đơn thành công!');
  };

  const startEditBill = (bill: Bill) => {
    setEditingBill(bill);
  };

  const editBill = (id: number, name: string, amount: number) => {
    if (!name.trim() || amount <= 0 || name.length > 1000) {
      setMessage('Sửa hóa đơn thất bại! Kiểm tra lại dữ liệu.');
      return;
    }
    setBills(bills.map(bill => bill.id === id ? { id, name, amount } : bill));
    setEditingBill(null);
    setMessage('Sửa hóa đơn thành công!');
  };

  const filteredBills = bills.filter(bill =>
    bill.name.toLowerCase().includes(search.toLowerCase())
  );

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(
      bills.map(bill => ({
        'Tên hóa đơn': bill.name,
        'Số tiền': bill.amount,
      }))
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Hóa đơn');
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(data, 'hoa_don.xlsx');
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Quản lý hóa đơn giả</h2>
      <Message message={message} />
      <BillForm
        onAdd={addBill}
        onEdit={editBill}
        editingBill={editingBill}
      />
      <SearchBox value={search} onChange={setSearch} />
      <BillList
        bills={filteredBills}
        onDelete={deleteBill}
        onEditClick={startEditBill}
      />
      <button onClick={exportToExcel} style={{ marginBottom: 16 }}>
        Xuất hóa đơn ra Excel
      </button>
    </div>
  );
};

export default App;
