import React, { useState, useEffect } from 'react';

interface BillFormProps {
  onAdd: (name: string, amount: number) => void;
  onEdit: (id: number, name: string, amount: number) => void;
  editingBill?: { id: number; name: string; amount: number } | null;
}

const BillForm: React.FC<BillFormProps> = ({ onAdd, onEdit, editingBill }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (editingBill) {
      setName(editingBill.name);
      setAmount(editingBill.amount);
    } else {
      setName('');
      setAmount(0);
    }
    setError('');
  }, [editingBill]);

  const validate = () => {
    if (!name.trim()) return 'Tên hóa đơn không được để trống!';
    if (name.length > 1000) return 'Tên hóa đơn không được vượt quá 1000 ký tự!';
    if (amount <= 0) return 'Số tiền phải lớn hơn 0!';
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errMsg = validate();
    if (errMsg) {
      setError(errMsg);
      return;
    }
    if (editingBill) {
      onEdit(editingBill.id, name, amount);
    } else {
      onAdd(name, amount);
    }
    setName('');
    setAmount(0);
    setError('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Tên hóa đơn"
        value={name}
        maxLength={1000}
        onChange={e => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Số tiền"
        value={amount}
        onChange={e => setAmount(Number(e.target.value))}
      />
      <button type="submit">{editingBill ? 'Lưu sửa' : 'Thêm hóa đơn'}</button>
      {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
    </form>
  );
};

export default BillForm;