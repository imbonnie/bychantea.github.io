"use client";

import { useState } from "react";
import { Card, Form, Input, Button, notification } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

interface LoginData {
  username: string;
  password: string;
}

export default function AdminLoginPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (values: LoginData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("admin_token", data.token);
        notification.success({
          message: "Đăng nhập thành công!",
        });
        router.push("/admin/products");
      } else {
        notification.error({
          message: "Đăng nhập thất bại",
          description:
            data.error || "Vui lòng kiểm tra lại thông tin đăng nhập",
        });
      }
    } catch (error) {
      notification.error({
        message: "Lỗi kết nối",
        description: "Vui lòng thử lại sau",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card title="Đăng nhập quản trị" className="shadow-lg">
          <Form
            name="login"
            layout="vertical"
            onFinish={handleLogin}
            autoComplete="off"
          >
            <Form.Item
              label="Tên đăng nhập"
              name="username"
              rules={[
                { required: true, message: "Vui lòng nhập tên đăng nhập!" },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Tên đăng nhập"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Mật khẩu"
              name="password"
              rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Mật khẩu"
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                size="large"
                block
              >
                Đăng nhập
              </Button>
            </Form.Item>
          </Form>

          <div className="text-center text-gray-500 text-sm mt-4">
            <p>Tài khoản mặc định:</p>
            <p>Username: admin</p>
            <p>Password: admin123</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
