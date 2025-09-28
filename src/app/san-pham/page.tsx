"use client";

import { useState, useEffect } from "react";
import {
  Card,
  Button,
  Select,
  InputNumber,
  notification,
  Breadcrumb,
} from "antd";
import { ShoppingCartOutlined, HomeOutlined } from "@ant-design/icons";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";

interface ProductSize {
  id: string;
  size: string;
  price: number;
}

interface Product {
  id: string;
  name: string;
  image: string;
  sizes: ProductSize[];
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, items } = useCartStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (
    product: Product,
    selectedSize: string,
    quantity: number
  ) => {
    const size = product.sizes.find((s) => s.size === selectedSize);
    if (!size) return;

    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      size: selectedSize,
      price: size.price,
      quantity,
    });

    notification.success({
      message: "Đã thêm vào giỏ hàng",
      description: `${product.name} (${selectedSize}) x${quantity}`,
    });
  };

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link
              href="/"
              className="text-xl sm:text-2xl font-bold text-green-600"
            >
              Bychan Tea
            </Link>
            <div className="flex items-center">
              <Link href="/gio-hang">
                <Button
                  type="primary"
                  icon={<ShoppingCartOutlined />}
                  className="flex items-center"
                  size="small"
                >
                  <span className="hidden sm:inline">Giỏ hàng</span> (
                  {cartItemCount})
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb className="mb-6">
          <Breadcrumb.Item>
            <Link href="/">
              <HomeOutlined /> Trang chủ
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Sản phẩm</Breadcrumb.Item>
        </Breadcrumb>

        <h1 className="text-2xl sm:text-3xl font-bold text-green-600 mb-6 sm:mb-8">
          Danh sách sản phẩm
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
}) {
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0]?.size || ""
  );
  const [quantity, setQuantity] = useState(1);

  const selectedSizeData = product.sizes.find((s) => s.size === selectedSize);
  const price = selectedSizeData?.price || 0;

  return (
    <Card
      hoverable
      cover={
        <div className="h-40 sm:h-48 relative">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/images/placeholder.jpg";
            }}
          />
        </div>
      }
      className="h-full flex flex-col"
    >
      <div className="flex-1">
        <h3 className="text-base sm:text-lg font-semibold text-green-600 mb-3">
          {product.name}
        </h3>

        <div className="space-y-3">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
              Kích thước:
            </label>
            <Select
              value={selectedSize}
              onChange={setSelectedSize}
              className="w-full"
              size="small"
              options={product.sizes.map((size) => ({
                label: `${size.size} - ${size.price.toLocaleString("vi-VN")}đ`,
                value: size.size,
              }))}
            />
          </div>

          <div className="text-lg sm:text-xl font-bold text-green-600">
            {price.toLocaleString("vi-VN")}đ
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
              Số lượng:
            </label>
            <InputNumber
              min={1}
              max={10}
              value={quantity}
              onChange={(value) => setQuantity(value || 1)}
              className="w-full"
              size="small"
            />
          </div>
        </div>
      </div>

      <Button
        type="primary"
        block
        icon={<ShoppingCartOutlined />}
        onClick={() => onAddToCart(product, selectedSize, quantity)}
        className="mt-4"
        size="small"
      >
        <span className="text-xs sm:text-sm">Thêm vào giỏ hàng</span>
      </Button>
    </Card>
  );
}
