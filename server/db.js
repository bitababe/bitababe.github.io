import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Dữ liệu mặc định
const defaultData = {
  settings: {
    store_name: 'Cửa hàng ABC',
    store_phone: '0901234567',
    store_email: 'contact@cuahangabc.com',
    store_address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    store_tax_code: '0123456789',
    bank_id: 'MB',
    bank_account: '0123456789',
    bank_name: 'NGUYEN VAN A',
    printer_paper_size: 'K80',
    low_stock_alert: 10
  },
  categories: [
    { id: 1, name: 'Áo', description: '' },
    { id: 2, name: 'Quần', description: '' },
    { id: 3, name: 'Giày dép', description: '' },
    { id: 4, name: 'Phụ kiện', description: '' },
    { id: 5, name: 'Túi xách', description: '' },
    { id: 6, name: 'Khác', description: '' }
  ],
  products: [
    { id: 1, code: 'SP001', name: 'Áo thun nam basic', category_id: 1, price: 199000, cost: 120000, stock: 50, min_stock: 10, status: 'active', created_at: new Date().toISOString() },
    { id: 2, code: 'SP002', name: 'Áo sơ mi trắng', category_id: 1, price: 350000, cost: 200000, stock: 30, min_stock: 10, status: 'active', created_at: new Date().toISOString() },
    { id: 3, code: 'SP003', name: 'Quần jean slim fit', category_id: 2, price: 450000, cost: 280000, stock: 25, min_stock: 10, status: 'active', created_at: new Date().toISOString() },
    { id: 4, code: 'SP004', name: 'Quần kaki nam', category_id: 2, price: 380000, cost: 220000, stock: 40, min_stock: 10, status: 'active', created_at: new Date().toISOString() },
    { id: 5, code: 'SP005', name: 'Giày sneaker trắng', category_id: 3, price: 650000, cost: 400000, stock: 20, min_stock: 10, status: 'active', created_at: new Date().toISOString() },
    { id: 6, code: 'SP006', name: 'Dép sandal nam', category_id: 3, price: 250000, cost: 150000, stock: 35, min_stock: 10, status: 'active', created_at: new Date().toISOString() },
    { id: 7, code: 'SP007', name: 'Thắt lưng da', category_id: 4, price: 280000, cost: 160000, stock: 45, min_stock: 10, status: 'active', created_at: new Date().toISOString() },
    { id: 8, code: 'SP008', name: 'Ví da nam', category_id: 4, price: 320000, cost: 180000, stock: 30, min_stock: 10, status: 'active', created_at: new Date().toISOString() }
  ],
  customers: [
    { id: 1, code: 'KH001', name: 'Nguyễn Văn A', phone: '0901111111', email: 'nguyenvana@email.com', address: '123 Lê Lợi, Q1', total_spent: 0, paid_amount: 0, debt_amount: 0, order_count: 0, created_at: new Date().toISOString() },
    { id: 2, code: 'KH002', name: 'Trần Thị B', phone: '0902222222', email: 'tranthib@email.com', address: '456 Nguyễn Huệ, Q1', total_spent: 0, paid_amount: 0, debt_amount: 0, order_count: 0, created_at: new Date().toISOString() },
    { id: 3, code: 'KH003', name: 'Lê Văn C', phone: '0903333333', email: 'levanc@email.com', address: '789 Hai Bà Trưng, Q3', total_spent: 0, paid_amount: 0, debt_amount: 0, order_count: 0, created_at: new Date().toISOString() }
  ],
  orders: [],
  order_items: [],
  notifications: [
    { id: 1, type: 'info', message: 'Hệ thống đã sẵn sàng hoạt động', is_read: 0, created_at: new Date().toISOString() }
  ]
};

// Khởi tạo database
const file = join(__dirname, 'data', 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter, defaultData);

// Đọc dữ liệu
await db.read();

// Nếu chưa có dữ liệu, ghi dữ liệu mặc định
if (!db.data || Object.keys(db.data).length === 0) {
  db.data = defaultData;
  await db.write();
}

export default db;
