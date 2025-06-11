import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkUsers() {
  try {
    const users = await prisma.user.findMany({
      include: {
        subscription: true
      }
    });
    
    console.log('Total users:', users.length);
    console.log('\nUsers:');
    users.forEach(user => {
      console.log(`- Email: ${user.email}`);
      console.log(`  ID: ${user.id}`);
      console.log(`  Verified: ${user.emailVerified}`);
      console.log(`  Subscription: ${user.subscription?.tier || 'None'}`);
      console.log('');
    });
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkUsers(); 