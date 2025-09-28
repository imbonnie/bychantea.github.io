import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Tạo admin user mặc định
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
    },
  })

  console.log('Created admin user:', admin)

  // Tạo sản phẩm mẫu
  const products = [
    {
      name: 'Trà tắc',
      image: '/images/tra-tac.png',
      sizes: [
        { size: 'S', price: 25000 },
        { size: 'M', price: 30000 },
        { size: 'L', price: 35000 },
      ]
    },
    {
      name: 'Trà Sữa Chocolate',
      image: '/images/tra-sua.png',
      sizes: [
        { size: 'S', price: 28000 },
        { size: 'M', price: 33000 },
        { size: 'L', price: 38000 },
      ]
    },
    {
      name: 'Trà đào',
      image: '/images/tra-dao.png',
      sizes: [
        { size: 'S', price: 30000 },
        { size: 'M', price: 35000 },
        { size: 'L', price: 40000 },
      ]
    },
    {
      name: 'Trà Olong',
      image: '/images/tra-olong.png',
      sizes: [
        { size: 'S', price: 28000 },
        { size: 'M', price: 33000 },
        { size: 'L', price: 38000 },
      ]
    },
  ]

  for (const productData of products) {
    const product = await prisma.product.create({
      data: {
        name: productData.name,
        image: productData.image,
        sizes: {
          create: productData.sizes
        }
      }
    })
    console.log('Created product:', product.name)
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })