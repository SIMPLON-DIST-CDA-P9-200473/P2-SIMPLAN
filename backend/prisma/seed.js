import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const courts = [
  {
    name: 'Tennis extérieur',
    capacity: 4,
    type: 'Tennis',
    statusCourt: 'open',
    address: '12 rue des Sports, 75012 Paris',
  },
  {
    name: 'Tennis couvert',
    capacity: 4,
    type: 'Tennis',
    statusCourt: 'open',
    address: '8 avenue du Stade, 75013 Paris',
  },
  {
    name: 'Padel central',
    capacity: 4,
    type: 'Padel',
    statusCourt: 'open',
    address: '24 rue du Parc, 75014 Paris',
  },
  {
    name: 'Padel côté parc',
    capacity: 4,
    type: 'Padel',
    statusCourt: 'open',
    address: '5 boulevard des Sports, 75015 Paris',
  },
  {
    name: 'Terrain de volley',
    capacity: 12,
    type: 'Volley',
    statusCourt: 'open',
    address: '18 rue des Clubs, 75016 Paris',
  },
  {
    name: 'Football 5 contre 5',
    capacity: 10,
    type: 'Football',
    statusCourt: 'open',
    address: '31 avenue du Sport, 75017 Paris',
  },
];

async function main() {
  for (const court of courts) {
    await prisma.court.upsert({
      where: { name: court.name },
      update: court,
      create: court,
    });
  }

  console.log(`[seed] ${courts.length} terrains créés ou mis à jour`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
