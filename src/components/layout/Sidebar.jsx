import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  FileText,
  Warehouse,
  Tags,
  ChevronDown,
  Store
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

const menuItems = [
  {
    title: 'Tổng quan',
    icon: LayoutDashboard,
    path: '/',
  },
  {
    title: 'Bán hàng',
    icon: ShoppingCart,
    path: '/pos',
  },
  {
    title: 'Hàng hóa',
    icon: Package,
    path: '/products',
    submenu: [
      { title: 'Danh sách hàng hóa', path: '/products' },
      { title: 'Danh mục', path: '/categories' },
    ]
  },
  {
    title: 'Đơn hàng',
    icon: FileText,
    path: '/orders',
  },
  {
    title: 'Khách hàng',
    icon: Users,
    path: '/customers',
  },
  {
    title: 'Kho hàng',
    icon: Warehouse,
    path: '/inventory',
  },
  {
    title: 'Báo cáo',
    icon: BarChart3,
    path: '/reports',
  },
  {
    title: 'Cài đặt',
    icon: Settings,
    path: '/settings',
  },
];

export default function Sidebar({ isOpen }) {
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleSubmenu = (title) => {
    setExpandedMenus(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  return (
    <aside className={cn(
      "fixed left-0 top-0 z-40 h-screen bg-sidebar transition-all duration-300",
      isOpen ? "w-64" : "w-20"
    )}>
      {/* Logo */}
      <div className="flex h-16 items-center justify-center border-b border-slate-700">
        <Store className="h-8 w-8 text-blue-400" />
        {isOpen && (
          <span className="ml-3 text-xl font-bold text-white">
            Quản Lý Shop
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="mt-4 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.title}>
              {item.submenu ? (
                <div>
                  <button
                    onClick={() => toggleSubmenu(item.title)}
                    className={cn(
                      "flex w-full items-center rounded-lg px-3 py-2.5 text-slate-300 hover:bg-sidebar-hover hover:text-white transition-colors",
                      !isOpen && "justify-center"
                    )}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {isOpen && (
                      <>
                        <span className="ml-3 flex-1 text-left">{item.title}</span>
                        <ChevronDown className={cn(
                          "h-4 w-4 transition-transform",
                          expandedMenus[item.title] && "rotate-180"
                        )} />
                      </>
                    )}
                  </button>
                  {isOpen && expandedMenus[item.title] && (
                    <ul className="mt-1 space-y-1 pl-11">
                      {item.submenu.map((subItem) => (
                        <li key={subItem.path}>
                          <NavLink
                            to={subItem.path}
                            className={({ isActive }) => cn(
                              "block rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-sidebar-hover hover:text-white transition-colors",
                              isActive && "bg-blue-600 text-white"
                            )}
                          >
                            {subItem.title}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <NavLink
                  to={item.path}
                  className={({ isActive }) => cn(
                    "flex items-center rounded-lg px-3 py-2.5 text-slate-300 hover:bg-sidebar-hover hover:text-white transition-colors",
                    isActive && "bg-blue-600 text-white",
                    !isOpen && "justify-center"
                  )}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {isOpen && <span className="ml-3">{item.title}</span>}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
