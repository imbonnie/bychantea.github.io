"use client";

import { Layout, Menu, Button, notification } from "antd";
import {
  ShoppingOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  LogoutOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const { Header, Sider, Content } = Layout;

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    // Kiểm tra authentication
    const token = localStorage.getItem("admin_token");
    if (!token && pathname !== "/admin") {
      router.push("/admin");
    }
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    notification.success({
      message: "Đã đăng xuất thành công",
    });
    router.push("/admin");
  };

  // Nếu đang ở trang login, không hiển thị layout
  if (pathname === "/admin") {
    return <>{children}</>;
  }

  const menuItems = [
    {
      key: "/admin/products",
      icon: <ShoppingOutlined />,
      label: <Link href="/admin/products">Sản phẩm</Link>,
    },
    {
      key: "/admin/orders",
      icon: <ShoppingCartOutlined />,
      label: <Link href="/admin/orders">Đơn hàng</Link>,
    },
    {
      key: "/admin/users",
      icon: <UserOutlined />,
      label: <Link href="/admin/users">Người dùng</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="light"
        breakpoint="lg"
        collapsedWidth="0"
      >
        <div className="p-4">
          <Link
            href="/"
            className="text-green-600 font-bold text-base sm:text-lg"
          >
            {collapsed ? "BT" : "Bychan Tea"}
          </Link>
        </div>
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
        />
      </Sider>

      <Layout>
        <Header className="bg-white shadow-sm px-2 sm:px-4 flex justify-between items-center">
          <h1 className="text-base sm:text-xl font-semibold text-green-600 m-0">
            Quản trị hệ thống
          </h1>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link href="/">
              <Button icon={<HomeOutlined />} size="small">
                <span className="hidden sm:inline">Về trang chủ</span>
              </Button>
            </Link>
            <Button
              type="primary"
              danger
              icon={<LogoutOutlined />}
              onClick={handleLogout}
              size="small"
            >
              <span className="hidden sm:inline">Đăng xuất</span>
            </Button>
          </div>
        </Header>

        <Content className="m-2 sm:m-4 p-4 sm:p-6 bg-white rounded-lg shadow-sm">
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
