import { Product, Category, User, Order, Review } from "@prisma/client"

export type ProductWithDetails = Product & {
  category: Category
  images: { id: string; url: string; alt: string | null; order: number }[]
  reviews: Review[]
  _count?: {
    reviews: number
  }
}

export type CartItemType = {
  id: string
  productId: string
  quantity: number
  product: Product & {
    images: { url: string }[]
  }
}

export type OrderWithDetails = Order & {
  items: {
    id: string
    name: string
    price: number
    quantity: number
    attributes: any
  }[]
  address: {
    fullName: string
    phone: string
    addressLine1: string
    addressLine2: string | null
    city: string
    state: string
    pincode: string
  }
}

export interface FilterOptions {
  category?: string
  minPrice?: number
  maxPrice?: number
  sizes?: string[]
  colors?: string[]
  brands?: string[]
  sort?: "price-asc" | "price-desc" | "newest" | "popular"
}
