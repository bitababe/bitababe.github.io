// Mock data for the store management system

export const products = [
  { id: 1, code: 'SP001', name: 'Áo thun nam', category: 'Áo', price: 150000, cost: 80000, stock: 50, image: 'https://via.placeholder.com/100' },
  { id: 2, code: 'SP002', name: 'Quần jean nữ', category: 'Quần', price: 350000, cost: 200000, stock: 30, image: 'https://via.placeholder.com/100' },
  { id: 3, code: 'SP003', name: 'Váy đầm công sở', category: 'Váy', price: 450000, cost: 250000, stock: 25, image: 'https://via.placeholder.com/100' },
  { id: 4, code: 'SP004', name: 'Áo khoác dạ', category: 'Áo', price: 850000, cost: 500000, stock: 15, image: 'https://via.placeholder.com/100' },
  { id: 5, code: 'SP005', name: 'Giày sneaker', category: 'Giày dép', price: 650000, cost: 350000, stock: 40, image: 'https://via.placeholder.com/100' },
  { id: 6, code: 'SP006', name: 'Túi xách nữ', category: 'Phụ kiện', price: 550000, cost: 300000, stock: 20, image: 'https://via.placeholder.com/100' },
  { id: 7, code: 'SP007', name: 'Mũ lưỡi trai', category: 'Phụ kiện', price: 120000, cost: 60000, stock: 60, image: 'https://via.placeholder.com/100' },
  { id: 8, code: 'SP008', name: 'Áo sơ mi nam', category: 'Áo', price: 280000, cost: 150000, stock: 35, image: 'https://via.placeholder.com/100' },
  { id: 9, code: 'SP009', name: 'Quần short', category: 'Quần', price: 180000, cost: 90000, stock: 45, image: 'https://via.placeholder.com/100' },
  { id: 10, code: 'SP010', name: 'Dép sandal', category: 'Giày dép', price: 220000, cost: 110000, stock: 55, image: 'https://via.placeholder.com/100' },
];

export const categories = [
  { id: 1, name: 'Áo', productCount: 3 },
  { id: 2, name: 'Quần', productCount: 2 },
  { id: 3, name: 'Váy', productCount: 1 },
  { id: 4, name: 'Giày dép', productCount: 2 },
  { id: 5, name: 'Phụ kiện', productCount: 2 },
];

export const customers = [
  { id: 1, code: 'KH001', name: 'Nguyễn Văn A', phone: '0901234567', email: 'nguyenvana@email.com', address: '123 Nguyễn Huệ, Q1, TP.HCM', totalSpent: 2500000, orderCount: 5, createdAt: '2024-01-15' },
  { id: 2, code: 'KH002', name: 'Trần Thị B', phone: '0912345678', email: 'tranthib@email.com', address: '456 Lê Lợi, Q3, TP.HCM', totalSpent: 4200000, orderCount: 8, createdAt: '2024-02-20' },
  { id: 3, code: 'KH003', name: 'Lê Văn C', phone: '0923456789', email: 'levanc@email.com', address: '789 Hai Bà Trưng, Q1, TP.HCM', totalSpent: 1800000, orderCount: 3, createdAt: '2024-03-10' },
  { id: 4, code: 'KH004', name: 'Phạm Thị D', phone: '0934567890', email: 'phamthid@email.com', address: '321 Võ Văn Tần, Q3, TP.HCM', totalSpent: 6500000, orderCount: 12, createdAt: '2024-01-05' },
  { id: 5, code: 'KH005', name: 'Hoàng Văn E', phone: '0945678901', email: 'hoangvane@email.com', address: '654 Điện Biên Phủ, Q10, TP.HCM', totalSpent: 3100000, orderCount: 6, createdAt: '2024-04-01' },
];

export const orders = [
  { id: 1, code: 'HD001', customerId: 1, customerName: 'Nguyễn Văn A', items: [{ productId: 1, quantity: 2, price: 150000 }], total: 300000, status: 'completed', paymentMethod: 'cash', createdAt: '2024-11-01 10:30' },
  { id: 2, code: 'HD002', customerId: 2, customerName: 'Trần Thị B', items: [{ productId: 2, quantity: 1, price: 350000 }, { productId: 5, quantity: 1, price: 650000 }], total: 1000000, status: 'completed', paymentMethod: 'card', createdAt: '2024-11-02 14:15' },
  { id: 3, code: 'HD003', customerId: 3, customerName: 'Lê Văn C', items: [{ productId: 3, quantity: 1, price: 450000 }], total: 450000, status: 'completed', paymentMethod: 'cash', createdAt: '2024-11-03 09:45' },
  { id: 4, code: 'HD004', customerId: 4, customerName: 'Phạm Thị D', items: [{ productId: 4, quantity: 1, price: 850000 }, { productId: 6, quantity: 1, price: 550000 }], total: 1400000, status: 'completed', paymentMethod: 'transfer', createdAt: '2024-11-04 16:20' },
  { id: 5, code: 'HD005', customerId: 5, customerName: 'Hoàng Văn E', items: [{ productId: 7, quantity: 3, price: 120000 }], total: 360000, status: 'pending', paymentMethod: 'cash', createdAt: '2024-11-05 11:00' },
];

export const revenueData = [
  { date: '01/11', revenue: 5200000, orders: 12 },
  { date: '02/11', revenue: 7800000, orders: 18 },
  { date: '03/11', revenue: 4500000, orders: 10 },
  { date: '04/11', revenue: 9200000, orders: 22 },
  { date: '05/11', revenue: 6100000, orders: 15 },
  { date: '06/11', revenue: 8400000, orders: 20 },
  { date: '07/11', revenue: 7200000, orders: 17 },
];

export const topProducts = [
  { name: 'Áo thun nam', sold: 45, revenue: 6750000 },
  { name: 'Giày sneaker', sold: 32, revenue: 20800000 },
  { name: 'Quần jean nữ', sold: 28, revenue: 9800000 },
  { name: 'Túi xách nữ', sold: 22, revenue: 12100000 },
  { name: 'Áo khoác dạ', sold: 18, revenue: 15300000 },
];

export const dashboardStats = {
  todayRevenue: 12500000,
  todayOrders: 28,
  todayCustomers: 15,
  totalProducts: 150,
  lowStockProducts: 8,
  monthlyRevenue: 285000000,
  monthlyOrders: 620,
  revenueGrowth: 12.5,
  orderGrowth: 8.3,
};
