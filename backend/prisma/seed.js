import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const courts = [
  {
    name: 'Tennis extérieur',
    capacity: 4,
    type: 'Tennis',
    statusCourt: 'open',
    address: '12 rue des Sports, 75012 Paris',
    imageUrl:
      'https://images.pexels.com/photos/5739119/pexels-photo-5739119.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Tennis couvert',
    capacity: 4,
    type: 'Tennis',
    statusCourt: 'open',
    address: '8 avenue du Stade, 75013 Paris',
    imageUrl:
      'https://images.pexels.com/photos/22944846/pexels-photo-22944846.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Padel central',
    capacity: 4,
    type: 'Padel',
    statusCourt: 'open',
    address: '24 rue du Parc, 75014 Paris',
    imageUrl:
      'https://images.pexels.com/photos/37978261/pexels-photo-37978261.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Padel côté parc',
    capacity: 4,
    type: 'Padel',
    statusCourt: 'open',
    address: '5 boulevard des Sports, 75015 Paris',
    imageUrl:
      'https://images.pexels.com/photos/32234837/pexels-photo-32234837.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Terrain de volley',
    capacity: 12,
    type: 'Volley',
    statusCourt: 'open',
    address: '18 rue des Clubs, 75016 Paris',
    imageUrl:
      'https://images.pexels.com/photos/6203561/pexels-photo-6203561.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Football 5 contre 5',
    capacity: 10,
    type: 'Football',
    statusCourt: 'open',
    address: '31 avenue du Sport, 75017 Paris',
    imageUrl:
      'https://images.pexels.com/photos/29803795/pexels-photo-29803795.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

async function main() {
  const roles = [
    { id: 1, roleName: 'utilisateur' },
    { id: 2, roleName: 'admin' },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { id: role.id },
      update: { roleName: role.roleName },
      create: role,
    });
  }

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
