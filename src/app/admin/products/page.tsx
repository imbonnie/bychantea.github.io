"use client";

import { useState, useEffect } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  notification,
  Popconfirm,
  Space,
  Upload,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

interface ProductSize {
  id?: string;
  size: string;
  price: number;
}

interface Product {
  id: string;
  name: string;
  image: string;
  sizes: ProductSize[];
  createdAt: string;
  updatedAt: string;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      notification.error({
        message: "Lỗi",
        description: "Không thể tải danh sách sản phẩm",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setModalMode("create");
    setEditingProduct(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (product: Product) => {
    setModalMode("edit");
    setEditingProduct(product);
    form.setFieldsValue({
      name: product.name,
      image: product.image,
      sizes: product.sizes,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
      });

      if (response.ok) {
        notification.success({
          message: "Xóa sản phẩm thành công",
        });
        fetchProducts();
      } else {
        throw new Error("Failed to delete product");
      }
    } catch (error) {
      notification.error({
        message: "Lỗi",
        description: "Không thể xóa sản phẩm",
      });
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      const url =
        modalMode === "create"
          ? "/api/products"
          : `/api/products/${editingProduct?.id}`;

      const method = modalMode === "create" ? "POST" : "PUT";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        notification.success({
          message:
            modalMode === "create"
              ? "Tạo sản phẩm thành công"
              : "Cập nhật sản phẩm thành công",
        });
        setModalVisible(false);
        fetchProducts();
      } else {
        throw new Error("Failed to save product");
      }
    } catch (error) {
      notification.error({
        message: "Lỗi",
        description:
          modalMode === "create"
            ? "Không thể tạo sản phẩm"
            : "Không thể cập nhật sản phẩm",
      });
    }
  };

  const columns: ColumnsType<Product> = [
    {
      title: "Hình ảnh",
      dataIndex: "image",
      key: "image",
      render: (image: string) => (
        <img
          src={image}
          alt="Product"
          className="w-16 h-16 object-cover rounded"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/placeholder.jpg";
          }}
        />
      ),
    },
    {
      title: "Tên sản phẩm",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Kích thước & Giá",
      dataIndex: "sizes",
      key: "sizes",
      render: (sizes: ProductSize[]) => (
        <div>
          {sizes.map((size, index) => (
            <div key={index}>
              {size.size}: {size.price.toLocaleString("vi-VN")}đ
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Thao tác",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            ghost
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa sản phẩm này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button type="primary" danger icon={<DeleteOutlined />}>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-starbucks-500">
          Quản lý sản phẩm
        </h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          Thêm sản phẩm
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={products}
        rowKey="id"
        loading={loading}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
        }}
      />

      <Modal
        title={
          modalMode === "create" ? "Thêm sản phẩm mới" : "Chỉnh sửa sản phẩm"
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Tên sản phẩm"
            name="name"
            rules={[{ required: true, message: "Vui lòng nhập tên sản phẩm" }]}
          >
            <Input placeholder="Nhập tên sản phẩm" />
          </Form.Item>

          <Form.Item
            label="URL hình ảnh"
            name="image"
            rules={[
              { required: true, message: "Vui lòng nhập URL hình ảnh" },
              { type: "url", message: "URL không hợp lệ" },
            ]}
          >
            <Input placeholder="https://example.com/image.jpg" />
          </Form.Item>

          <Form.List
            name="sizes"
            initialValue={[
              { size: "S", price: 0 },
              { size: "M", price: 0 },
              { size: "L", price: 0 },
            ]}
          >
            {(fields, { add, remove }) => (
              <>
                <label className="block mb-2 font-medium">
                  Kích thước và giá:
                </label>
                {fields.map(({ key, name, ...restField }) => (
                  <div key={key} className="flex gap-4 mb-4 items-end">
                    <Form.Item
                      {...restField}
                      name={[name, "size"]}
                      label="Size"
                      rules={[
                        { required: true, message: "Vui lòng nhập size" },
                      ]}
                      className="flex-1"
                    >
                      <Input placeholder="S, M, L, XL..." />
                    </Form.Item>
                    <Form.Item
                      {...restField}
                      name={[name, "price"]}
                      label="Giá (VND)"
                      rules={[{ required: true, message: "Vui lòng nhập giá" }]}
                      className="flex-1"
                    >
                      <InputNumber
                        placeholder="25000"
                        formatter={(value) =>
                          `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        }
                        parser={(value) => value!.replace(/\$\s?|(,*)/g, "")}
                        className="w-full"
                      />
                    </Form.Item>
                    {fields.length > 1 && (
                      <Button
                        type="dashed"
                        danger
                        onClick={() => remove(name)}
                        icon={<DeleteOutlined />}
                      />
                    )}
                  </div>
                ))}
                <Button
                  type="dashed"
                  onClick={() => add()}
                  icon={<PlusOutlined />}
                  className="w-full"
                >
                  Thêm size
                </Button>
              </>
            )}
          </Form.List>

          <div className="flex justify-end space-x-2 mt-6">
            <Button onClick={() => setModalVisible(false)}>Hủy</Button>
            <Button type="primary" htmlType="submit">
              {modalMode === "create" ? "Tạo" : "Cập nhật"}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}
