import "./config/env.js";
import app from "./app.js";
import { PORT } from "./config/env.js";
import prisma from "./config/prisma.js";
import logger from "./utils/logger.js";
import { initCronJobs } from "./jobs/cleanup.js";


const server = app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  initCronJobs();
});

async function gracefulShutdown() {
  logger.info("Shutting down gracefully...");

  await prisma.$disconnect();
  server.close(() => {
    logger.info("Server closed");
    process.exit(0);
  });
}

// Handle Ctrl + C
process.on("SIGINT", gracefulShutdown);

// Handle termination (Docker / production)
process.on("SIGTERM", gracefulShutdown);
