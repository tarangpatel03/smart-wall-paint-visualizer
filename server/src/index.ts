import app from "./app.js";
import { connectDb, env } from "./common/config/index.js";

try {
  await connectDb();
} catch (err) {
  console.error("MongoDB connection failed:", err);
  process.exit(1);
}

app.listen(env.PORT, () => {
  console.log(`Server listening on http://localhost:${env.PORT}`);
});
