import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const city = await prisma.city.upsert({
    where: { name: 'Karachi' },
    update: {},
    create: { name: 'Karachi' }
  })
  const area = await prisma.neighborhood.upsert({
    where: { name_cityId: { name: 'DHA Phase 6', cityId: city.id } },
    update: {},
    create: { name: 'DHA Phase 6', cityId: city.id }
  })
  const amenWifi = await prisma.amenity.upsert({
    where: { name: 'Wi-Fi' },
    update: {},
    create: { name: 'Wi-Fi' }
  })
  const agent = await prisma.agent.create({
    data: {
      name: 'Rehsa Team',
      email: 'info@rehsa.pk',
      phone: '+92-300-0000000'
    }
  })

  await prisma.listingPlan.createMany({
    data: [
      { name: 'Starter (1 Listing / 30 days)', pricePKR: 2500, periodDays: 30, listingLimit: 1 },
      { name: 'Pro (5 Listings / 60 days)', pricePKR: 10000, periodDays: 60, listingLimit: 5 },
      { name: 'Agency (20 Listings / 90 days)', pricePKR: 35000, periodDays: 90, listingLimit: 20 }
    ],
    skipDuplicates: true
  })

  await prisma.property.create({
    data: {
      title: 'Elegant 5-Bed House in DHA Phase 6',
      slug: 'elegant-5-bed-dha-phase-6',
      description: 'Refined elegance and quiet luxury. A meticulously maintained residence close to schools and parks.',
      type: 'HOUSE',
      purpose: 'SALE',
      price: 185000000,
      currency: 'PKR',
      area: 500.0,
      areaUnit: 'SQYD',
      bedrooms: 5,
      bathrooms: 6,
      parking: 2,
      yearBuilt: 2018,
      address: 'Street 1, DHA Phase 6, Karachi',
      featured: true,
      status: 'PUBLISHED',
      verification: 'APPROVED',
      dealTag: 'HOT',
      latitude: 24.816,
      longitude: 67.067,
      agentId: agent.id,
      neighborhoodId: area.id,
      images: {
        create: [
          { url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', alt: 'Front elevation', sortOrder: 0 }
        ]
      },
      amenities: {
        create: [{ amenityId: amenWifi.id }]
      }
    }
  })
}

main().catch(e => {
  console.error(e)
  process.exit(1)
}).finally(async () => {
  await prisma.$disconnect()
})
