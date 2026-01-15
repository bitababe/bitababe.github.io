import { useState } from 'react';
import {
  Search,
  Plus,
  Minus,
  AlertTriangle,
  Package,
  ArrowUpCircle,
  ArrowDownCircle,
  History
} from 'lucide-react';
import { formatCurrency, formatNumber, formatDateTime } from '../lib/utils';
import { products as initialProducts } from '../data/mockData';

const stockHistory = [
  { id: 1, productId: 1, type: 'in', quantity: 100, note: 'Nhập hàng từ NCC ABC', date: '2024-11-01 09:00' },
  { id: 2, productId: 1, type: 'out', quantity: 50, note: 'Bán hàng', date: '2024-11-02 14:30' },
  { id: 3, productId: 2, type: 'in', quantity: 50, note: 'Nhập hàng từ NCC XYZ', date: '2024-11-03 10:00' },
  { id: 4, productId: 3, type: 'out', quantity: 25, note: 'Bán hàng', date: '2024-11-04 16:00' },
  { id: 5, productId: 5, type: 'in', quantity: 30, note: 'Nhập bổ sung', date: '2024-11-05 11:00' },
];

export default function Inventory() {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [showStockModal, setShowStockModal] = useState(null);
  const [stockType, setStockType] = useState('in');
  const [showHistory, setShowHistory] = useState(false);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockProducts = products.filter(p => p.stock < 20);
  const totalStockValue = products.reduce((sum, p) => sum + p.cost * p.stock, 0);
  const totalItems = products.reduce((sum, p) => sum + p.stock, 0);

  const handleStockUpdate = (productId, quantity, note) => {
    setProducts(products.map(p => {
      if (p.id === productId) {
        const newStock = stockType === 'in' 
          ? p.stock + quantity 
          : Math.max(0, p.stock - quantity);
        return { ...p, stock: newStock };
      }
      return p;
    }));
    setShowStockModal(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kho hàng</h1>
          <p className="text-gray-500">Quản lý tồn kho và nhập xuất</p>
        </div>
        <button
          onClick={() => setShowHistory(true)}
          className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <History className="h-4 w-4" />
          Lịch sử nhập xuất
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Tổng sản phẩm</p>
              <p className="text-xl font-bold text-gray-900">{products.length}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
              <ArrowUpCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Tổng tồn kho</p>
              <p className="text-xl font-bold text-gray-900">{formatNumber(totalItems)}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
              <Package className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Giá trị tồn kho</p>
              <p className="text-xl font-bold text-gray-900">{formatCurrency(totalStockValue)}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Sắp hết hàng</p>
              <p className="text-xl font-bold text-orange-600">{lowStockProducts.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Low stock alert */}
      {lowStockProducts.length > 0 && (
        <div className="rounded-xl bg-orange-50 border border-orange-200 p-4">
          <div className="flex items-center gap-2 text-orange-700 mb-2">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-medium">Cảnh báo tồn kho thấp</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowStockProducts.map(product => (
              <span key={product.id} className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
                {product.name}: <strong>{product.stock}</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Inventory table */}
      <div className="rounded-xl bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr className="text-left text-sm text-gray-500">
                <th className="px-6 py-4 font-medium">Sản phẩm</th>
                <th className="px-6 py-4 font-medium">Mã SP</th>
                <th className="px-6 py-4 font-medium">Danh mục</th>
                <th className="px-6 py-4 font-medium text-center">Tồn kho</th>
                <th className="px-6 py-4 font-medium text-right">Giá vốn</th>
                <th className="px-6 py-4 font-medium text-right">Giá trị tồn</th>
                <th className="px-6 py-4 font-medium text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <span className="font-medium text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{product.code}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                      product.stock < 20 
                        ? 'bg-red-100 text-red-700' 
                        : product.stock < 50
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {formatNumber(product.stock)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-gray-600">
                    {formatCurrency(product.cost)}
                  </td>
                  <td className="px-6 py-4 text-sm text-right font-medium text-gray-900">
                    {formatCurrency(product.cost * product.stock)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => {
                          setStockType('in');
                          setShowStockModal(product);
                        }}
                        className="flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700 hover:bg-green-200"
                      >
                        <Plus className="h-4 w-4" />
                        Nhập
                      </button>
                      <button
                        onClick={() => {
                          setStockType('out');
                          setShowStockModal(product);
                        }}
                        className="flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-200"
                      >
                        <Minus className="h-4 w-4" />
                        Xuất
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Update Modal */}
      {showStockModal && (
        <StockModal
          product={showStockModal}
          type={stockType}
          onClose={() => setShowStockModal(null)}
          onSave={handleStockUpdate}
        />
      )}

      {/* History Modal */}
      {showHistory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-3xl rounded-xl bg-white p-6 max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Lịch sử nhập xuất kho</h3>
              <button
                onClick={() => setShowHistory(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="text-left text-sm text-gray-500">
                  <th className="px-4 py-3 font-medium">Thời gian</th>
                  <th className="px-4 py-3 font-medium">Loại</th>
                  <th className="px-4 py-3 font-medium">Sản phẩm</th>
                  <th className="px-4 py-3 font-medium text-center">Số lượng</th>
                  <th className="px-4 py-3 font-medium">Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {stockHistory.map((item) => {
                  const product = products.find(p => p.id === item.productId);
                  return (
                    <tr key={item.id}>
                      <td className="px-4 py-3 text-sm text-gray-600">{item.date}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                          item.type === 'in' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {item.type === 'in' ? (
                            <><ArrowUpCircle className="h-3 w-3" /> Nhập</>
                          ) : (
                            <><ArrowDownCircle className="h-3 w-3" /> Xuất</>
                          )}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium">{product?.name}</td>
                      <td className="px-4 py-3 text-sm text-center font-medium">
                        {item.type === 'in' ? '+' : '-'}{item.quantity}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{item.note}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function StockModal({ product, type, onClose, onSave }) {
  const [quantity, setQuantity] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(product.id, Number(quantity), note);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {type === 'in' ? 'Nhập kho' : 'Xuất kho'} - {product.name}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Tồn kho hiện tại: <strong>{product.stock}</strong>
        </p>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Số lượng</label>
            <input
              type="number"
              required
              min="1"
              max={type === 'out' ? product.stock : undefined}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder={`Nhập số lượng ${type === 'in' ? 'nhập' : 'xuất'}`}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Ghi chú</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Lý do nhập/xuất..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
                type === 'in' 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {type === 'in' ? 'Nhập kho' : 'Xuất kho'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
