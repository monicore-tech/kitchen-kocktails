const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.reservation.deleteMany()
  await prisma.cateringInquiry.deleteMany()
  await prisma.menuItem.deleteMany()
  await prisma.location.deleteMany()

  await prisma.menuItem.createMany({
    data: [
      { name: 'Chargrilled Oysters', description: 'Garlic parmesan char-grilled, fresh-shucked, garlic butter, parmesan', category: 'appetizers', price: 18 },
      { name: 'Fried Green Tomatoes', description: 'Crispy Southern classic with remoulade', category: 'appetizers', price: 14 },
      { name: 'Fried Salmon Bites', description: 'Golden fried Atlantic salmon, signature sauce', category: 'appetizers', price: 16 },
      { name: 'Dream Eggs w/ Blackened Shrimp', description: 'Deviled eggs topped with Cajun shrimp', category: 'appetizers', price: 15 },
      { name: 'Cajun Crab Cakes', description: 'Jumbo lump crab, Cajun spices, remoulade', category: 'appetizers', price: 19 },
      { name: 'Fried Pickles', description: 'Crispy dill pickle chips, ranch dipping sauce', category: 'appetizers', price: 10 },
      { name: 'Trinity Eggroll', description: 'Mac & cheese, yams, greens with turkey, sweet & spicy sauce', category: 'appetizers', price: 14 },
      { name: 'Appetizer Trio', description: '3 lamb chops, 2 Dream Eggs, 1 Cajun Crab Cake', category: 'appetizers', price: 45, isSignature: true, tag: "Chef's Signature" },
      { name: 'Collard Green Dip', description: 'Creamy Southern collard greens dip', category: 'appetizers', price: 12 },
      { name: 'Honey Hot Chicken Bites', description: 'Crispy chicken bites with honey hot sauce', category: 'appetizers', price: 14 },
      { name: 'Fried Chicken', description: 'Crispy golden fried chicken, Southern style', category: 'entrees', price: 26 },
      { name: 'Caribbean Jerk Lamb Chops', description: 'Perfectly seasoned jerk lamb chops, island-inspired', category: 'entrees', price: 48, isSignature: true },
      { name: 'Shrimp & Grits', description: 'Cajun shrimp over creamy stone-ground grits', category: 'entrees', price: 32 },
      { name: 'Surf + Turf', description: 'Indulgent lobster meets perfectly seared steak', category: 'entrees', price: 65, isSignature: true },
      { name: 'Lobster & Waffles', description: 'Sweet, savory, and dripping with luxury - brunch will never be the same', category: 'entrees', price: 42, isSignature: true },
      { name: 'Blackened Shrimp over Dirty Rice', description: 'Cajun blackened shrimp on flavorful dirty rice', category: 'entrees', price: 28, isNew: true },
      { name: 'Southern Fried Catfish over Spaghetti', description: 'Crispy catfish atop seasoned Southern spaghetti', category: 'entrees', price: 29, isNew: true },
      { name: 'Fried Chicken with Red Beans & Rice', description: 'Classic Southern comfort with Creole flair', category: 'entrees', price: 27, isNew: true },
      { name: 'Mac & Cheese', description: 'Creamy five-cheese Southern mac & cheese', category: 'sides', price: 9 },
      { name: 'Collard Greens', description: 'Slow-cooked Southern collard greens with smoked turkey', category: 'sides', price: 8 },
      { name: 'Candied Yams', description: 'Sweet, glazed Southern yams', category: 'sides', price: 8 },
      { name: 'Cornbread', description: 'Skillet-baked Southern cornbread with honey butter', category: 'sides', price: 7 },
      { name: 'Mashed Potatoes', description: 'Creamy, buttery whipped mashed potatoes', category: 'sides', price: 8 },
      { name: 'Dirty Rice', description: 'Cajun-spiced dirty rice with andouille sausage', category: 'sides', price: 9 },
      { name: 'Banana Pudding', description: 'Classic Southern banana pudding with wafers', category: 'desserts', price: 10 },
      { name: 'Sweet Potato Pie', description: 'Homestyle sweet potato pie', category: 'desserts', price: 9 },
      { name: 'Red Velvet Cake', description: 'Moist red velvet with cream cheese frosting', category: 'desserts', price: 11 },
      { name: 'True Flame Cocktail', description: 'A fiery tableside experience with premium spirits', category: 'kocktails', price: 22, isSignature: true, tag: 'Tableside Experience' },
      { name: '24K Gold Fashioned', description: 'Luxurious old fashioned with gold flakes', category: 'kocktails', price: 24, isSignature: true },
      { name: 'Honey Bee', description: 'Sweet & smooth to balance the spice', category: 'kocktails', price: 16 },
      { name: 'Magical Mimosa Tower', description: 'Perfect brunch pairing tower of mimosas', category: 'kocktails', price: 65 },
      { name: 'Margarita Flight', description: 'Four signature margarita flavors - the perfect way to start your evening', category: 'kocktails', price: 32, tag: 'Group Favorite' },
      { name: 'Hennessy Punch', description: 'Crowd-pleasing premium Hennessy punch', category: 'kocktails', price: 18 },
    ],
  })

  await prisma.location.createMany({
    data: [
      { city: 'Atlanta', address: '4400 Ashford Dunwoody Rd NE Suite 3030, Atlanta, GA 30346', phone: '(470) 684-2197', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 10AM-11PM, Sun 10AM-11PM', status: 'open' },
      { city: 'Boston', address: '100 Arlington St, Boston, MA 02116', phone: 'Coming Soon', hours: 'Opening Summer 2026', status: 'coming_soon', badge: 'Coming Summer 2026' },
      { city: 'Charlotte', address: '210 E Trade St, Charlotte, NC 28202', phone: '(980) 372-7333', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 11AM-12AM, Sun 11AM-10PM', status: 'open' },
      { city: 'Chicago', address: '339 N Dearborn St, Chicago, IL 60654', phone: '(312) 847-5543', hours: 'Mon-Thu 4PM-10PM, Fri 11AM-12AM, Sat 11AM-12AM, Sun 11AM-11PM', status: 'open' },
      { city: 'Dallas', address: '1933 Elm St, Dallas, TX 75201', phone: '(469) 472-5445', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 10AM-11PM, Sun 10AM-11PM', status: 'open', badge: 'Flagship' },
      { city: 'Miami', address: '2838 NW 2nd Ave, Miami, FL 33127', phone: '(305) 555-0192', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-12AM, Sat 11AM-12AM, Sun 11AM-11PM', status: 'open' },
      { city: 'Philadelphia', address: '225 S Broad St, Philadelphia, PA 19102', phone: '(215) 867-5112', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 11AM-12AM, Sun 11AM-10PM', status: 'open' },
      { city: 'Washington D.C.', address: '655 K St NW, Washington, DC 20001', phone: '(202) 555-0147', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 11AM-12AM, Sun 11AM-11PM', status: 'open' },
    ],
  })

  console.log('Database seeded successfully')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
