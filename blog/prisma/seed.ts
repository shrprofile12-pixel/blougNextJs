import "dotenv/config"
import bcrypt from "bcryptjs"
import { prisma } from "../src/models/prisma"

async function main() {
  const hashedPassword = await bcrypt.hash("sehar", 10)

  await prisma.user.upsert({
    where: { email: "shrprofile12@gmail.com" },
    update: {
      name: "admin",
      password: hashedPassword,
    },
    create: {
      name: "admin",
      email: "shrprofile12@gmail.com",
      password: hashedPassword,
    },
  })

  console.log("User created in DB with password: sehar")
}

main()
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })