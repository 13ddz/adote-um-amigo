import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.pet.count();
  if (count > 0) return;

  await prisma.pet.createMany({
    data: [
      {
        name: 'Rex',
        species: 'Cachorro',
        ageMonths: 24,
        sex: 'Macho',
        description: 'Brincalhão e dócil',
        imageUrl: 'images/vira-latas.jpg',
      },
      {
        name: 'Luna',
        species: 'Gato',
        ageMonths: 12,
        sex: 'Fêmea',
        description: 'Carinhosa e curiosa',
        imageUrl: 'images/luna.jpg',
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
