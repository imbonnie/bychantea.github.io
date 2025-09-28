"use client";

import { useState } from "react";
import {
  Card,
  Button,
  InputNumber,
  Form,
  Input,
  notification,
  Breadcrumb,
  Empty,
} from "antd";
import {
  DeleteOutlined,
  HomeOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";

interface OrderData {
  customerName: string;
  phone: string;
  address: string;
}

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, getTotalAmount } =
    useCartStore();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleQuantityChange = (
    productId: string,
    size: string,
    quantity: number
  ) => {
    if (quantity > 0) {
      updateQuantity(productId, size, quantity);
    }
  };

  const handleRemoveItem = (productId: string, size: string) => {
    removeFromCart(productId, size);
    notification.info({
      message: "Đã xóa sản phẩm khỏi giỏ hàng",
    });
  };

  const handleSubmitOrder = async (values: OrderData) => {
    if (items.length === 0) {
      notification.error({
        message: "Giỏ hàng trống",
        description: "Vui lòng thêm sản phẩm vào giỏ hàng trước khi đặt hàng",
      });
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        ...values,
        items: items.map((item) => ({
          productId: item.productId,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
        })),
        totalAmount: getTotalAmount(),
      };

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        notification.success({
          message: "Đặt hàng thành công!",
          description: "Chúng tôi sẽ liên hệ với bạn sớm nhất có thể.",
        });
        clearCart();
        form.resetFields();
      } else {
        throw new Error("Failed to place order");
      }
    } catch (error) {
      notification.error({
        message: "Đặt hàng thất bại",
        description: "Vui lòng thử lại sau.",
      });
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = getTotalAmount();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <Link
            href="/"
            className="text-xl sm:text-2xl font-bold text-green-600"
          >
            Bychan Tea
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 sm:py-8">
        <Breadcrumb className="mb-4 sm:mb-6">
          <Breadcrumb.Item>
            <Link href="/">
              <HomeOutlined />{" "}
              <span className="hidden sm:inline">Trang chủ</span>
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Link href="/san-pham">
              <ShoppingOutlined />{" "}
              <span className="hidden sm:inline">Sản phẩm</span>
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Giỏ hàng</Breadcrumb.Item>
        </Breadcrumb>

        <h1 className="text-2xl sm:text-3xl font-bold text-green-600 mb-6 sm:mb-8">
          Giỏ hàng
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {items.length === 0 ? (
              <Card>
                <Empty
                  description="Giỏ hàng trống"
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                >
                  <Link href="/san-pham">
                    <Button type="primary">Tiếp tục mua sắm</Button>
                  </Link>
                </Empty>
              </Card>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {items.map((item) => (
                  <Card key={`${item.productId}-${item.size}`}>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 relative flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover rounded"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "/images/placeholder.jpg";
                          }}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-semibold text-green-600 truncate">
                          {item.name}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600">
                          Size: {item.size}
                        </p>
                        <p className="text-base sm:text-lg font-bold text-green-600">
                          {item.price.toLocaleString("vi-VN")}đ
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto space-x-2">
                        <div className="flex items-center space-x-2">
                          <InputNumber
                            min={1}
                            max={10}
                            value={item.quantity}
                            onChange={(value) =>
                              handleQuantityChange(
                                item.productId,
                                item.size,
                                value || 1
                              )
                            }
                            size="small"
                          />
                          <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() =>
                              handleRemoveItem(item.productId, item.size)
                            }
                            size="small"
                          />
                        </div>

                        <div className="text-right sm:ml-4">
                          <p className="text-base sm:text-lg font-bold text-green-600">
                            {(item.price * item.quantity).toLocaleString(
                              "vi-VN"
                            )}
                            đ
                          </p>
                          <p className="text-xs sm:text-sm text-gray-500">
                            {item.price.toLocaleString("vi-VN")}đ x{" "}
                            {item.quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Form */}
          <div>
            <Card title="Thông tin đặt hàng">
              <Form form={form} layout="vertical" onFinish={handleSubmitOrder}>
                <Form.Item
                  label="Tên người nhận"
                  name="customerName"
                  rules={[
                    { required: true, message: "Vui lòng nhập tên người nhận" },
                  ]}
                >
                  <Input placeholder="Nhập tên người nhận" />
                </Form.Item>

                <Form.Item
                  label="Số điện thoại"
                  name="phone"
                  rules={[
                    { required: true, message: "Vui lòng nhập số điện thoại" },
                    {
                      pattern: /^[0-9]{10,11}$/,
                      message: "Số điện thoại không hợp lệ",
                    },
                  ]}
                >
                  <Input placeholder="Nhập số điện thoại" />
                </Form.Item>

                <Form.Item
                  label="Địa chỉ giao hàng"
                  name="address"
                  rules={[
                    {
                      required: true,
                      message: "Vui lòng nhập địa chỉ giao hàng",
                    },
                  ]}
                >
                  <Input.TextArea
                    rows={3}
                    placeholder="Nhập địa chỉ giao hàng"
                  />
                </Form.Item>

                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-base sm:text-lg font-semibold">
                      Tổng tiền:
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-green-600">
                      {totalAmount.toLocaleString("vi-VN")}đ
                    </span>
                  </div>

                  <Button
                    type="primary"
                    htmlType="submit"
                    block
                    size="large"
                    loading={loading}
                    disabled={items.length === 0}
                    className="h-12 text-base"
                  >
                    Đặt hàng
                  </Button>
                </div>
              </Form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
