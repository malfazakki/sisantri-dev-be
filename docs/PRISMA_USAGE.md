# Cara Menggunakan Prisma di SiSantri Backend

## Overview

Prisma adalah ORM (Object-Relational Mapping) modern untuk Node.js dan TypeScript yang memungkinkan Anda berinteraksi dengan database menggunakan TypeScript.

## Setup dan Konfigurasi

### 1. File Konfigurasi Prisma

File `src/config/prisma.ts` berisi konfigurasi singleton Prisma client:

```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Handle graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

export default prisma;
```

### 2. Import di Controller

```typescript
import prisma from '../config/prisma.js';
```

## Operasi Database Dasar

### 1. READ Operations

#### Get All Records
```typescript
const divisions = await prisma.division.findMany({
  select: {
    id: true,
    uuid: true,
    name: true,
    classes: {
      select: {
        id: true,
        uuid: true,
        name: true,
      },
    },
  },
});
```

#### Get Single Record
```typescript
const division = await prisma.division.findUnique({
  where: { id: parseInt(id) },
  select: {
    id: true,
    uuid: true,
    name: true,
  },
});
```

#### Get with Relations
```typescript
const divisionWithClasses = await prisma.division.findUnique({
  where: { id: parseInt(id) },
  include: { classes: true },
});
```

### 2. CREATE Operations

```typescript
const newDivision = await prisma.division.create({
  data: { name: 'Programmer' },
  select: {
    id: true,
    uuid: true,
    name: true,
  },
});
```

### 3. UPDATE Operations

```typescript
const updatedDivision = await prisma.division.update({
  where: { id: parseInt(id) },
  data: { name: 'New Name' },
  select: {
    id: true,
    uuid: true,
    name: true,
  },
});
```

### 4. DELETE Operations

```typescript
await prisma.division.delete({
  where: { id: parseInt(id) },
});
```

## Query Options

### Select Fields
```typescript
// Hanya ambil field tertentu
const divisions = await prisma.division.findMany({
  select: {
    id: true,
    name: true,
  },
});
```

### Include Relations
```typescript
// Include semua relations
const divisions = await prisma.division.findMany({
  include: {
    classes: true,
  },
});
```

### Where Clauses
```typescript
// Filter berdasarkan kondisi
const divisions = await prisma.division.findMany({
  where: {
    name: {
      contains: 'Programmer',
    },
  },
});
```

### Order By
```typescript
// Urutkan berdasarkan field
const divisions = await prisma.division.findMany({
  orderBy: {
    name: 'asc',
  },
});
```

### Pagination
```typescript
// Pagination dengan skip dan take
const divisions = await prisma.division.findMany({
  skip: 10, // Skip 10 records
  take: 5,  // Take 5 records
  orderBy: {
    id: 'asc',
  },
});
```

## Error Handling

### Prisma Error Types
```typescript
try {
  const division = await prisma.division.update({
    where: { id: parseInt(id) },
    data: { name: 'New Name' },
  });
} catch (error) {
  if (error instanceof Error && error.message.includes('Record to update not found')) {
    // Handle not found error
    return res.status(404).json({
      success: false,
      message: 'Division not found',
    });
  }
  
  // Handle other errors
  console.error('Error updating division:', error);
  return res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
}
```

## Best Practices

### 1. Gunakan Select untuk Performance
```typescript
// ✅ Good - Hanya ambil field yang diperlukan
const divisions = await prisma.division.findMany({
  select: {
    id: true,
    name: true,
  },
});

// ❌ Bad - Ambil semua field
const divisions = await prisma.division.findMany();
```

### 2. Handle Errors dengan Proper
```typescript
try {
  // Database operation
} catch (error) {
  console.error('Error:', error);
  
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    // Handle Prisma specific errors
    switch (error.code) {
      case 'P2002':
        return res.status(400).json({ message: 'Unique constraint violation' });
      case 'P2025':
        return res.status(404).json({ message: 'Record not found' });
    }
  }
  
  return res.status(500).json({ message: 'Internal server error' });
}
```

### 3. Gunakan Transactions untuk Multiple Operations
```typescript
const result = await prisma.$transaction(async (tx) => {
  const division = await tx.division.create({
    data: { name: 'New Division' },
  });
  
  const class1 = await tx.class.create({
    data: {
      name: 'Class 1',
      divisionId: division.id,
      mentorId: mentorId,
    },
  });
  
  return { division, class1 };
});
```

## Contoh Controller Lengkap

Lihat `src/controllers/divisionController.ts` untuk contoh implementasi lengkap dengan semua operasi CRUD.

## Testing

### Generate Prisma Client
```bash
npx prisma generate
```

### Run Migrations
```bash
npx prisma migrate dev
```

### Seed Database
```bash
npm run prisma-seed
```

### View Database
```bash
npx prisma studio
```

## Troubleshooting

### Common Issues

1. **Prisma Client not found**: Jalankan `npx prisma generate`
2. **Database connection error**: Periksa `DATABASE_URL` di `.env`
3. **Schema out of sync**: Jalankan `npx prisma migrate dev`

### Debug Queries

```typescript
// Enable query logging
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});
``` 