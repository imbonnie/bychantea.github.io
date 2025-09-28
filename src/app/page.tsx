export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-50 to-green-100">
      <div className="container mx-auto px-4 py-8 sm:py-16">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-600 mb-6 sm:mb-8">
            Chào mừng đến với Bychan Tea
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-12">
            Thưởng thức những ly trà sữa tuyệt vời nhất
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 sm:space-x-4 justify-center">
            <a
              href="/san-pham"
              className="inline-block bg-green-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Xem sản phẩm
            </a>
            <a
              href="/admin"
              className="inline-block bg-gray-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Quản trị
            </a>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="text-center p-4 sm:p-6 bg-white rounded-lg shadow-md">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🧋</div>
            <h3 className="text-lg sm:text-xl font-semibold text-green-600 mb-2">
              Chất lượng cao
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Sử dụng nguyên liệu tươi ngon và chất lượng cao nhất
            </p>
          </div>

          <div className="text-center p-4 sm:p-6 bg-white rounded-lg shadow-md">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🚚</div>
            <h3 className="text-lg sm:text-xl font-semibold text-green-600 mb-2">
              Giao hàng nhanh
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Giao hàng tận nơi trong vòng 30 phút
            </p>
          </div>

          <div className="text-center p-4 sm:p-6 bg-white rounded-lg shadow-md sm:col-span-2 md:col-span-1">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">💰</div>
            <h3 className="text-lg sm:text-xl font-semibold text-green-600 mb-2">
              Giá cả hợp lý
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Giá cả phải chăng cho mọi khách hàng
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
