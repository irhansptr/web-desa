const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Cek apakah admin sudah ada
  const existingUser = await prisma.user.findUnique({
    where: { username: 'admin' }
  });

  if (existingUser) {
    console.log('User admin sudah ada!');
    return;
  }

  // Buat password dengan enkripsi bcrypt
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  // Simpan ke database
  const user = await prisma.user.create({
    data: {
      username: 'admin',
      password: hashedPassword,
      role: 'admin'
    }
  });
  
  console.log('Berhasil membuat user bawaan:', user.username);
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
