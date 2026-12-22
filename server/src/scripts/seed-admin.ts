import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import { connectDb, env } from "../common/config/index.js";
import { createUser, findUserByEmail } from "../features/users/index.js";

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = env;

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error(
    "Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ chars) in server/.env first.",
  );
  process.exit(1);
}

try {
  await connectDb();
  if (await findUserByEmail(ADMIN_EMAIL)) {
    console.log(`Admin ${ADMIN_EMAIL} already exists. Nothing changed.`);
  } else {
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
    await createUser({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      passwordHash,
      role: "admin",
    });
    console.log(`Admin ${ADMIN_EMAIL} created.`);
  }
} catch (err) {
  console.error("Seeding admin failed:", err);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
