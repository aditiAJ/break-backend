import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Marshal accounts to create. Add/rename as needed.
 * Passwords are NOT hardcoded — they come from MARSHAL_DEFAULT_PASSWORD.
 * After the event, rotate or delete these.
 */
const MARSHALS = [
  { name: "Marshal One", email: "marshal1@mygendaphool.com" },
  { name: "Marshal Two", email: "marshal2@mygendaphool.com" },
];

async function main(): Promise<void> {
  const password = process.env.MARSHAL_DEFAULT_PASSWORD;
  if (!password || password.length < 8) {
    console.error(
      "❌ Set MARSHAL_DEFAULT_PASSWORD (>= 8 chars) in .env before seeding marshals."
    );
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  for (const m of MARSHALS) {
    await prisma.marshal.upsert({
      where: { email: m.email },
      update: { name: m.name },
      create: { name: m.name, email: m.email, passwordHash },
    });
    console.log(`✅ Marshal ready: ${m.email}`);
  }

  // Ensure exactly one EventSettings row exists.
  const existing = await prisma.eventSettings.findFirst();
  if (!existing) {
    await prisma.eventSettings.create({
      data: {
        eventName: "Genda Phool Break-A-Thon",
        registrationOpen: true,
        eventStarted: false,
      },
    });
    console.log("✅ EventSettings singleton created");
  } else {
    console.log("ℹ️  EventSettings already exists; left untouched");
  }

  console.log(
    "\nSeed complete. Marshal login password is whatever you set in MARSHAL_DEFAULT_PASSWORD."
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
