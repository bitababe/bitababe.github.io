import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper: Tạo ID mới
const getNextId = (array) => {
  if (!array || array.length === 0) return 1;
  return Math.max(...array.map(item => item.id)) + 1;
};

// Helper: Tạo mã tự động
const generateCode = (prefix, array) => {
  const num = array.length + 1;
  return `${prefix}${String(num).padStart(3, '0')}`;
};

// ==================== PRODUCTS ====================
app.get('/api/products', (req, res) => {
  try {
    let products = db.data.products || [];
    const { category, search, status } = req.query;

    if (category) {
      products = products.filter(p => p.category_id === parseInt(category));
    }
    if (search) {
      const s = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(s) || p.code.toLowerCase().includes(s)
      );
    }
    if (status) {
      products = products.filter(p => p.status === status);
    }

    // Thêm tên danh mục
    products = products.map(p => ({
      ...p,
      category_name: db.data.categories.find(c => c.id === p.category_id)?.name || ''
    }));

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.get('/api/products/:id', (req, res) => {
  const product = db.data.products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
  res.json(product);
});

app.get('/api/products/code/:code', (req, res) => {
  const product = db.data.products.find(p => p.code === req.params.code);
  if (!product) return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
  res.json(product);
});

app.post('/api/products', async (req, res) => {
  try {
    const { code, name, category_id, price, cost, stock, min_stock, status } = req.body;
    
    const newProduct = {
      id: getNextId(db.data.products),
      code: code || generateCode('SP', db.data.products),
      name,
      category_id: parseInt(category_id) || null,
      price: parseFloat(price) || 0,
      cost: parseFloat(cost) || 0,
      stock: parseInt(stock) || 0,
      min_stock: parseInt(min_stock) || 10,
      status: status || 'active',
      created_at: new Date().toISOString()
    };

    // Kiểm tra mã trùng
    if (db.data.products.find(p => p.code === newProduct.code)) {
      return res.status(400).json({ error: 'Mã sản phẩm đã tồn tại' });
    }

    db.data.products.push(newProduct);
    await db.write();

    // Thêm thông báo
    db.data.notifications.unshift({
      id: getNextId(db.data.notifications),
      type: 'product',
      message: `Sản phẩm mới "${name}" đã được thêm`,
      is_read: 0,
      created_at: new Date().toISOString()
    });
    await db.write();

    res.status(201).json(newProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi thêm sản phẩm' });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const index = db.data.products.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });

    const { code, name, category_id, price, cost, stock, min_stock, status } = req.body;
    
    db.data.products[index] = {
      ...db.data.products[index],
      code,
      name,
      category_id: parseInt(category_id) || null,
      price: parseFloat(price) || 0,
      cost: parseFloat(cost) || 0,
      stock: parseInt(stock) || 0,
      min_stock: parseInt(min_stock) || 10,
      status: status || 'active',
      updated_at: new Date().toISOString()
    };

    await db.write();
    res.json(db.data.products[index]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi cập nhật sản phẩm' });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const index = db.data.products.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });

    const product = db.data.products[index];
    db.data.products.splice(index, 1);
    await db.write();

    res.json({ message: 'Đã xóa sản phẩm' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi xóa sản phẩm' });
  }
});

// ==================== CUSTOMERS ====================
app.get('/api/customers', (req, res) => {
  try {
    let customers = db.data.customers || [];
    const { search } = req.query;

    if (search) {
      const s = search.toLowerCase();
      customers = customers.filter(c => 
        c.name.toLowerCase().includes(s) || 
        c.phone.includes(s) || 
        c.code.toLowerCase().includes(s)
      );
    }

    res.json(customers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.get('/api/customers/:id', (req, res) => {
  const customer = db.data.customers.find(c => c.id === parseInt(req.params.id));
  if (!customer) return res.status(404).json({ error: 'Không tìm thấy khách hàng' });
  res.json(customer);
});

app.post('/api/customers', async (req, res) => {
  try {
    const { name, phone, email, address, note } = req.body;
    
    const newCustomer = {
      id: getNextId(db.data.customers),
      code: generateCode('KH', db.data.customers),
      name,
      phone: phone || '',
      email: email || '',
      address: address || '',
      note: note || '',
      total_spent: 0,
      paid_amount: 0,
      debt_amount: 0,
      order_count: 0,
      created_at: new Date().toISOString()
    };

    db.data.customers.push(newCustomer);
    await db.write();

    res.status(201).json(newCustomer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi thêm khách hàng' });
  }
});

app.put('/api/customers/:id', async (req, res) => {
  try {
    const index = db.data.customers.findIndex(c => c.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Không tìm thấy khách hàng' });

    const { name, phone, email, address, note } = req.body;
    
    db.data.customers[index] = {
      ...db.data.customers[index],
      name,
      phone: phone || '',
      email: email || '',
      address: address || '',
      note: note || '',
      updated_at: new Date().toISOString()
    };

    await db.write();
    res.json(db.data.customers[index]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi cập nhật khách hàng' });
  }
});

app.delete('/api/customers/:id', async (req, res) => {
  try {
    const index = db.data.customers.findIndex(c => c.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Không tìm thấy khách hàng' });

    db.data.customers.splice(index, 1);
    await db.write();

    res.json({ message: 'Đã xóa khách hàng' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi xóa khách hàng' });
  }
});

// ==================== ORDERS ====================
app.get('/api/orders', (req, res) => {
  try {
    let orders = db.data.orders || [];
    const { status, customer_id, search } = req.query;

    if (status) {
      orders = orders.filter(o => o.status === status);
    }
    if (customer_id) {
      orders = orders.filter(o => o.customer_id === parseInt(customer_id));
    }
    if (search) {
      const s = search.toLowerCase();
      orders = orders.filter(o => o.code.toLowerCase().includes(s));
    }

    // Thêm tên khách hàng
    orders = orders.map(o => ({
      ...o,
      customer_name: db.data.customers.find(c => c.id === o.customer_id)?.name || 'Khách lẻ'
    }));

    res.json(orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.get('/api/orders/:id', (req, res) => {
  const order = db.data.orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ error: 'Không tìm thấy đơn hàng' });
  
  const items = db.data.order_items.filter(i => i.order_id === order.id);
  res.json({ ...order, items });
});

app.post('/api/orders', async (req, res) => {
  try {
    const { 
      customer_id, items, subtotal, discount_percent, discount_amount, 
      total, paid_amount, payment_method, note 
    } = req.body;

    // Tạo mã đơn hàng
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const todayOrders = db.data.orders.filter(o => o.code.startsWith(`HD${today}`));
    const orderNum = todayOrders.length + 1;
    const code = `HD${today}${String(orderNum).padStart(3, '0')}`;

    const debtAmount = total - (paid_amount || total);

    const newOrder = {
      id: getNextId(db.data.orders),
      code,
      customer_id: customer_id || null,
      subtotal: parseFloat(subtotal) || 0,
      discount_percent: parseFloat(discount_percent) || 0,
      discount_amount: parseFloat(discount_amount) || 0,
      total: parseFloat(total) || 0,
      paid_amount: parseFloat(paid_amount) || parseFloat(total) || 0,
      debt_amount: debtAmount,
      payment_method: payment_method || 'Tiền mặt',
      payment_status: debtAmount > 0 ? 'partial' : 'paid',
      status: 'completed',
      note: note || '',
      created_at: new Date().toISOString()
    };

    db.data.orders.push(newOrder);

    // Thêm chi tiết đơn hàng và cập nhật tồn kho
    for (const item of items) {
      const orderItem = {
        id: getNextId(db.data.order_items),
        order_id: newOrder.id,
        product_id: item.product_id,
        product_name: item.name,
        product_code: item.code,
        quantity: item.quantity,
        price: item.price,
        cost: item.cost || 0,
        total: item.price * item.quantity
      };
      db.data.order_items.push(orderItem);

      // Cập nhật tồn kho
      const productIndex = db.data.products.findIndex(p => p.id === item.product_id);
      if (productIndex !== -1) {
        db.data.products[productIndex].stock -= item.quantity;
        
        // Cảnh báo tồn kho thấp
        if (db.data.products[productIndex].stock <= db.data.products[productIndex].min_stock) {
          db.data.notifications.unshift({
            id: getNextId(db.data.notifications),
            type: 'warning',
            message: `Sản phẩm "${db.data.products[productIndex].name}" sắp hết hàng (còn ${db.data.products[productIndex].stock})`,
            is_read: 0,
            created_at: new Date().toISOString()
          });
        }
      }
    }

    // Cập nhật thông tin khách hàng
    if (customer_id) {
      const customerIndex = db.data.customers.findIndex(c => c.id === customer_id);
      if (customerIndex !== -1) {
        db.data.customers[customerIndex].total_spent += total;
        db.data.customers[customerIndex].paid_amount += paid_amount || total;
        db.data.customers[customerIndex].debt_amount += debtAmount;
        db.data.customers[customerIndex].order_count += 1;
      }
    }

    // Thêm thông báo
    db.data.notifications.unshift({
      id: getNextId(db.data.notifications),
      type: 'order',
      message: `Đơn hàng mới ${code} - ${total.toLocaleString()}đ`,
      is_read: 0,
      created_at: new Date().toISOString()
    });

    await db.write();

    res.status(201).json(newOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi tạo đơn hàng' });
  }
});

// ==================== CATEGORIES ====================
app.get('/api/categories', (req, res) => {
  try {
    const categories = db.data.categories.map(c => ({
      ...c,
      product_count: db.data.products.filter(p => p.category_id === c.id).length
    }));
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.post('/api/categories', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    const newCategory = {
      id: getNextId(db.data.categories),
      name,
      description: description || ''
    };

    db.data.categories.push(newCategory);
    await db.write();

    res.status(201).json(newCategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi thêm danh mục' });
  }
});

app.delete('/api/categories/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const hasProducts = db.data.products.some(p => p.category_id === id);
    if (hasProducts) {
      return res.status(400).json({ error: 'Không thể xóa danh mục có sản phẩm' });
    }

    const index = db.data.categories.findIndex(c => c.id === id);
    if (index === -1) return res.status(404).json({ error: 'Không tìm thấy danh mục' });

    db.data.categories.splice(index, 1);
    await db.write();

    res.json({ message: 'Đã xóa danh mục' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi xóa danh mục' });
  }
});

// ==================== SETTINGS ====================
app.get('/api/settings', (req, res) => {
  res.json(db.data.settings || {});
});

app.put('/api/settings', async (req, res) => {
  try {
    db.data.settings = { ...db.data.settings, ...req.body };
    await db.write();
    res.json(db.data.settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi khi cập nhật cài đặt' });
  }
});

// ==================== NOTIFICATIONS ====================
app.get('/api/notifications', (req, res) => {
  try {
    let notifications = db.data.notifications || [];
    const { unread_only, limit } = req.query;

    if (unread_only === 'true') {
      notifications = notifications.filter(n => !n.is_read);
    }

    if (limit) {
      notifications = notifications.slice(0, parseInt(limit));
    }

    res.json(notifications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.get('/api/notifications/unread-count', (req, res) => {
  const count = (db.data.notifications || []).filter(n => !n.is_read).length;
  res.json({ count });
});

app.patch('/api/notifications/:id/read', async (req, res) => {
  try {
    const index = db.data.notifications.findIndex(n => n.id === parseInt(req.params.id));
    if (index !== -1) {
      db.data.notifications[index].is_read = 1;
      await db.write();
    }
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.patch('/api/notifications/read-all', async (req, res) => {
  try {
    db.data.notifications.forEach(n => n.is_read = 1);
    await db.write();
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.delete('/api/notifications/:id', async (req, res) => {
  try {
    const index = db.data.notifications.findIndex(n => n.id === parseInt(req.params.id));
    if (index !== -1) {
      db.data.notifications.splice(index, 1);
      await db.write();
    }
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// ==================== DASHBOARD ====================
app.get('/api/dashboard/stats', (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const thisMonth = new Date().toISOString().slice(0, 7);

    const todayOrders = db.data.orders.filter(o => 
      o.created_at.startsWith(today) && o.status !== 'cancelled'
    );
    const monthOrders = db.data.orders.filter(o => 
      o.created_at.startsWith(thisMonth) && o.status !== 'cancelled'
    );

    const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0);
    const monthRevenue = monthOrders.reduce((sum, o) => sum + o.total, 0);

    const lowStockProducts = db.data.products.filter(p => 
      p.stock <= p.min_stock && p.status === 'active'
    ).length;

    const totalDebt = db.data.customers.reduce((sum, c) => sum + (c.debt_amount || 0), 0);

    res.json({
      todayRevenue,
      monthRevenue,
      todayOrders: todayOrders.length,
      totalProducts: db.data.products.filter(p => p.status === 'active').length,
      lowStockProducts,
      totalCustomers: db.data.customers.length,
      totalDebt
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.get('/api/dashboard/recent-orders', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const orders = db.data.orders
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, limit)
      .map(o => ({
        ...o,
        customer_name: db.data.customers.find(c => c.id === o.customer_id)?.name || 'Khách lẻ'
      }));
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server đang chạy' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
  console.log(`📦 API endpoint: http://localhost:${PORT}/api`);
});
