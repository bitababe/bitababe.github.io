# Hệ Thống Quản Lý Cửa Hàng

Ứng dụng web quản lý cửa hàng bán lẻ được xây dựng với React + Vite + TailwindCSS.

## Tính năng

- **Dashboard**: Tổng quan doanh thu, đơn hàng, biểu đồ thống kê
- **Bán hàng (POS)**: Giao diện bán hàng trực quan, chọn sản phẩm, thanh toán
- **Quản lý hàng hóa**: Thêm, sửa, xóa sản phẩm, quản lý danh mục
- **Quản lý khách hàng**: Lưu trữ thông tin khách hàng, lịch sử mua hàng
- **Quản lý đơn hàng**: Theo dõi và xử lý đơn hàng
- **Kho hàng**: Quản lý tồn kho, nhập xuất kho
- **Báo cáo**: Thống kê doanh thu, lợi nhuận, sản phẩm bán chạy
- **Cài đặt**: Cấu hình cửa hàng, tài khoản, thông báo

## Công nghệ sử dụng

- **React 19** - UI Framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Routing
- **Recharts** - Biểu đồ
- **Lucide React** - Icons

## Cài đặt

```bash
# Clone project
cd quanlicuahangweb

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build
```

## Cấu trúc thư mục

```
src/
├── components/
│   └── layout/
│       ├── Header.jsx
│       ├── Sidebar.jsx
│       └── Layout.jsx
├── data/
│   └── mockData.js
├── lib/
│   └── utils.js
├── pages/
│   ├── Dashboard.jsx
│   ├── POS.jsx
│   ├── Products.jsx
│   ├── Categories.jsx
│   ├── Customers.jsx
│   ├── Orders.jsx
│   ├── Inventory.jsx
│   ├── Reports.jsx
│   └── Settings.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Screenshots

Ứng dụng bao gồm các trang:
- `/` - Dashboard
- `/pos` - Bán hàng
- `/products` - Quản lý sản phẩm
- `/categories` - Danh mục
- `/customers` - Khách hàng
- `/orders` - Đơn hàng
- `/inventory` - Kho hàng
- `/reports` - Báo cáo
- `/settings` - Cài đặt

## License

MIT
