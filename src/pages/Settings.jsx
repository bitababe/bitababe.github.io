import { useState, useEffect } from 'react';
import {
  Store,
  User,
  Bell,
  Shield,
  Printer,
  CreditCard,
  Save,
  Loader2
} from 'lucide-react';
import { settingsAPI } from '../services/api';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('store');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // State cho settings
  const [settings, setSettings] = useState({
    store_name: '',
    store_phone: '',
    store_email: '',
    store_address: '',
    store_tax_code: '',
    bank_id: 'MB',
    bank_account: '',
    bank_name: '',
    printer_paper_size: 'K80',
    low_stock_alert: 10,
    notify_low_stock: true,
    notify_new_order: true,
    notify_daily_report: false,
  });

  // Load settings từ API
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const data = await settingsAPI.getAll();
      setSettings(prev => ({ ...prev, ...data }));
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'store', label: 'Thông tin cửa hàng', icon: Store },
    { id: 'account', label: 'Tài khoản', icon: User },
    { id: 'notifications', label: 'Thông báo', icon: Bell },
    { id: 'security', label: 'Bảo mật', icon: Shield },
    { id: 'printer', label: 'Máy in', icon: Printer },
    { id: 'payment', label: 'Thanh toán', icon: CreditCard },
  ];

  const handleSave = async () => {
    try {
      setSaving(true);
      await settingsAPI.update(settings);
      alert('Đã lưu cài đặt thành công!');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Lỗi khi lưu cài đặt');
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cài đặt</h1>
        <p className="text-gray-500">Quản lý cài đặt hệ thống</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="rounded-xl bg-white shadow-sm overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            {activeTab === 'store' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Thông tin cửa hàng</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Tên cửa hàng</label>
                    <input
                      type="text"
                      value={settings.store_name}
                      onChange={(e) => updateSetting('store_name', e.target.value)}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                    <input
                      type="tel"
                      value={settings.store_phone}
                      onChange={(e) => updateSetting('store_phone', e.target.value)}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      value={settings.store_email}
                      onChange={(e) => updateSetting('store_email', e.target.value)}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Mã số thuế</label>
                    <input
                      type="text"
                      value={settings.store_tax_code}
                      onChange={(e) => updateSetting('store_tax_code', e.target.value)}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Địa chỉ</label>
                    <textarea
                      value={settings.store_address}
                      onChange={(e) => updateSetting('store_address', e.target.value)}
                      rows={2}
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Thông tin tài khoản</h2>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-white text-2xl font-bold">
                    A
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Admin</p>
                    <p className="text-sm text-gray-500">admin@cuahangabc.com</p>
                    <p className="text-xs text-gray-400 mt-1">Quản trị viên</p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Họ tên</label>
                    <input
                      type="text"
                      defaultValue="Admin"
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      defaultValue="admin@cuahangabc.com"
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                    <input
                      type="tel"
                      defaultValue="0901234567"
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Cài đặt thông báo</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Cảnh báo tồn kho thấp</p>
                      <p className="text-sm text-gray-500">Nhận thông báo khi sản phẩm sắp hết hàng</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notify_low_stock}
                        onChange={(e) => updateSetting('notify_low_stock', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Đơn hàng mới</p>
                      <p className="text-sm text-gray-500">Nhận thông báo khi có đơn hàng mới</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notify_new_order}
                        onChange={(e) => updateSetting('notify_new_order', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Báo cáo hàng ngày</p>
                      <p className="text-sm text-gray-500">Nhận email báo cáo doanh thu hàng ngày</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notify_daily_report}
                        onChange={(e) => updateSetting('notify_daily_report', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Bảo mật</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Mật khẩu hiện tại</label>
                    <input
                      type="password"
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Mật khẩu mới</label>
                    <input
                      type="password"
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Xác nhận mật khẩu mới</label>
                    <input
                      type="password"
                      className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'printer' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Cài đặt máy in</h2>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">Chưa có máy in nào được kết nối.</p>
                  <button className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium">
                    + Thêm máy in
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Khổ giấy mặc định</label>
                  <select 
                    value={settings.printer_paper_size}
                    onChange={(e) => updateSetting('printer_paper_size', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="K80">K80 (80mm)</option>
                    <option value="K58">K58 (58mm)</option>
                    <option value="A4">A4</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Phương thức thanh toán</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                        <span className="text-lg">💵</span>
                      </div>
                      <div>
                        <p className="font-medium">Tiền mặt</p>
                        <p className="text-sm text-gray-500">Thanh toán trực tiếp</p>
                      </div>
                    </div>
                    <span className="text-green-600 text-sm font-medium">Đang bật</span>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
                        <span className="text-lg">📱</span>
                      </div>
                      <div>
                        <p className="font-medium">Chuyển khoản / Ví điện tử (QR)</p>
                        <p className="text-sm text-gray-500">VietQR, MoMo, ZaloPay...</p>
                      </div>
                    </div>
                    <span className="text-green-600 text-sm font-medium">Đang bật</span>
                  </div>
                </div>
                
                {/* Cấu hình ngân hàng */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-4">Cấu hình tài khoản ngân hàng (VietQR)</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Ngân hàng</label>
                      <select 
                        value={settings.bank_id}
                        onChange={(e) => updateSetting('bank_id', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="MB">MB Bank</option>
                        <option value="VCB">Vietcombank</option>
                        <option value="TCB">Techcombank</option>
                        <option value="ACB">ACB</option>
                        <option value="VPB">VPBank</option>
                        <option value="TPB">TPBank</option>
                        <option value="BIDV">BIDV</option>
                        <option value="VTB">Vietinbank</option>
                        <option value="STB">Sacombank</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Số tài khoản</label>
                      <input
                        type="text"
                        value={settings.bank_account}
                        onChange={(e) => updateSetting('bank_account', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Tên chủ tài khoản</label>
                      <input
                        type="text"
                        value={settings.bank_name}
                        onChange={(e) => updateSetting('bank_name', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-gray-500">
                    * Thông tin này sẽ được dùng để tạo mã QR thanh toán VietQR khi khách chọn chuyển khoản.
                  </p>
                </div>
              </div>
            )}

            {/* Save button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-blue-400"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
