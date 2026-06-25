import { db } from "./client";
import { roles } from "./schema/role.schema";
import { users } from "./schema/user.schema";

// Run this with
// npx ts-node src/db/seed.ts
// bun src/db/seed.ts

const seedRoles = async () => {
  console.log("Seeding roles...");

  const defaultRoles = [
    { name: "Super Administrator" },
    { name: "Administrator" },
    { name: "User" },
  ];

  try {
    await db.insert(roles).values(defaultRoles).onConflictDoNothing();
    console.log("Roles seeded successfully.");
  } catch (err) {
    console.error("Failed to seed roles:", err);
  }
};

const seedUsers = async () => {
  console.log("Seeding users...");

  try {
    const superAdminRole = await db.query.roles.findFirst({
      where: (r, { eq }) => eq(r.name, "Super Administrator"),
    });

    if (!superAdminRole) {
      console.error("Super Administrator role not found. Run seedRoles first.");
      return;
    }

    const hashedPassword = await Bun.password.hash("password");

    const defaultUsers = [
      {
        email: "super@mail.com",
        passwordHash: hashedPassword,
        roleId: superAdminRole.id,
        isActive: true,
      },
    ];

    await db.insert(users).values(defaultUsers).onConflictDoNothing();
    console.log("Users seeded successfully.");
  } catch (err) {
    console.error("Failed to seed users:", err);
  }
};

const main = async () => {
  await seedRoles();
  await seedUsers();
  process.exit(0);
};

main();
