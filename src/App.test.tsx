import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('thêm hóa đơn mới', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Tên hóa đơn/i), { target: { value: 'Test Bill' } });
    fireEvent.change(screen.getByPlaceholderText(/Số tiền/i), { target: { value: '1000' } });
    fireEvent.click(screen.getByText(/Thêm hóa đơn/i));
    expect(screen.getByText(/Test Bill/i)).toBeInTheDocument();
    expect(screen.getByText(/1,000 VND/i)).toBeInTheDocument();
  });

  test('xóa hóa đơn', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Tên hóa đơn/i), { target: { value: 'Delete Bill' } });
    fireEvent.change(screen.getByPlaceholderText(/Số tiền/i), { target: { value: '2000' } });
    fireEvent.click(screen.getByText(/Thêm hóa đơn/i));
    fireEvent.click(screen.getByText(/Xóa/i));
    expect(screen.queryByText(/Delete Bill/i)).not.toBeInTheDocument();
  });

  test('sửa hóa đơn', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Tên hóa đơn/i), { target: { value: 'Edit Bill' } });
    fireEvent.change(screen.getByPlaceholderText(/Số tiền/i), { target: { value: '3000' } });
    fireEvent.click(screen.getByText(/Thêm hóa đơn/i));
    fireEvent.click(screen.getByText(/Sửa/i));
    fireEvent.change(screen.getByPlaceholderText(/Tên hóa đơn/i), { target: { value: 'Edited Bill' } });
    fireEvent.change(screen.getByPlaceholderText(/Số tiền/i), { target: { value: '4000' } });
    fireEvent.click(screen.getByText(/Lưu sửa/i));
    expect(screen.getByText(/Edited Bill/i)).toBeInTheDocument();
    expect(screen.getByText(/4,000 VND/i)).toBeInTheDocument();
  });

  test('tìm kiếm hóa đơn', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Tên hóa đơn/i), { target: { value: 'Search Bill' } });
    fireEvent.change(screen.getByPlaceholderText(/Số tiền/i), { target: { value: '5000' } });
    fireEvent.click(screen.getByText(/Thêm hóa đơn/i));
    fireEvent.change(screen.getByPlaceholderText(/Tìm kiếm hóa đơn/i), { target: { value: 'Search' } });
    expect(
      screen.getByText(/5,000 VND/i)
    ).toBeInTheDocument();
  });
});
