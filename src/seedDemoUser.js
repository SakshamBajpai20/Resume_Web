const redis = require("./redisClient");
const bcrypt = require("bcrypt");

(async () => {
  const hashed = await bcrypt.hash("HireMe@2025!", 10);
  await redis.hset("user:hire-me@anshumat.org", {
    email: "hire-me@anshumat.org",
    password: hashed,
  });
  console.log("Demo user seeded successfully");
  process.exit(0);
})();
