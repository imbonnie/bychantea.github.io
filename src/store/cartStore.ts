import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface CartItem {
  productId: string
  name: string
  image: string
  size: string
  price: number
  quantity: number
}

interface CartStore {
  items: CartItem[]
  addToCart: (item: CartItem) => void
  updateQuantity: (productId: string, size: string, quantity: number) => void
  removeFromCart: (productId: string, size: string) => void
  clearCart: () => void
  getTotalAmount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addToCart: (newItem) => {
        const items = get().items
        const existingItemIndex = items.findIndex(
          item => item.productId === newItem.productId && item.size === newItem.size
        )

        if (existingItemIndex >= 0) {
          // Nếu sản phẩm đã có trong giỏ hàng, cập nhật số lượng
          const updatedItems = [...items]
          updatedItems[existingItemIndex].quantity += newItem.quantity
          set({ items: updatedItems })
        } else {
          // Nếu sản phẩm chưa có, thêm mới
          set({ items: [...items, newItem] })
        }
      },

      updateQuantity: (productId, size, quantity) => {
        const items = get().items
        const updatedItems = items.map(item => 
          item.productId === productId && item.size === size
            ? { ...item, quantity }
            : item
        )
        set({ items: updatedItems })
      },

      removeFromCart: (productId, size) => {
        const items = get().items
        const filteredItems = items.filter(
          item => !(item.productId === productId && item.size === size)
        )
        set({ items: filteredItems })
      },

      clearCart: () => {
        set({ items: [] })
      },

      getTotalAmount: () => {
        const items = get().items
        return items.reduce((total, item) => total + (item.price * item.quantity), 0)
      }
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)