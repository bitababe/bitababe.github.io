import { useState, useRef, useEffect } from 'react';
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Banknote,
  Smartphone,
  User,
  ShoppingCart,
  X,
  Printer,
  QrCode,
  Barcode
} from 'lucide-react';
import { formatCurrency, formatDateTime } from '../lib/utils';
import { productsAPI, customersAPI, ordersAPI, settingsAPI } from '../services/api';

// Thông tin ngân hàng để tạo QR
const BANK_INFO = {
  bankId: 'MB', // Mã ngân hàng (MB Bank, Vietcombank, etc.)
  accountNo: '0123456789', // Số tài khoản
  accountName: 'NGUYEN VAN A', // Tên chủ tài khoản
  template: 'compact' // Template QR
};

export default function POS() {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showInvoicePreview, setShowInvoicePreview] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [completedOrder, setCompletedOrder] = useState(null);
  const invoiceRef = useRef(null);
  const barcodeInputRef = useRef(null);

  // Lấy dữ liệu từ API
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsData, customersData, settingsData] = await Promise.all([
        productsAPI.getAll(),
        customersAPI.getAll(),
        settingsAPI.getAll()
      ]);
      setProducts(productsData);
      setCustomers(customersData);
      setSettings(settingsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Lấy thông tin ngân hàng từ settings
  const bankInfo = {
    bankId: settings.bank_id || 'MB',
    accountNo: settings.bank_account || '0123456789',
    accountName: settings.bank_name || 'NGUYEN VAN A',
    template: 'compact'
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart(cart.filter(item => item.id !== productId));
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;

  // Tìm sản phẩm bằng barcode
  const handleBarcodeSearch = async (e) => {
    if (e.key === 'Enter') {
      const barcode = e.target.value.trim();
      try {
        const product = await productsAPI.getByCode(barcode);
        if (product) {
          addToCart(product);
          e.target.value = '';
        }
      } catch (error) {
        alert('Không tìm thấy sản phẩm với mã: ' + barcode);
      }
    }
  };

  const handlePayment = async (method) => {
    try {
      // Tạo đơn hàng qua API
      const orderData = {
        customer_id: selectedCustomer?.id || null,
        items: cart.map(item => ({
          product_id: item.id,
          name: item.name,
          code: item.code,
          quantity: item.quantity,
          price: item.price,
          cost: item.cost || 0
        })),
        subtotal,
        discount_percent: discount,
        discount_amount: discountAmount,
        total,
        paid_amount: total,
        payment_method: method
      };

      const newOrder = await ordersAPI.create(orderData);
      
      setCompletedOrder({
        ...newOrder,
        items: cart,
        customer: selectedCustomer,
        paymentMethod: method
      });
      setShowPaymentModal(false);
      setShowInvoicePreview(true);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Lỗi khi tạo đơn hàng: ' + error.message);
    }
  };

  const handlePrintInvoice = () => {
    const printContent = invoiceRef.current;
    const printWindow = window.open('', '', 'width=400,height=600');
    printWindow.document.write(`
      <html>
        <head>
          <title>Hóa đơn</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; }
            .header { text-align: center; margin-bottom: 20px; }
            .header h1 { margin: 0; font-size: 18px; }
            .header p { margin: 5px 0; color: #666; }
            .divider { border-top: 1px dashed #ccc; margin: 10px 0; }
            .item { display: flex; justify-content: space-between; margin: 5px 0; }
            .total { font-weight: bold; font-size: 14px; }
            .footer { text-align: center; margin-top: 20px; color: #666; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
    printWindow.close();
  };

  const handleCompleteOrder = () => {
    setCart([]);
    setSelectedCustomer(null);
    setDiscount(0);
    setCompletedOrder(null);
    setShowInvoicePreview(false);
  };

  // Tạo URL QR VietQR
  const generateVietQRUrl = (amount) => {
    const description = `Thanh toan don hang ${completedOrder?.code || ''}`;
    return `https://img.vietqr.io/image/${bankInfo.bankId}-${bankInfo.accountNo}-${bankInfo.template}.png?amount=${amount}&addInfo=${encodeURIComponent(description)}&accountName=${encodeURIComponent(bankInfo.accountName)}`;
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] gap-4">
      {/* Products section */}
      <div className="flex-1 flex flex-col rounded-xl bg-white shadow-sm overflow-hidden">
        {/* Search and Barcode */}
        <div className="p-4 border-b space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="relative">
            <Barcode className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              ref={barcodeInputRef}
              type="text"
              placeholder="Quét mã vạch sản phẩm (Enter để thêm)"
              onKeyDown={handleBarcodeSearch}
              className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-yellow-50"
            />
          </div>
        </div>

        {/* Products grid */}
        <div className="flex-1 overflow-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="flex flex-col rounded-lg border border-gray-200 p-3 text-left hover:border-blue-500 hover:shadow-md transition-all"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-20 w-full rounded-lg object-cover mb-2"
                />
                <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                <p className="text-xs text-gray-500">{product.code}</p>
                <p className="mt-1 text-sm font-semibold text-blue-600">
                  {formatCurrency(product.price)}
                </p>
                <p className="text-xs text-gray-400">Tồn: {product.stock}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart section */}
      <div className="w-96 flex flex-col rounded-xl bg-white shadow-sm overflow-hidden">
        {/* Customer */}
        <div className="p-4 border-b">
          <button
            onClick={() => setShowCustomerModal(true)}
            className="flex w-full items-center gap-3 rounded-lg border border-dashed border-gray-300 p-3 hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <div className="flex-1 text-left">
              {selectedCustomer ? (
                <>
                  <p className="text-sm font-medium text-gray-900">{selectedCustomer.name}</p>
                  <p className="text-xs text-gray-500">{selectedCustomer.phone}</p>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium text-gray-600">Chọn khách hàng</p>
                  <p className="text-xs text-gray-400">Khách lẻ</p>
                </>
              )}
            </div>
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-auto p-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingCart className="h-12 w-12 mb-2" />
              <p>Giỏ hàng trống</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                    <p className="text-sm text-blue-600">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-2 text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart summary */}
        <div className="border-t p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Tạm tính ({cart.length} sản phẩm)</span>
            <span className="font-medium">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Giảm giá</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Math.max(0, Math.min(100, Number(e.target.value))))}
                className="w-16 rounded border px-2 py-1 text-right text-sm"
              />
              <span>%</span>
            </div>
          </div>
          {discount > 0 && (
            <div className="flex items-center justify-between text-sm text-red-600">
              <span>Số tiền giảm</span>
              <span>-{formatCurrency(discountAmount)}</span>
            </div>
          )}
          <div className="flex items-center justify-between text-lg font-bold">
            <span>Tổng cộng</span>
            <span className="text-blue-600">{formatCurrency(total)}</span>
          </div>
          <button
            onClick={() => setShowPaymentModal(true)}
            disabled={cart.length === 0}
            className="w-full rounded-lg bg-blue-600 py-3 text-white font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Thanh toán
          </button>
        </div>
      </div>

      {/* Customer Modal */}
      {showCustomerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Chọn khách hàng</h3>
              <button onClick={() => setShowCustomerModal(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="space-y-2 max-h-80 overflow-auto">
              <button
                onClick={() => {
                  setSelectedCustomer(null);
                  setShowCustomerModal(false);
                }}
                className="w-full flex items-center gap-3 rounded-lg border p-3 hover:bg-gray-50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <span className="text-sm font-medium">Khách lẻ</span>
              </button>
              {customers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => {
                    setSelectedCustomer(customer);
                    setShowCustomerModal(false);
                  }}
                  className="w-full flex items-center gap-3 rounded-lg border p-3 hover:bg-gray-50 text-left"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{customer.name}</p>
                    <p className="text-xs text-gray-500">{customer.phone}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Chọn phương thức thanh toán</h3>
              <button onClick={() => setShowPaymentModal(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">Tổng thanh toán</p>
              <p className="text-2xl font-bold text-blue-600">{formatCurrency(total)}</p>
            </div>
            <div className="space-y-2">
              <button
                onClick={() => handlePayment('Tiền mặt')}
                className="w-full flex items-center gap-3 rounded-lg border p-4 hover:bg-green-50 hover:border-green-500"
              >
                <Banknote className="h-6 w-6 text-green-600" />
                <span className="font-medium">Tiền mặt</span>
              </button>
              <button
                onClick={() => {
                  setShowPaymentModal(false);
                  setShowQRModal(true);
                }}
                className="w-full flex items-center gap-3 rounded-lg border p-4 hover:bg-purple-50 hover:border-purple-500"
              >
                <QrCode className="h-6 w-6 text-purple-600" />
                <span className="font-medium">Chuyển khoản / Ví điện tử (QR)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR Payment Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Quét mã QR để thanh toán</h3>
              <button onClick={() => setShowQRModal(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            
            <div className="text-center">
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Số tiền cần thanh toán</p>
                <p className="text-2xl font-bold text-blue-600">{formatCurrency(total)}</p>
              </div>
              
              {/* QR Code từ VietQR */}
              <div className="flex justify-center mb-4">
                <img 
                  src={generateVietQRUrl(total)}
                  alt="QR Code thanh toán"
                  className="w-64 h-64 border rounded-lg"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/256x256?text=QR+Code';
                  }}
                />
              </div>
              
              <div className="text-sm text-gray-600 mb-4">
                <p><strong>Ngân hàng:</strong> {bankInfo.bankId}</p>
                <p><strong>Số TK:</strong> {bankInfo.accountNo}</p>
                <p><strong>Chủ TK:</strong> {bankInfo.accountName}</p>
              </div>
              
              <p className="text-xs text-gray-500 mb-4">
                Quét mã QR bằng app ngân hàng hoặc ví điện tử (MoMo, ZaloPay, VNPay...)
              </p>
              
              <button
                onClick={() => {
                  setShowQRModal(false);
                  handlePayment('Chuyển khoản');
                }}
                className="w-full rounded-lg bg-green-600 py-3 text-white font-medium hover:bg-green-700"
              >
                Xác nhận đã thanh toán
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Preview Modal */}
      {showInvoicePreview && completedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-white p-6 max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Hóa đơn</h3>
              <button onClick={handleCompleteOrder}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            
            {/* Invoice Content */}
            <div ref={invoiceRef} className="border rounded-lg p-4">
              <div className="header text-center mb-4">
                <h1 className="text-xl font-bold">{settings.store_name || 'CỬA HÀNG ABC'}</h1>
                <p className="text-sm text-gray-500">{settings.store_address || '123 Nguyễn Huệ, Q1, TP.HCM'}</p>
                <p className="text-sm text-gray-500">ĐT: {settings.store_phone || '0901234567'}</p>
              </div>
              
              <div className="divider border-t border-dashed my-3"></div>
              
              <div className="text-sm mb-2">
                <p><strong>Mã HĐ:</strong> {completedOrder.code}</p>
                <p><strong>Ngày:</strong> {formatDateTime(completedOrder.created_at)}</p>
                <p><strong>Khách hàng:</strong> {completedOrder.customer?.name || 'Khách lẻ'}</p>
                <p><strong>Thanh toán:</strong> {completedOrder.paymentMethod}</p>
              </div>
              
              <div className="divider border-t border-dashed my-3"></div>
              
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-1">Sản phẩm</th>
                    <th className="text-center py-1">SL</th>
                    <th className="text-right py-1">T.Tiền</th>
                  </tr>
                </thead>
                <tbody>
                  {completedOrder.items.map((item, index) => (
                    <tr key={index} className="border-b border-dashed">
                      <td className="py-1">{item.name}</td>
                      <td className="text-center py-1">{item.quantity}</td>
                      <td className="text-right py-1">{formatCurrency(item.price * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              <div className="divider border-t border-dashed my-3"></div>
              
              <div className="space-y-1 text-sm">
                <div className="item flex justify-between">
                  <span>Tạm tính:</span>
                  <span>{formatCurrency(completedOrder.subtotal)}</span>
                </div>
                {completedOrder.discount > 0 && (
                  <div className="item flex justify-between text-red-600">
                    <span>Giảm giá ({completedOrder.discount}%):</span>
                    <span>-{formatCurrency(completedOrder.discountAmount)}</span>
                  </div>
                )}
                <div className="total flex justify-between font-bold text-lg">
                  <span>TỔNG CỘNG:</span>
                  <span>{formatCurrency(completedOrder.total)}</span>
                </div>
              </div>
              
              <div className="divider border-t border-dashed my-3"></div>
              
              <div className="footer text-center text-sm text-gray-500">
                <p>Cảm ơn quý khách!</p>
                <p>Hẹn gặp lại!</p>
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="mt-4 flex gap-2">
              <button
                onClick={handlePrintInvoice}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-white font-medium hover:bg-blue-700"
              >
                <Printer className="h-5 w-5" />
                In hóa đơn
              </button>
              <button
                onClick={handleCompleteOrder}
                className="flex-1 rounded-lg border py-3 font-medium hover:bg-gray-50"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
