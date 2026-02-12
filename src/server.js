import app from "./app.js";
import { PORT } from "./config/env.js";
import prisma from "./config/prisma.js";

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

async function gracefulShutdown() {
  console.log("Shutting down gracefully...");

  await prisma.$disconnect();
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
}

// Handle Ctrl + C
process.on("SIGINT", gracefulShutdown);

// Handle termination (Docker / production)
process.on("SIGTERM", gracefulShutdown);
