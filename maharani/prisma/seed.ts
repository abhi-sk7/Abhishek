import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')

  // Create admin user
  const adminPassword = await hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@maharani.com' },
    update: {},
    create: {
      email: 'admin@maharani.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
    },
  })
  console.log('Created admin user:', admin.email)

  // Create customer user
  const customerPassword = await hash('customer123', 10)
  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      name: 'Jane Doe',
      password: customerPassword,
      role: 'CUSTOMER',
      phone: '+91 9876543210',
    },
  })
  console.log('Created customer user:', customer.email)

  // Create categories
  const categories = [
    { name: 'Ethnic Wear', slug: 'ethnic-wear', description: 'Traditional Indian clothing' },
    { name: 'Western Wear', slug: 'western-wear', description: 'Modern western outfits' },
    { name: 'Accessories', slug: 'accessories', description: 'Fashion accessories' },
  ]

  const createdCategories = []
  for (const cat of categories) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
    createdCategories.push(category)
    console.log('Created category:', category.name)
  }

  // Create subcategories
  const subcategories = [
    { name: 'Sarees', slug: 'sarees', parentId: createdCategories[0].id },
    { name: 'Kurtis', slug: 'kurtis', parentId: createdCategories[0].id },
    { name: 'Lehengas', slug: 'lehengas', parentId: createdCategories[0].id },
    { name: 'Dresses', slug: 'dresses', parentId: createdCategories[1].id },
    { name: 'Tops', slug: 'tops', parentId: createdCategories[1].id },
    { name: 'Jeans', slug: 'jeans', parentId: createdCategories[1].id },
    { name: 'Jewelry', slug: 'jewelry', parentId: createdCategories[2].id },
    { name: 'Bags', slug: 'bags', parentId: createdCategories[2].id },
  ]

  const createdSubcategories = []
  for (const subcat of subcategories) {
    const subcategory = await prisma.category.upsert({
      where: { slug: subcat.slug },
      update: {},
      create: subcat,
    })
    createdSubcategories.push(subcategory)
    console.log('Created subcategory:', subcategory.name)
  }

  // Create sample products
  const products = [
    {
      name: 'Elegant Silk Saree',
      slug: 'elegant-silk-saree',
      description: 'Beautiful handwoven silk saree with intricate designs. Perfect for weddings and special occasions.',
      shortDescription: 'Handwoven silk saree with traditional patterns',
      price: 4999,
      comparePrice: 6999,
      sku: 'SAR-001',
      stock: 25,
      categoryId: createdSubcategories[0].id,
      brand: 'Maharani Collection',
      isFeatured: true,
      tags: 'silk,saree,wedding,traditional',
      metaTitle: 'Elegant Silk Saree - Maharani',
      metaDescription: 'Shop beautiful handwoven silk sarees online',
    },
    {
      name: 'Cotton Kurti Set',
      slug: 'cotton-kurti-set',
      description: 'Comfortable cotton kurti with palazzo pants. Ideal for daily wear and casual outings.',
      shortDescription: 'Cotton kurti with palazzo set',
      price: 1299,
      comparePrice: 1799,
      sku: 'KUR-001',
      stock: 50,
      categoryId: createdSubcategories[1].id,
      brand: 'Ethnic Vibes',
      isFeatured: true,
      tags: 'kurti,cotton,casual,ethnic',
    },
    {
      name: 'Designer Lehenga Choli',
      slug: 'designer-lehenga-choli',
      description: 'Stunning designer lehenga with heavy embroidery work. Perfect for weddings and festive occasions.',
      shortDescription: 'Designer lehenga with embroidery',
      price: 12999,
      comparePrice: 18999,
      sku: 'LEH-001',
      stock: 15,
      categoryId: createdSubcategories[2].id,
      brand: 'Royal Collection',
      isFeatured: true,
      tags: 'lehenga,wedding,designer,festive',
    },
    {
      name: 'Floral Maxi Dress',
      slug: 'floral-maxi-dress',
      description: 'Elegant floral print maxi dress. Perfect for summer parties and beach outings.',
      shortDescription: 'Floral print maxi dress',
      price: 1899,
      comparePrice: 2499,
      sku: 'DRS-001',
      stock: 40,
      categoryId: createdSubcategories[3].id,
      brand: 'Summer Breeze',
      isFeatured: false,
      tags: 'dress,maxi,floral,summer',
    },
    {
      name: 'Casual Crop Top',
      slug: 'casual-crop-top',
      description: 'Trendy crop top in soft cotton fabric. Great for casual wear and college.',
      shortDescription: 'Cotton crop top',
      price: 599,
      comparePrice: 899,
      sku: 'TOP-001',
      stock: 60,
      categoryId: createdSubcategories[4].id,
      brand: 'Urban Style',
      isFeatured: false,
      tags: 'top,crop,casual,cotton',
    },
    {
      name: 'High Waist Jeans',
      slug: 'high-waist-jeans',
      description: 'Comfortable high waist jeans with stretch fabric. Perfect fit and style.',
      shortDescription: 'High waist stretch jeans',
      price: 1499,
      comparePrice: 1999,
      sku: 'JEN-001',
      stock: 35,
      categoryId: createdSubcategories[5].id,
      brand: 'Denim Co',
      isFeatured: false,
      tags: 'jeans,denim,highwaist,casual',
    },
  ]

  for (const prod of products) {
    const product = await prisma.product.create({
      data: {
        ...prod,
        images: {
          create: [
            {
              url: `/uploads/placeholder-${prod.slug}-1.jpg`,
              alt: `${prod.name} - Image 1`,
              order: 0,
            },
            {
              url: `/uploads/placeholder-${prod.slug}-2.jpg`,
              alt: `${prod.name} - Image 2`,
              order: 1,
            },
          ],
        },
      },
    })
    console.log('Created product:', product.name)
  }

  // Create banners
  const banners = [
    {
      title: 'New Collection',
      subtitle: 'Discover the latest trends in ethnic wear',
      image: '/uploads/banner-1.jpg',
      link: '/products/ethnic-wear',
      order: 0,
    },
    {
      title: 'Summer Sale',
      subtitle: 'Up to 50% off on selected items',
      image: '/uploads/banner-2.jpg',
      link: '/products',
      order: 1,
    },
  ]

  for (const banner of banners) {
    await prisma.banner.create({ data: banner })
    console.log('Created banner:', banner.title)
  }

  // Create sample coupon
  const coupon = await prisma.coupon.create({
    data: {
      code: 'WELCOME10',
      description: 'Welcome discount - 10% off',
      discountType: 'PERCENTAGE',
      discountValue: 10,
      minOrderValue: 999,
      maxDiscount: 500,
      usageLimit: 100,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    },
  })
  console.log('Created coupon:', coupon.code)

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('Error during seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
