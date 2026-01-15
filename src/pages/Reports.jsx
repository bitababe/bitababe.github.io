import { useState } from 'react';
import {
  Calendar,
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  Users
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { formatCurrency, formatNumber } from '../lib/utils';
import { revenueData, topProducts, categories } from '../data/mockData';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const monthlyData = [
  { month: 'T1', revenue: 45000000, profit: 12000000 },
  { month: 'T2', revenue: 52000000, profit: 15000000 },
  { month: 'T3', revenue: 48000000, profit: 13500000 },
  { month: 'T4', revenue: 61000000, profit: 18000000 },
  { month: 'T5', revenue: 55000000, profit: 16000000 },
  { month: 'T6', revenue: 67000000, profit: 20000000 },
  { month: 'T7', revenue: 72000000, profit: 22000000 },
  { month: 'T8', revenue: 68000000, profit: 19500000 },
  { month: 'T9', revenue: 75000000, profit: 23000000 },
  { month: 'T10', revenue: 82000000, profit: 26000000 },
  { month: 'T11', revenue: 78000000, profit: 24000000 },
  { month: 'T12', revenue: 95000000, profit: 32000000 },
];

const categoryData = categories.map((cat, index) => ({
  name: cat.name,
  value: Math.floor(Math.random() * 50) + 10,
  color: COLORS[index % COLORS.length]
}));

export default function Reports() {
  const [dateRange, setDateRange] = useState('month');

  const stats = {
    totalRevenue: 285000000,
    totalProfit: 85000000,
    totalOrders: 620,
    averageOrder: 459677,
    revenueGrowth: 12.5,
    profitGrowth: 15.2,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Báo cáo</h1>
          <p className="text-gray-500">Thống kê và phân tích kinh doanh</p>
        </div>
        <div className="flex gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="week">7 ngày qua</option>
            <option value="month">30 ngày qua</option>
            <option value="quarter">Quý này</option>
            <option value="year">Năm nay</option>
          </select>
          <button className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Download className="h-4 w-4" />
            Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tổng doanh thu</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {formatCurrency(stats.totalRevenue)}
              </p>
              <div className="mt-2 flex items-center text-sm text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                +{stats.revenueGrowth}% so với tháng trước
              </div>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Lợi nhuận</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {formatCurrency(stats.totalProfit)}
              </p>
              <div className="mt-2 flex items-center text-sm text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                +{stats.profitGrowth}% so với tháng trước
              </div>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tổng đơn hàng</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {formatNumber(stats.totalOrders)}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Trung bình {Math.round(stats.totalOrders / 30)} đơn/ngày
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
              <ShoppingCart className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Giá trị đơn TB</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {formatCurrency(stats.averageOrder)}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Mỗi đơn hàng
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
              <Package className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue chart */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Doanh thu theo tháng</h2>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis
                  stroke="#6b7280"
                  fontSize={12}
                  tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                />
                <Tooltip
                  formatter={(value, name) => [
                    formatCurrency(value),
                    name === 'revenue' ? 'Doanh thu' : 'Lợi nhuận'
                  ]}
                  contentStyle={{ borderRadius: '8px' }}
                />
                <Legend
                  formatter={(value) => value === 'revenue' ? 'Doanh thu' : 'Lợi nhuận'}
                />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category distribution */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Phân bố theo danh mục</h2>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} sản phẩm`, 'Số lượng bán']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Daily revenue trend */}
        <div className="lg:col-span-2 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Xu hướng doanh thu 7 ngày</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                <YAxis
                  stroke="#6b7280"
                  fontSize={12}
                  tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), 'Doanh thu']}
                  contentStyle={{ borderRadius: '8px' }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#colorRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top products */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Top sản phẩm bán chạy</h2>
          <div className="mt-4 space-y-4">
            {topProducts.map((product, index) => (
              <div key={product.name} className="flex items-center gap-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white text-sm font-medium"
                  style={{ backgroundColor: COLORS[index] }}
                >
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-gray-900">{product.name}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">{product.sold} đã bán</p>
                    <p className="text-sm font-semibold text-blue-600">
                      {formatCurrency(product.revenue)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary table */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Tổng hợp theo tháng</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr className="text-left text-sm text-gray-500">
                <th className="px-4 py-3 font-medium">Tháng</th>
                <th className="px-4 py-3 font-medium text-right">Doanh thu</th>
                <th className="px-4 py-3 font-medium text-right">Lợi nhuận</th>
                <th className="px-4 py-3 font-medium text-right">Tỷ suất LN</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {monthlyData.map((month) => (
                <tr key={month.month} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium">{month.month}/2024</td>
                  <td className="px-4 py-3 text-sm text-right">{formatCurrency(month.revenue)}</td>
                  <td className="px-4 py-3 text-sm text-right text-green-600">
                    {formatCurrency(month.profit)}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    {((month.profit / month.revenue) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 font-semibold">
              <tr>
                <td className="px-4 py-3 text-sm">Tổng cộng</td>
                <td className="px-4 py-3 text-sm text-right">
                  {formatCurrency(monthlyData.reduce((sum, m) => sum + m.revenue, 0))}
                </td>
                <td className="px-4 py-3 text-sm text-right text-green-600">
                  {formatCurrency(monthlyData.reduce((sum, m) => sum + m.profit, 0))}
                </td>
                <td className="px-4 py-3 text-sm text-right">
                  {(
                    (monthlyData.reduce((sum, m) => sum + m.profit, 0) /
                      monthlyData.reduce((sum, m) => sum + m.revenue, 0)) *
                    100
                  ).toFixed(1)}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
