import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const ensureMockUser = async () => {
  let user = await prisma.user.findUnique({
    where: { email: 'mockuser@example.com' }
  });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: 'mockuser@example.com',
        name: 'Default User',
        phone: '123-456-7890',
        address: '123 Floral Street, Garden City',
        cart: {
          create: {} // Setup an empty cart
        },
        wishlist: {
          create: {} // Setup an empty wishlist
        }
      }
    });
  }
  return user;
};
