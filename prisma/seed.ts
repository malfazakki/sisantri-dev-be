import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Roles
  await prisma.role.createMany({
    data: [{ name: 'admin' }, { name: 'operator' }, { name: 'mentor' }, { name: 'santri' }],
    skipDuplicates: true,
  });

  // Divisions
  await prisma.division.createMany({
    data: [{ name: 'Programmer' }, { name: 'Bisnis Digital' }],
  });

  // Sessions
  await prisma.session.createMany({
    data: [
      {
        name: 'Productif 1',
        startTime: new Date('1970-01-01T07:00:00Z'),
        endTime: new Date('1970-01-01T11:15:00Z'),
      },
      {
        name: 'Productif 2',
        startTime: new Date('1970-01-01T13:00:00Z'),
        endTime: new Date('1970-01-01T15:00:00Z'),
      },
      {
        name: 'Productif 3',
        startTime: new Date('1970-01-01T16:00:00Z'),
        endTime: new Date('1970-01-01T17:00:00Z'),
      },
      {
        name: 'Productif 4',
        startTime: new Date('1970-01-01T20:20:00Z'),
        endTime: new Date('1970-01-01T22:30:00Z'),
      },
    ],
    skipDuplicates: true,
  });

  await prisma.attendanceStatus.createMany({
    data: [
      { code: 'H', name: 'Hadir' },
      { code: 'I', name: 'Izin' },
      { code: 'S', name: 'Sakit' },
      { code: 'A', name: 'Alfa' },
      { code: 'P', name: 'Piket' },
      { code: 'T', name: 'Terlambat' },
    ],
  });
}

main()
  .then(() =>
    console.log('Database seeded with roles, divisions, and sessions (uuid auto-generated)')
  )
  .catch((e) => console.error(`Seeding error: ${e}`))
  .finally(async () => await prisma.$disconnect());
